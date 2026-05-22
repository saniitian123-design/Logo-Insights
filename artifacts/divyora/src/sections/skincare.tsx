import { motion } from "framer-motion";

export default function SkincareSection() {
  const kits = [
    { name: "Bridal Glow Ritual", desc: "24K Gold & Saffron Elixir", image: "/assets/skin-1.png" },
    { name: "Luxury Hydration", desc: "Himalayan Rose & Lotus", image: "/assets/skin-1.png" },
    { name: "Anti-Aging Royal", desc: "Kumkumadi Night Serum", image: "/assets/skin-1.png" },
    { name: "Daily Radiance", desc: "Sandalwood Cleansing Milk", image: "/assets/skin-1.png" },
    { name: "Premium Spa", desc: "Ubtan Body Polisher", image: "/assets/skin-1.png" },
  ];

  return (
    <section id="skincare" className="py-32 bg-[#050505]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8 text-center md:text-left">
          <div className="max-w-2xl">
            <h4 className="text-primary font-sans uppercase tracking-[0.3em] text-sm mb-4">Apothecary</h4>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
              Ayurveda, <span className="italic gold-text-gradient">Elevated</span>
            </h2>
            <p className="text-muted-foreground font-sans text-lg font-light">
              Ancient royal formulations preserved in dark violet glass. Clinically proven, ritually crafted.
            </p>
          </div>
          <button className="px-8 py-3 bg-primary text-primary-foreground font-sans uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors shrink-0">
            Shop Skincare
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {kits.map((kit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group cursor-pointer"
            >
              <div className="bg-[#0a0a0a] border border-border p-6 mb-4 aspect-[4/5] flex items-center justify-center relative overflow-hidden group-hover:border-primary/50 transition-colors">
                {/* Glow behind bottle */}
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full blur-2xl scale-50 group-hover:scale-150"></div>
                
                <img 
                  src={kit.image} 
                  alt={kit.name} 
                  className="w-full h-full object-contain relative z-10 transform group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-700 drop-shadow-2xl"
                />
              </div>
              <div className="text-center">
                <h3 className="font-serif text-lg text-foreground mb-1 group-hover:text-primary transition-colors">{kit.name}</h3>
                <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground">{kit.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
