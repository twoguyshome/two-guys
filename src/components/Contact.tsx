import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-primary">Get In Touch</h2>
            <p className="text-lg text-muted-foreground">
              Ready to start your project? Contact us today for a free estimate
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-border">
              <CardContent className="p-8 space-y-6">
                <h3 className="text-2xl font-semibold text-primary mb-6">Contact Information</h3>
                
                <div className="space-y-4">
                  <a
                    href="tel:+14699274674"
                    className="flex items-start gap-4 group cursor-pointer hover:text-accent transition-colors"
                  >
                    <Phone className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-muted-foreground group-hover:text-accent transition-colors">
                        (469) 927-4674
                      </p>
                    </div>
                  </a>

                  <a
                    href="mailto:Homerepairtwoguys@gmail.com"
                    className="flex items-start gap-4 group cursor-pointer hover:text-accent transition-colors"
                  >
                    <Mail className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-muted-foreground group-hover:text-accent transition-colors break-all">
                        Homerepairtwoguys@gmail.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://maps.app.goo.gl/6J2S7T3RvczBkgRX8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group cursor-pointer hover:text-accent transition-colors"
                  >
                    <MapPin className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-muted-foreground group-hover:text-accent transition-colors">
                        Dallas – Fort Worth, Texas
                      </p>
                    </div>
                  </a>
                </div>

                <div className="pt-6 border-t border-border">
                  <p className="font-medium mb-4">Connect With Us</p>
                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      size="icon"
                      className="text-whatsapp border-whatsapp hover:bg-whatsapp hover:text-white transition-all"
                      onClick={() => window.open("https://wa.me/14699274674")}
                    >
                      <MessageCircle className="h-5 w-5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all"
                      onClick={() => window.open("https://web.facebook.com/p/2-GUYS-Home-Repair-61557107761726")}
                    >
                      <Facebook className="h-5 w-5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all"
                      onClick={() => window.open("https://www.instagram.com/homerepair.2guys")}
                    >
                      <Instagram className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-primary text-primary-foreground">
              <CardContent className="p-8 h-full flex flex-col justify-center space-y-6">
                <h3 className="text-2xl font-semibold">Request a Free Estimate</h3>
                <p className="text-primary-foreground/90 text-lg">
                  Get started on your home improvement project today. We offer free, no-obligation estimates for all our services.
                </p>
                <div className="space-y-4 pt-4">
                  <Button
                    size="lg"
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-accent-glow text-lg py-6"
                    onClick={() => window.open("tel:+14699274674")}
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Call (469) 927-4674
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-2 border-whatsapp bg-whatsapp text-white hover:bg-whatsapp/90 text-lg py-6"
                    onClick={() => window.open("https://wa.me/14699274674")}
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp Us
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
