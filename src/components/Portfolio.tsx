import work1 from "@/assets/work-1.png";
import work2 from "@/assets/work-2.jpeg";
import work3 from "@/assets/work-3.jpeg";
import work4 from "@/assets/work-4.jpeg";
import work5 from "@/assets/work-5.png";
import work6 from "@/assets/work-6.png";
import work7 from "@/assets/work-7.png";
import work8 from "@/assets/work-8.png";

const portfolioImages = [
  { src: work1, alt: "Modern basement renovation with LED lighting" },
  { src: work2, alt: "Spacious living room with wood flooring renovation" },
  { src: work3, alt: "Kitchen renovation with black countertops" },
  { src: work4, alt: "Updated kitchen with modern cabinets" },
  { src: work5, alt: "Contemporary kitchen remodel with island" },
  { src: work6, alt: "Bathroom tub installation and tiling" },
  { src: work7, alt: "Outdoor metal railing installation" },
  { src: work8, alt: "Custom outdoor stone stairs and deck" },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-primary">Our Work</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Take a look at some of our recently completed projects across Dallas-Fort Worth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {portfolioImages.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg aspect-square group cursor-pointer"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <p className="text-primary-foreground text-center font-medium">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
