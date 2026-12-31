import { motion } from "framer-motion";
import { Sparkles, ShoppingBag } from "lucide-react";

export default function SareeCollections() {
  const categories = ["Banarasi", "Kanjivaram", "Chanderi", "Silk", "Bridal", "Designer", "Georgette"];
  
  const products = [
    { id: 1, name: "Midnight Crimson Banarasi", price: "₹45,000", image: "/assets/saree-1.png", isAiRecommended: true },
    { id: 2, name: "Emerald Forest Kanjivaram", price: "₹62,000", image: "/assets/saree-2.png", isAiRecommended: false },
    { id: 3, name: "Royal Maroon Bridal Drape", price: "₹1,25,000", image: "/assets/saree-3.png", isAiRecommended: true },
    { id: 4, name: "Champagne Gold Silk", price: "₹38,000", image: "/assets/saree-1.png", isAiRecommended: false },
    { id: 5, name: "Deep Amethyst Chanderi", price: "₹28,000", image: "/assets/saree-2.png", isAiRecommended: false },
    { id: 6, name: "Obsidian Velvet Designer", price: "₹85,000", image: "/assets/saree-3.png", isAiRecommended: true },
  ];

  return (
    <section id="sarees" className="py-32 bg-background relative border-t border-border">
      {/* Decorative vertical line */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[1px] h-16 bg-primary/30"></div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h4 className="text-primary font-sans uppercase tracking-[0.3em] text-sm mb-4">The Weaves</h4>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl">
              Six Yards of <span className="italic gold-text-gradient">Heritage</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl">Editorial previews from our saree world. Current products, prices and stock are listed in the live DIVYORA store.</p>
          </div>
          <a href="/shop" className="font-sans text-sm uppercase tracking-widest text-foreground hover:text-primary transition-colors border-b border-primary/30 hover:border-primary pb-1">
            Shop all products
          </a>
        </div>

        {/* Categories Scroller */}
        <div className="flex overflow-x-auto pb-8 mb-8 no-scrollbar gap-4 hide-scrollbar">
          {categories.map((cat, i) => (
            <button 
              key={cat}
              className={`whitespace-nowrap px-6 py-2 rounded-full border ${i === 0 ? 'border-primary text-primary bg-primary/5' : 'border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'} font-sans text-sm tracking-wider uppercase transition-all`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative"
            >
              <div className="aspect-[3/4] relative overflow-hidden mb-6 bg-card border border-transparent group-hover:border-primary/30 transition-colors duration-500">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                
                {product.isAiRecommended && (
                  <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-md border border-primary/50 text-primary px-3 py-1.5 flex items-center gap-2 rounded text-[10px] uppercase tracking-widest font-bold">
                    <Sparkles className="w-3 h-3" />
                    AI Match
                  </div>
                )}
                
                {/* Hover overlay with Add to Cart */}
                <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <a href="/shop" className="bg-primary text-primary-foreground font-sans uppercase tracking-widest text-xs px-6 py-3 flex items-center gap-2 translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary/90">
                    <ShoppingBag className="w-4 h-4" />
                    Shop live products
                  </a>
                </div>
              </div>
              
              <div className="text-center px-4">
                <h3 className="font-serif text-xl text-foreground mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="font-sans text-muted-foreground tracking-wider">Explore live collection</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
