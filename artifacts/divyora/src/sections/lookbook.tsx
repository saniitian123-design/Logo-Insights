import { motion } from "framer-motion";

export default function Lookbook() {
  const images = [
    { src: "/assets/model-1.png", span: "md:col-span-2 md:row-span-2" },
    { src: "/assets/saree-3.png", span: "md:col-span-1 md:row-span-1" },
    { src: "/assets/jewel-1.png", span: "md:col-span-1 md:row-span-1" },
    { src: "/assets/saree-2.png", span: "md:col-span-2 md:row-span-1" },
  ];

  return (
    <section className="py-32 bg-[#050505]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-primary font-sans uppercase tracking-[0.3em] text-sm mb-4">The Lookbook</h4>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
            Worn By <span className="italic gold-text-gradient">Icons</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className={`${img.span} relative overflow-hidden group cursor-crosshair`}
            >
              <img 
                src={img.src} 
                alt="DIVYORA Lookbook" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="absolute bottom-6 left-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <button className="text-xs font-sans uppercase tracking-widest font-bold text-foreground bg-background/50 backdrop-blur-md px-4 py-2 border border-primary/30 hover:bg-primary hover:text-primary-foreground transition-colors">
                  Shop The Look
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <p className="font-serif text-2xl md:text-3xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Follow <span className="text-primary">@DIVYORA</span> on Instagram to join the inner circle of royal aesthetes.
          </p>
        </div>
      </div>
    </section>
  );
}
