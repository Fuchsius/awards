import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Share2, Facebook, Instagram, Linkedin, Youtube, Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const createContactSchema = (t: (key: string) => string) => z.object({
  name: z.string().min(2, t('contact.form.validation.nameRequired')),
  email: z.string().email(t('contact.form.validation.emailInvalid')),
  phone: z.string().min(10, t('contact.form.validation.phoneInvalid')),
  message: z.string().min(10, t('contact.form.validation.messageRequired')),
});

export default function Contact() {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const contactSchema = createContactSchema(t);
  type ContactFormData = z.infer<typeof contactSchema>;

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      // TODO: Implement actual form submission
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      
      toast({
        title: t('contact.toast.success.title'),
        description: t('contact.toast.success.description'),
      });
      
      form.reset();
    } catch (error) {
      toast({
        title: t('contact.toast.error.title'),
        description: t('contact.toast.error.description'),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: t('contact.info.address.title'),
      content: t('contact.info.address.content'),
    },
    {
      icon: Phone,
      title: t('contact.info.phone.title'),
      content: t('contact.info.phone.content'),
    },
    {
      icon: Mail,
      title: t('contact.info.email.title'),
      content: t('contact.info.email.content'),
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: t('contact.socials.facebook') },
    { icon: Instagram, href: "#", label: t('contact.socials.instagram') },
    { icon: Linkedin, href: "#", label: t('contact.socials.linkedin') },
    { icon: Youtube, href: "#", label: t('contact.socials.youtube') },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background via-card to-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="font-serif text-5xl font-bold text-gold mb-6">
              {t('contact.hero.title')}
            </h1>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
              {t('contact.hero.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="bg-card border-gold/20">
                <CardContent className="p-8">
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                    {t('contact.form.title')}
                  </h2>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-foreground font-semibold">
                                {t('contact.form.name.label')}
                              </FormLabel>
                              <FormControl>
                                <Input
                                  placeholder={t('contact.form.name.placeholder')}
                                  className="bg-background border-muted-foreground/20 focus:border-gold"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-foreground font-semibold">
                                {t('contact.form.email.label')}
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="email"
                                  placeholder={t('contact.form.email.placeholder')}
                                  className="bg-background border-muted-foreground/20 focus:border-gold"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground font-semibold">
                              {t('contact.form.phone.label')}
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="tel"
                                placeholder={t('contact.form.phone.placeholder')}
                                className="bg-background border-muted-foreground/20 focus:border-gold"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground font-semibold">
                              {t('contact.form.message.label')}
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder={t('contact.form.message.placeholder')}
                                rows={5}
                                className="bg-background border-muted-foreground/20 focus:border-gold resize-none"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gold text-background hover:bg-yellow-400 font-bold py-3 px-6"
                      >
                        {isSubmitting ? t('contact.form.button.submitting') : t('contact.form.button.submit')}
                        {!isSubmitting && <Send className="ml-2 h-5 w-5" />}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                  {t('contact.info.title')}
                </h2>
                <div className="space-y-6">
                  {contactInfo.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="bg-gold/10 p-3 rounded-full">
                        <item.icon className="h-6 w-6 text-gold" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-foreground">{item.title}</h3>
                        <p className="text-muted-foreground whitespace-pre-line">{item.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mt-12 mb-6">
                  {t('contact.socials.title')}
                </h2>
                <div className="flex gap-4">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      className="p-3 bg-gold/10 rounded-full text-gold hover:bg-gold hover:text-background transition-colors"
                    >
                      <link.icon className="h-6 w-6" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="font-serif text-4xl font-bold text-gold mb-6">
              {t('contact.additionalInfo.title')}
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              {t('contact.additionalInfo.description')}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="bg-background border-gold/20">
                <CardContent className="p-6 text-center">
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                    {t('contact.additionalInfo.officeHours.title')}
                  </h3>
                  <p className="text-muted-foreground" dangerouslySetInnerHTML={{ __html: t('contact.additionalInfo.officeHours.hours') }} />
                </CardContent>
              </Card>
              
              <Card className="bg-background border-gold/20">
                <CardContent className="p-6 text-center">
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                    Response Time
                  </h3>
                  <p className="text-muted-foreground">
                    We typically respond<br />
                    within 24 hours
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-background border-gold/20">
                <CardContent className="p-6 text-center">
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                    Languages
                  </h3>
                  <p className="text-muted-foreground">
                    English, Sinhala<br />
                    & Tamil support
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
