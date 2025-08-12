import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  CreditCard, 
  Building2, 
  Upload, 
  CheckCircle,
  FileImage,
  ArrowLeft 
} from "lucide-react";

interface PaymentPageProps {
  nominationData: {
    name: string;
    category: string;
  };
  onBack: () => void;
  onPaymentComplete: () => void;
}

export default function PaymentPage({ nominationData, onBack, onPaymentComplete }: PaymentPageProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
    if (!validTypes.includes(file.type)) {
      toast({
        title: "Invalid File Type",
        description: "Please upload a JPEG, PNG, or PDF file.",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB in bytes
    if (file.size > maxSize) {
      toast({
        title: "File Too Large",
        description: "Please upload a file smaller than 5MB.",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    
    // Simulate upload process
    setTimeout(() => {
      setUploadedFile(file);
      setIsUploading(false);
      toast({
        title: "Upload Successful",
        description: "Payment slip uploaded successfully.",
      });
    }, 2000);
  };

  const handleConfirmPayment = () => {
    if (!uploadedFile) {
      toast({
        title: "Upload Required",
        description: "Please upload your payment slip to continue.",
        variant: "destructive",
      });
      return;
    }
    
    onPaymentComplete();
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-background via-card to-background">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-serif text-5xl font-bold text-gold mb-4">
              Payment Details
            </h1>
            <p className="text-muted-foreground text-xl">
              Complete your adult nomination with payment
            </p>
            <div className="mt-4 p-4 bg-card rounded-lg border border-gold/20 inline-block">
              <p className="text-foreground">
                <span className="font-semibold">Nominee:</span> {nominationData.name}
              </p>
              <p className="text-foreground">
                <span className="font-semibold">Category:</span> {nominationData.category}
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bank Details */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-card border-gold/20">
                <CardHeader>
                  <CardTitle className="flex items-center text-gold">
                    <Building2 className="mr-2" />
                    Bank Payment Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-6 bg-background rounded-lg border border-gold/10">
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <Label className="text-muted-foreground">Bank:</Label>
                        <span className="font-semibold text-foreground">People's Bank</span>
                      </div>
                      <div className="flex justify-between">
                        <Label className="text-muted-foreground">Branch:</Label>
                        <span className="font-semibold text-foreground">Colombo Main</span>
                      </div>
                      <div className="flex justify-between">
                        <Label className="text-muted-foreground">Account Number:</Label>
                        <span className="font-semibold text-gold">1234567890</span>
                      </div>
                      <div className="flex justify-between">
                        <Label className="text-muted-foreground">Account Name:</Label>
                        <span className="font-semibold text-foreground">Sinhawalokanaya Awards</span>
                      </div>
                      <div className="border-t pt-4">
                        <div className="flex justify-between">
                          <Label className="text-muted-foreground">Registration Fee:</Label>
                          <span className="text-2xl font-bold text-gold">LKR 2,500</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gold/10 rounded-lg border border-gold/20">
                    <h3 className="font-semibold text-foreground mb-2">Payment Instructions:</h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Make the payment to the above bank details</li>
                      <li>• Keep the bank slip as proof of payment</li>
                      <li>• Upload a clear photo of the payment slip</li>
                      <li>• Your nomination will be processed upon verification</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Upload Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="bg-card border-gold/20">
                <CardHeader>
                  <CardTitle className="flex items-center text-gold">
                    <Upload className="mr-2" />
                    Upload Payment Slip
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {!uploadedFile ? (
                    <div className="border-2 border-dashed border-gold/30 rounded-lg p-8 text-center hover:border-gold/50 transition-colors">
                      <FileImage className="mx-auto text-gold mb-4" size={48} />
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        Upload Payment Slip
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Upload a clear photo or scan of your bank payment slip
                      </p>
                      <Input
                        type="file"
                        accept="image/jpeg,image/jpg,image/png,application/pdf"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="payment-slip"
                        disabled={isUploading}
                      />
                      <Label htmlFor="payment-slip" className="cursor-pointer">
                        <Button 
                          type="button" 
                          className="bg-gold text-background hover:bg-yellow-400"
                          disabled={isUploading}
                          asChild
                        >
                          <span>
                            {isUploading ? "Uploading..." : "Choose File"}
                          </span>
                        </Button>
                      </Label>
                      <p className="text-xs text-muted-foreground mt-2">
                        Supported formats: JPEG, PNG, PDF (max 5MB)
                      </p>
                    </div>
                  ) : (
                    <div className="p-6 bg-background rounded-lg border border-gold/20">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                          <CheckCircle className="text-background" size={24} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">File Uploaded Successfully</h3>
                          <p className="text-sm text-muted-foreground">{uploadedFile.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-4 border-t">
                        <Label htmlFor="reupload" className="cursor-pointer">
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="border-gold text-gold hover:bg-gold hover:text-background"
                            asChild
                          >
                            <span>Upload Different File</span>
                          </Button>
                        </Label>
                        <Input
                          type="file"
                          accept="image/jpeg,image/jpg,image/png,application/pdf"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="reupload"
                        />
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
                    <Button
                      variant="outline"
                      onClick={onBack}
                      className="flex items-center border-gold text-gold hover:bg-gold hover:text-background"
                    >
                      <ArrowLeft className="mr-2" size={16} />
                      Back to Registration
                    </Button>
                    
                    <Button
                      onClick={handleConfirmPayment}
                      disabled={!uploadedFile}
                      className="bg-gold text-background hover:bg-yellow-400 font-semibold flex-1"
                    >
                      <CreditCard className="mr-2" size={16} /> Submit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}