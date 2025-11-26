import { Facebook, Instagram, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">2 Guys Home Repair LLC</h3>
            <p className="opacity-90">
              Professional home repair and renovation services in Dallas-Fort Worth, Texas.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 opacity-90">
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-accent transition-colors">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-accent transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://wa.me/14699274674"
                target="_blank"
                rel="noopener noreferrer"
                className="text-whatsapp hover:opacity-80 transition-opacity"
              >
                <MessageCircle className="h-6 w-6" />
              </a>
              <a
                href="https://web.facebook.com/p/2-GUYS-Home-Repair-61557107761726"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="https://www.instagram.com/homerepair.2guys"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center opacity-75">
          <p>&copy; {new Date().getFullYear()} 2 Guys Home Repair LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
