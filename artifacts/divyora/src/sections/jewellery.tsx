import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

export default function JewellerySection() {
  const products = [
    { id: 1, name: "Maharani Bridal Kundan Set", price: "₹4,50,000", image: "/assets/jewel-1.png" },
    { id: 2, name: "Polki Teardrop Earrings", price: "₹85,000", image: "/assets/jewel-2.png" },
    { id: 3, name: "Antique Temple Bangles", price: "₹1,20,000", image: "/assets/jewel-3.png" },
    { id: 4, name: "Navratna Choker", price: "₹2,10,000", image: "/assets/jewel-1.png" },
    { id: 5, name: "Emerald Cut Jhumkas", price: "₹65,000", image: "/assets/jewel-2.png" },
    { id: 6, name: "24K Solid Gold Kadas", price: "₹3,40,000", image: "/assets/jewel-3.png" },
  ];

  return (
    <section id="jewellery" className="py-32 bg-[#0a0a0a] relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h4 className="text-primary font-sans uppercase tracking-[0.3em] text-sm mb-4">Adornments</h4>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
            The <span className="italic gold-text-gradient">Royal Vault</span>
          </h2>
          <p className="text-muted-foreground font-sans text-lg font-light">
            Heirloom pieces crafted by master artisans using centuries-old techniques. These visuals are editorial previews; shop for current products, prices and availability in the live store.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group"
            >
              <div className="aspect-square relative flex items-center justify-center p-8 bg-[#0f0f0f] border border-[#1a1a1a] mb-6 overflow-hidden rounded-full hover:rounded-xl transition-all duration-700 ease-in-out">
                {/* 360 sparkle effect background */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover rounded-full group-hover:rounded-xl transition-all duration-700 relative z-10 filter drop-shadow-[0_0_15px_rgba(201,168,76,0.2)]"
                />
                
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <a href="/shop" aria-label="Shop DIVYORA jewellery" className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:scale-110 transition-transform shadow-[0_0_20px_rgba(201,168,76,0.4)]">
                    <ShoppingBag className="w-5 h-5" />
                  </a>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="font-serif text-lg text-foreground mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="font-sans text-sm text-primary tracking-widest">Explore live collection</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <a href="/shop" className="inline-flex px-8 py-3 border border-primary/40 text-primary font-sans uppercase tracking-widest text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300">
            Shop the live collection
          </a>
        </div>
      </div>
    </section>
  );
}
