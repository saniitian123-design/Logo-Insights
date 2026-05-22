import { motion } from "framer-motion";

export default function Handicrafts() {
  return (
    <section className="py-32 bg-background relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="order-2 lg:order-1 relative aspect-[4/5] lg:aspect-auto lg:h-[600px] gold-border-gradient p-1"
          >
            <img 
              src="/assets/craft-1.png" 
              alt="Luxury Handicraft" 
              className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute -bottom-6 -right-6 bg-card border border-primary/30 p-6 max-w-[250px] shadow-2xl backdrop-blur-md">
              <p className="font-serif italic text-lg text-foreground mb-2">"True luxury is preserving the human touch."</p>
              <p className="font-sans text-xs uppercase tracking-widest text-primary">— Divyora Artisans</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h4 className="text-primary font-sans uppercase tracking-[0.3em] text-sm mb-4">The Artisan Fund</h4>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
              Palace Decor & <br/><span className="gold-text-gradient italic">Rare Antiquities</span>
            </h2>
            <div className="space-y-6 text-muted-foreground font-sans text-lg font-light leading-relaxed mb-10">
              <p>
                A palace is not built with fabrics alone. DIVYORA's decor collection sources the finest brass, marble, and wooden artifacts from the inner sanctums of Indian craftsmanship.
              </p>
              <p>
                Every piece in this collection directly funds the artisan families who have held these secrets for generations, ensuring that the fire of Indian artistry never dims.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="border-l border-primary/30 pl-4">
                <p className="font-serif text-3xl text-foreground mb-1">400+</p>
                <p className="font-sans text-xs uppercase tracking-widest text-primary">Artisan Families</p>
              </div>
              <div className="border-l border-primary/30 pl-4">
                <p className="font-serif text-3xl text-foreground mb-1">100%</p>
                <p className="font-sans text-xs uppercase tracking-widest text-primary">Fair Trade</p>
              </div>
            </div>

            <button className="group relative px-8 py-4 border border-primary text-primary font-sans uppercase tracking-widest text-sm overflow-hidden inline-flex">
              <span className="relative z-10 group-hover:text-primary-foreground transition-colors duration-300">Explore Decor</span>
              <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
