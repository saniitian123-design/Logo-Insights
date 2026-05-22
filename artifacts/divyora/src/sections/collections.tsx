import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function CollectionsOverview() {
  const categories = [
    {
      id: "sarees",
      title: "Royal Weaves",
      subtitle: "Heritage Sarees",
      image: "/assets/saree-2.png",
      span: "md:col-span-2 md:row-span-2"
    },
    {
      id: "jewellery",
      title: "Temple Gold",
      subtitle: "Fine Jewellery",
      image: "/assets/jewel-1.png",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      id: "skincare",
      title: "Ayurvedic Alchemy",
      subtitle: "Luxury Skincare",
      image: "/assets/skin-1.png",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      id: "handicrafts",
      title: "Palace Decor",
      subtitle: "Brass & Marble",
      image: "/assets/craft-1.png",
      span: "md:col-span-2 md:row-span-1"
    }
  ];

  return (
    <section id="collections" className="py-32 bg-[#080808]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-sans uppercase tracking-[0.3em] text-sm mb-4"
          >
            The Galleries
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6"
          >
            Curations of <span className="italic gold-text-gradient">Distinction</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-[auto_auto_auto] md:grid-rows-2 gap-4 h-auto md:h-[800px]">
          {categories.map((cat, index) => (
            <motion.a
              href={`#${cat.id}`}
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className={`group relative overflow-hidden bg-card ${cat.span} block`}
            >
              <div className="absolute inset-0">
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80"></div>
              </div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-primary font-sans uppercase tracking-widest text-xs mb-2">{cat.subtitle}</p>
                  <h3 className="font-serif text-3xl md:text-4xl text-foreground mb-4">{cat.title}</h3>
                  <div className="flex items-center gap-2 text-foreground/70 font-sans text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span>Explore Gallery</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
              
              {/* Border glow effect on hover */}
              <div className="absolute inset-0 border border-transparent group-hover:border-primary/30 transition-colors duration-500 z-10 pointer-events-none"></div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
