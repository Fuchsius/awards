import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as z from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import PaymentPage from "@/components/PaymentPage";
import ConfirmationPage from "@/components/ConfirmationPage";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  User, 
  Baby, 
  Briefcase,
  Leaf,
  Palette,
  GraduationCap,
  Wheat,
  Heart,
  Trophy,
  Stethoscope,
  Crown,
  Medal,
  Plus,
  Loader2 as Spinner,
  Send
} from "lucide-react";

// Schemas and Types
const categoryKeys = [
  { value: "Business Excellence", key: "register.categories.business_excellence", icon: Briefcase },
  { value: "Sustainable Leadership", key: "register.categories.sustainable_leadership", icon: Leaf },
  { value: "Arts & Entertainment", key: "register.categories.arts_entertainment", icon: Palette },
  { value: "Educational Excellence", key: "register.categories.educational_excellence", icon: GraduationCap },
  { value: "Agri & Rural Development", key: "register.categories.agri_rural_development", icon: Wheat },
  { value: "Community & Social Impact", key: "register.categories.community_social_impact", icon: Heart },
  { value: "Special Recognition", key: "register.categories.special_recognition", icon: Trophy },
  { value: "Health Service Excellence", key: "register.categories.health_service_excellence", icon: Stethoscope },
  { value: "Bridal & Beauty Excellence", key: "register.categories.bridal_beauty_excellence", icon: Crown },
  { value: "Sports Leadership", key: "register.categories.sports_leadership", icon: Medal },
  { value: "Other", key: "register.categories.other", icon: Plus },
];

const getNominationSchema = (t: (key: string) => string) => z.object({
  name: z.string().min(2, t('register.form.validation.nameRequired')),
  email: z.string().email(t('register.form.validation.emailInvalid')),
  phone: z.string().min(10, t('register.form.validation.phoneInvalid')),
  age: z.coerce.number().min(1, t('register.form.validation.ageRequired')).max(120, t('register.form.validation.ageMax')),
  category: z.enum(categoryKeys.map(c => c.value) as [string, ...string[]], { 
    required_error: t('register.form.validation.categoryRequired') 
  }),
  type: z.enum(["adult", "child"]),
  achievements: z.string().min(50, t('register.form.validation.achievementsRequired')),
  parentGuardianName: z.string().optional(),
  parentGuardianContact: z.string().optional(),
  documentUrl: z.string().optional(),
  photoUrl: z.string().optional(),
});

type NominationFormData = z.infer<ReturnType<typeof getNominationSchema>>;
type RegistrationStep = "form" | "payment" | "confirmation";
type StatisticsData = { totalNominations: number; adultNominations: number; childNominations: number; categoriesCount: number; };

// Reusable Form Fields Component
interface RenderFormFieldsProps {
  form: UseFormReturn<NominationFormData>;
  t: (key: string) => string;
  categories: { value: string; label: string; icon: React.ElementType;}[];
  isChild: boolean;
  isSubmitting: boolean;
  onSubmit: (data: NominationFormData) => void;
}

const RenderFormFields: React.FC<RenderFormFieldsProps> = ({ form, t, categories, isChild, isSubmitting, onSubmit }) => (
  <Form {...form}>
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
      <div className={`grid grid-cols-1 ${isChild ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-6`}>
        <FormField control={form.control} name="name" render={({ field }) => (
          <FormItem><FormLabel>{t('register.form.name.label')}</FormLabel><FormControl><Input placeholder={t('register.form.name.placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="age" render={({ field }) => (
          <FormItem><FormLabel>{t('register.form.age.label')}</FormLabel><FormControl><Input type="number" placeholder={t('register.form.age.placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        {isChild && <FormField control={form.control} name="parentGuardianName" render={({ field }) => (
          <FormItem><FormLabel>{t('register.form.parentGuardianName.label')}</FormLabel><FormControl><Input placeholder={t('register.form.parentGuardianName.placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
        )} />}
      </div>
      <div className={`grid grid-cols-1 ${isChild ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-6`}>
        <FormField control={form.control} name="email" render={({ field }) => (
          <FormItem><FormLabel>{t('register.form.email.label')}</FormLabel><FormControl><Input placeholder={t('register.form.email.placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="phone" render={({ field }) => (
          <FormItem><FormLabel>{t('register.form.phone.label')}</FormLabel><FormControl><Input placeholder={t('register.form.phone.placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        {isChild && <FormField control={form.control} name="parentGuardianContact" render={({ field }) => (
          <FormItem><FormLabel>{t('register.form.parentGuardianContact.label')}</FormLabel><FormControl><Input placeholder={t('register.form.parentGuardianContact.placeholder')} {...field} /></FormControl><FormMessage /></FormItem>
        )} />}
      </div>
      <FormField control={form.control} name="category" render={({ field }) => (
        <FormItem>
          <FormLabel>{t('register.form.category.label')}</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder={t('register.form.category.placeholder')} /></SelectTrigger></FormControl>
            <SelectContent>{categories.map(({ value, label, icon: Icon }) => (<SelectItem key={value} value={value}><div className="flex items-center"><Icon className="mr-2 h-4 w-4" />{label}</div></SelectItem>))}</SelectContent>
          </Select>
          <FormDescription>{t('register.form.category.description')}</FormDescription><FormMessage />
        </FormItem>
      )} />
      <FormField control={form.control} name="achievements" render={({ field }) => (
        <FormItem>
          <FormLabel>{t('register.form.achievements.label')}</FormLabel>
          <FormControl><Textarea placeholder={t('register.form.achievements.placeholder')} className="resize-y min-h-[150px]" {...field} /></FormControl>
          <FormDescription>{t('register.form.achievements.description')}</FormDescription><FormMessage />
        </FormItem>
      )} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField control={form.control} name="documentUrl" render={({ field }) => (
            <FormItem><FormLabel>{t('register.form.documentUrl.label')}</FormLabel><FormControl><Input placeholder={t('register.form.documentUrl.placeholder')} {...field} /></FormControl><FormDescription>{t('register.form.documentUrl.description')}</FormDescription><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="photoUrl" render={({ field }) => (
            <FormItem><FormLabel>{t('register.form.photoUrl.label')}</FormLabel><FormControl><Input placeholder={t('register.form.photoUrl.placeholder')} {...field} /></FormControl><FormDescription>{t('register.form.photoUrl.description')}</FormDescription><FormMessage /></FormItem>
        )} />
      </div>
      <div className="flex justify-end">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (<><Spinner className="mr-2 h-4 w-4 animate-spin" />{t('register.form.button.submitting')}</>) : (<>{t('register.form.button.submit')}<Send className="ml-2 h-4 w-4" /></>)}
        </Button>
      </div>
    </form>
  </Form>
);

// Main Register Component
export default function Register() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("adult");
  const [currentStep, setCurrentStep] = useState<RegistrationStep>("form");
  const [nominationData, setNominationData] = useState<NominationFormData | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const nominationSchema = useMemo(() => getNominationSchema(t), [t]);

  const form = useForm<NominationFormData>({
    resolver: zodResolver(nominationSchema),
    defaultValues: {
      name: "", email: "", phone: "", age: 18, category: undefined,
      type: "adult", achievements: "", parentGuardianName: "",
      parentGuardianContact: "", documentUrl: "", photoUrl: "",
    },
  });

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const type = urlParams.get("type");
    if (type === "adult" || type === "child") setActiveTab(type);
  }, []);

  useEffect(() => {
    form.setValue("type", activeTab as "adult" | "child");
    form.setValue("age", activeTab === "adult" ? Math.max(18, form.getValues("age")) : Math.min(17, form.getValues("age")));
  }, [activeTab, form]);

  const categories = categoryKeys.map(c => ({ ...c, label: t(c.key) }));

  const { data: statistics } = useQuery<StatisticsData>({ queryKey: ["/api/statistics"], staleTime: 300000 });

  const createNomination = useMutation({
    mutationFn: (data: NominationFormData) => apiRequest("POST", "/api/nominations", data).then(res => {
      if (!res.ok) throw new Error('Network response was not ok');
      return res.json();
    }),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/statistics"] });
      setNominationData(variables);
      setCurrentStep(variables.type === "adult" ? "payment" : "confirmation");
    },
    onError: (error: any) => {
      toast({ title: t('register.toast.error.title'), description: error.message || t('register.toast.error.description'), variant: "destructive" });
    },
  });

  const onSubmit = (data: NominationFormData) => createNomination.mutate(data);

  const handleBackToForm = () => setCurrentStep("form");
  const handlePaymentComplete = () => setCurrentStep("confirmation");

  if (currentStep === "payment" && nominationData) {
    return <PaymentPage nominationData={nominationData} onBack={handleBackToForm} onPaymentComplete={handlePaymentComplete} />;
  }

  if (currentStep === "confirmation" && nominationData) {
    return <ConfirmationPage nominationData={nominationData} showPaymentInfo={nominationData.type === "adult"} />;
  }

  return (
    <div className="min-h-screen pt-20">
      <section className="py-20 bg-gradient-to-br from-background via-card to-background">
        <div className="container mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-5xl font-bold text-gold mb-6">{t('register.hero.title')}</h1>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto mb-8">{t('register.hero.subtitle')}</p>
            {statistics && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                {[ { value: statistics.totalNominations, labelKey: 'register.stats.total', delay: 0.1 },
                   { value: statistics.adultNominations, labelKey: 'register.stats.adults', delay: 0.2 },
                   { value: statistics.childNominations, labelKey: 'register.stats.children', delay: 0.3 },
                   { value: statistics.categoriesCount, labelKey: 'register.stats.categories', delay: 0.4 },
                ].map(({ value, labelKey, delay }) => (
                  <motion.div key={labelKey} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}>
                    <div className="text-2xl font-bold text-gold mb-1">{value || 0}</div>
                    <p className="text-sm text-muted-foreground">{t(labelKey)}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="adult" className="flex items-center space-x-2 data-[state=active]:bg-gold data-[state=active]:text-background"><User size={20} /><span>{t('register.tabs.adult')}</span></TabsTrigger>
                <TabsTrigger value="child" className="flex items-center space-x-2 data-[state=active]:bg-gold data-[state=active]:text-background"><Baby size={20} /><span>{t('register.tabs.child')}</span></TabsTrigger>
              </TabsList>
              <TabsContent value="adult">
                <Card>
                  <CardHeader><CardTitle className="flex items-center"><User className="mr-2" />{t('register.form.title.adult')}</CardTitle></CardHeader>
                  <CardContent>
                    <RenderFormFields form={form} t={t} categories={categories} isChild={false} isSubmitting={createNomination.isPending} onSubmit={onSubmit} />
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="child">
                <Card>
                  <CardHeader><CardTitle className="flex items-center"><Baby className="mr-2" />{t('register.form.title.child')}</CardTitle></CardHeader>
                  <CardContent>
                    <RenderFormFields form={form} t={t} categories={categories} isChild={true} isSubmitting={createNomination.isPending} onSubmit={onSubmit} />
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>
    </div>
  );
}

