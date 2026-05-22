import { motion } from "framer-motion";

export default function BrandStory() {
  return (
    <section className="py-32 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="lg:w-1/2 relative"
          >
            <div className="aspect-[3/4] relative gold-border-gradient p-1">
              <div className="w-full h-full overflow-hidden relative group">
                <img 
                  src="/assets/divyora-banner.jpeg" 
                  alt="DIVYORA Heritage" 
                  className="w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-background/20 mix-blend-overlay"></div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 border border-primary/30 rounded-full flex items-center justify-center p-2 backdrop-blur-md bg-background/50 animate-[spin_20s_linear_infinite]">
              <div className="w-full h-full border border-primary border-dashed rounded-full"></div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:w-1/2"
          >
            <h4 className="text-primary font-sans uppercase tracking-[0.3em] text-sm mb-6">Our Legacy</h4>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
              A Palace of <span className="gold-text-gradient italic">Modern Antiquity</span>
            </h2>
            <div className="space-y-6 text-muted-foreground font-sans text-lg font-light leading-relaxed">
              <p>
                DIVYORA celebrates timeless Indian elegance, reimagined for the modern sovereign. We traverse the narrow alleys of Varanasi and the ancient temple towns of the South to curate pieces that carry the weight of centuries.
              </p>
              <p>
                But history is only half our story. Armed with bespoke artificial intelligence, we bring the personal touch of a royal couturier to the digital realm. Every recommendation, every virtual try-on, every skincare ritual is precision-engineered for you.
              </p>
              <p className="text-foreground/90 italic font-serif text-xl border-l-2 border-primary/50 pl-6 my-8">
                "Not just fashion. Not just beauty. A living, breathing curation of the rare."
              </p>
            </div>
            
            <div className="mt-12">
              <img src="/assets/divyora-logo.jpeg" alt="Signature" className="w-20 opacity-80 mix-blend-screen grayscale" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
