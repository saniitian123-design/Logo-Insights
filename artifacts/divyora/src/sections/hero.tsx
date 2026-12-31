import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/divyora-homepage-bg.jpg"
          alt="DIVYORA luxury Indian bridal editorial"
          className="w-full h-full object-cover opacity-40 object-center mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
      </div>

      <div className="container relative z-10 mx-auto px-6 text-center flex flex-col items-center pt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 2.5 }}
          className="w-20 h-20 md:w-32 md:h-32 rounded-full overflow-hidden border border-primary/40 mb-8 gold-glow"
        >
          <img
            src="/assets/divyora-logo.jpeg"
            alt="DIVYORA"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 2.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl xl:text-9xl tracking-tight mb-6 leading-none gold-text-gradient"
        >
          Timeless Beauty.<br className="hidden md:block" /> Rare Elegance.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.2, ease: "easeOut" }}
          className="font-sans text-lg md:text-xl lg:text-2xl text-foreground/80 tracking-widest uppercase max-w-2xl mx-auto mb-12"
        >
          Curating the rare. Where Royal Indian Heritage meets Artificial Intelligence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.5, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-6 items-center"
        >
          <a href="#collections" className="group relative px-8 py-4 bg-primary text-primary-foreground font-sans uppercase tracking-widest text-sm overflow-hidden flex items-center gap-3 w-full sm:w-auto justify-center">
            <span className="relative z-10 font-semibold">Explore Collections</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></div>
          </a>

          <a href="#ai-studio" className="group px-8 py-4 bg-transparent border border-primary/40 text-primary font-sans uppercase tracking-widest text-sm flex items-center gap-3 hover:border-primary transition-colors w-full sm:w-auto justify-center">
            <Sparkles className="w-4 h-4 group-hover:scale-110 transition-transform text-primary" />
            <span>Enter AI Studio</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-primary/60 font-sans">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-primary/60 to-transparent overflow-hidden">
          <motion.div
            animate={{ y: [0, 64] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-primary"
          />
        </div>
      </motion.div>
    </section>
  );
}
