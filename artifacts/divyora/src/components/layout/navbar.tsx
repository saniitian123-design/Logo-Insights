import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Search, ShoppingBag, User } from "lucide-react";
import { useStoreCart } from "@/store/cart-context";

export default function Navbar() {
  const { cart } = useStoreCart();
  const cartCount = cart?.items_count ?? 0;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { name: "Collections", href: "#collections" },
    { name: "Sarees", href: "#sarees" },
    { name: "Jewellery", href: "#jewellery" },
    { name: "Shop", href: "/shop" },
    { name: "AI Studio", href: "#ai-studio" },
    { name: "Beauty", href: "#skincare" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 w-full z-40 transition-all duration-500 ${
          isScrolled 
            ? "bg-background/80 backdrop-blur-md border-b border-primary/20 py-3" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-foreground hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Desktop Links (Left) */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.slice(0, 3).map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-sm font-sans tracking-wider uppercase text-foreground/80 hover:text-primary transition-colors cursor-pointer relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Logo */}
          <Link href="/" className="flex flex-col items-center cursor-pointer group">
            <div className="w-10 h-10 md:w-14 md:h-14 rounded-full overflow-hidden border border-primary/20 group-hover:border-primary/60 transition-colors">
              <img 
                src="/assets/divyora-logo.jpeg" 
                alt="DIVYORA Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xl md:text-2xl font-serif font-semibold tracking-widest mt-2 gold-text-gradient opacity-0 md:opacity-100 absolute top-full pointer-events-none group-hover:opacity-100 transition-opacity">DIVYORA</span>
          </Link>

          {/* Desktop Links & Icons (Right) */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.slice(3).map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-sm font-sans tracking-wider uppercase text-foreground/80 hover:text-primary transition-colors cursor-pointer relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            
            <div className="flex items-center space-x-5 border-l border-border pl-6">
              <button className="text-foreground/80 hover:text-primary transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="text-foreground/80 hover:text-primary transition-colors">
                <User className="w-5 h-5" />
              </button>
              <Link href="/cart" aria-label={`Shopping bag with ${cartCount} items`} className="text-foreground/80 hover:text-primary transition-colors relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && <span className="absolute -top-2 -right-2 min-w-4 h-4 px-1 bg-primary rounded-full flex items-center justify-center text-[9px] text-primary-foreground font-bold">{cartCount}</span>}
              </Link>
            </div>
          </div>

          {/* Mobile Icons */}
          <div className="flex md:hidden items-center space-x-4">
            <Link href="/cart" className="text-foreground/80 hover:text-primary relative" aria-label="Shopping bag">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && <span className="absolute -top-2 -right-2 min-w-4 h-4 px-1 bg-primary rounded-full flex items-center justify-center text-[9px] text-primary-foreground font-bold">{cartCount}</span>}
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-background/95 backdrop-blur-xl z-50 transition-transform duration-500 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex justify-between items-center border-b border-border">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/20">
              <img src="/assets/divyora-logo.jpeg" alt="DIVYORA" className="w-full h-full object-cover" />
            </div>
            <span className="font-serif text-xl tracking-widest text-primary">DIVYORA</span>
          </div>
          <button onClick={() => setMobileMenuOpen(false)} className="text-foreground hover:text-primary">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="flex flex-col py-8 px-6 space-y-6">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-serif tracking-wider text-foreground hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
        <div className="absolute bottom-10 left-6 right-6 flex justify-between border-t border-border pt-6">
           <button className="flex items-center gap-2 text-sm uppercase tracking-widest hover:text-primary">
              <User className="w-4 h-4" /> Account
            </button>
            <button className="flex items-center gap-2 text-sm uppercase tracking-widest hover:text-primary">
              <Search className="w-4 h-4" /> Search
            </button>
        </div>
      </div>
    </>
  );
}
