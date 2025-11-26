import { Wrench, Paintbrush, Hammer, Home, Droplets, Lightbulb } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: <Paintbrush className="h-8 w-8" />,
    title: "Interior Painting",
    description: "Professional painting services to transform your home's interior with quality finishes.",
  },
  {
    icon: <Home className="h-8 w-8" />,
    title: "Kitchen Remodeling",
    description: "Complete kitchen renovations including cabinets, countertops, and modern upgrades.",
  },
  {
    icon: <Droplets className="h-8 w-8" />,
    title: "Bathroom Renovation",
    description: "Full bathroom remodels with modern fixtures, tiling, and elegant designs.",
  },
  {
    icon: <Hammer className="h-8 w-8" />,
    title: "Flooring Installation",
    description: "Expert installation of hardwood, tile, laminate, and vinyl flooring.",
  },
  {
    icon: <Lightbulb className="h-8 w-8" />,
    title: "Electrical Work",
    description: "Licensed electrical services including lighting installation and repairs.",
  },
  {
    icon: <Wrench className="h-8 w-8" />,
    title: "General Repairs",
    description: "Comprehensive home repair services for all your maintenance needs.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-primary">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive home repair and renovation services to meet all your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="border-border hover:border-accent transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center text-accent">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
