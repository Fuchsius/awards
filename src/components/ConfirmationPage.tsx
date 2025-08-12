import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Trophy, 
  CheckCircle, 
  Crown, 
  Sparkles, 
  Calendar,
  Mail,
  Phone,
  Home,
  Share2
} from "lucide-react";

interface ConfirmationPageProps {
  nominationData: {
    name: string;
    category: string;
    type: "adult" | "child";
    email: string;
    phone: string;
  };
  showPaymentInfo?: boolean;
}

export default function ConfirmationPage({ nominationData, showPaymentInfo = false }: ConfirmationPageProps) {
  const isChild = nominationData.type === "child";

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-background via-card to-background">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Success Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="text-center mb-12"
          >
            <div className="relative inline-block">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 w-32 h-32 border-4 border-gold/20 rounded-full"
              />
              <div className="w-32 h-32 bg-gradient-to-br from-gold to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-8 relative z-10">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                >
                  <CheckCircle className="text-background text-5xl" />
                </motion.div>
              </div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <h1 className="font-serif text-5xl font-bold text-gold mb-4">
                Nomination Received!
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Thank you! Your nomination for the Sinhawalokanaya Awards has been successfully submitted.
              </p>
              
              {/* Sparkle animations */}
              <div className="relative">
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-4 left-1/4 text-gold"
                >
                  <Sparkles size={24} />
                </motion.div>
                <motion.div
                  animate={{ 
                    scale: [1.2, 1, 1.2],
                    rotate: [360, 180, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                  className="absolute -top-8 right-1/4 text-gold"
                >
                  <Sparkles size={20} />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Nomination Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mb-12"
          >
            <Card className="bg-card border-gold/20 overflow-hidden">
              <div className="bg-gradient-to-r from-gold/10 via-transparent to-gold/10 p-1">
                <CardContent className="p-8 bg-card">
                  <div className="text-center mb-8">
                    <div className="flex items-center justify-center mb-4">
                      {isChild ? (
                        <Crown className="text-gold mr-3" size={32} />
                      ) : (
                        <Trophy className="text-gold mr-3" size={32} />
                      )}
                      <h2 className="font-serif text-3xl font-bold text-foreground">
                        {isChild ? "Young Achiever" : "Excellence Award"} Nomination
                      </h2>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="p-4 bg-background rounded-lg border border-gold/10">
                        <h3 className="font-semibold text-gold mb-2">Nominee Details</h3>
                        <div className="space-y-2 text-foreground">
                          <p><span className="text-muted-foreground">Name:</span> <span className="font-semibold">{nominationData.name}</span></p>
                          <p><span className="text-muted-foreground">Category:</span> <span className="font-semibold">{nominationData.category}</span></p>
                          <p><span className="text-muted-foreground">Type:</span> <span className="font-semibold capitalize">{nominationData.type} Award</span></p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-background rounded-lg border border-gold/10">
                        <h3 className="font-semibold text-gold mb-2">Contact Information</h3>
                        <div className="space-y-2 text-foreground">
                          <div className="flex items-center">
                            <Mail className="text-muted-foreground mr-2" size={16} />
                            <span className="text-sm">{nominationData.email}</span>
                          </div>
                          <div className="flex items-center">
                            <Phone className="text-muted-foreground mr-2" size={16} />
                            <span className="text-sm">{nominationData.phone}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          </motion.div>

          {/* Payment Status (for adults only) */}
          {showPaymentInfo && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="mb-12"
            >
              <Card className="bg-background border-gold/20">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center mr-3">
                      <CheckCircle className="text-background" size={16} />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-gold">Payment Received</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Your payment slip has been uploaded successfully. Our team will verify the payment and process your nomination accordingly.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="mb-12"
          >
            <Card className="bg-card border-gold/20">
              <CardContent className="p-8">
                <h2 className="font-serif text-2xl font-bold text-gold mb-6 text-center">
                  What Happens Next?
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="text-center p-4 rounded-lg bg-background border border-gold/10"
                  >
                    <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calendar className="text-gold" size={24} />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">Review Process</h3>
                    <p className="text-sm text-muted-foreground">
                      Our panel will review your nomination within 5-7 business days
                    </p>
                  </motion.div>
                  
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="text-center p-4 rounded-lg bg-background border border-gold/10"
                  >
                    <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Mail className="text-gold" size={24} />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">Confirmation</h3>
                    <p className="text-sm text-muted-foreground">
                      You'll receive an email confirmation with further details
                    </p>
                  </motion.div>
                  
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="text-center p-4 rounded-lg bg-background border border-gold/10"
                  >
                    <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Trophy className="text-gold" size={24} />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">Award Ceremony</h3>
                    <p className="text-sm text-muted-foreground">
                      Winners will be invited to our prestigious award ceremony
                    </p>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
            className="text-center space-y-4"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button className="bg-gold text-background hover:bg-yellow-400 font-semibold px-8">
                  <Home className="mr-2" size={16} />
                  Return to Home
                </Button>
              </Link>
              
              <Link href="/about">
                <Button 
                  variant="outline" 
                  className="border-gold text-gold hover:bg-gold hover:text-background px-8"
                >
                  Learn More About Awards
                </Button>
              </Link>
            </div>
            
            <div className="pt-4">
              <p className="text-muted-foreground text-sm mb-4">
                Share this achievement with others:
              </p>
              <div className="flex justify-center space-x-4">
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="text-muted-foreground hover:text-gold"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: 'Sinhawalokanaya Awards Nomination',
                        text: `I just nominated ${nominationData.name} for the ${nominationData.category} award!`,
                        url: window.location.origin
                      });
                    }
                  }}
                >
                  <Share2 size={16} className="mr-1" />
                  Share
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}