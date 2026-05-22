import { Link } from "wouter";
import { Instagram, Twitter, Facebook, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-primary/20 pt-20 pb-10 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-1 bg-primary/30 shadow-[0_0_50px_2px_rgba(201,168,76,0.3)]"></div>
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-primary/30">
                <img src="/assets/divyora-logo.jpeg" alt="DIVYORA" className="w-full h-full object-cover" />
              </div>
              <span className="font-serif text-2xl tracking-widest gold-text-gradient">DIVYORA</span>
            </Link>
            <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-8">
              Curating The Rare. India's most prestigious luxury lifestyle brand, blending royal heritage with artificial intelligence.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="font-sans uppercase tracking-widest text-sm text-foreground mb-6">Collections</h4>
            <ul className="space-y-4">
              <li><a href="#sarees" className="text-muted-foreground hover:text-primary transition-colors text-sm">Royal Banarasi</a></li>
              <li><a href="#sarees" className="text-muted-foreground hover:text-primary transition-colors text-sm">Kanjivaram Silks</a></li>
              <li><a href="#jewellery" className="text-muted-foreground hover:text-primary transition-colors text-sm">Temple Jewellery</a></li>
              <li><a href="#jewellery" className="text-muted-foreground hover:text-primary transition-colors text-sm">Bridal Kundan</a></li>
              <li><a href="#skincare" className="text-muted-foreground hover:text-primary transition-colors text-sm">Luxury Skincare</a></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="font-sans uppercase tracking-widest text-sm text-foreground mb-6">Experience</h4>
            <ul className="space-y-4">
              <li><a href="#ai-studio" className="text-muted-foreground hover:text-primary transition-colors text-sm">Virtual Saree Try-On</a></li>
              <li><a href="#ai-studio" className="text-muted-foreground hover:text-primary transition-colors text-sm">AI Skin Analyzer</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Book Bridal Consultation</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Our Heritage</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Store Locator</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="font-sans uppercase tracking-widest text-sm text-foreground mb-6">Contact & Concierge</h4>
            <address className="not-italic text-sm text-muted-foreground space-y-3 mb-6">
              <p>B-220, CR Park</p>
              <p>New Delhi – 110019</p>
            </address>
            <div className="space-y-3 text-sm text-muted-foreground mb-8">
              <p><a href="mailto:care@divyora.in" className="hover:text-primary transition-colors">care@divyora.in</a></p>
              <p><a href="tel:8420446661" className="hover:text-primary transition-colors">8420446661</a> / <a href="tel:8240054247" className="hover:text-primary transition-colors">8240054247</a></p>
            </div>
            
            <div className="relative">
              <input 
                type="email" 
                placeholder="Subscribe to our newsletter" 
                className="w-full bg-transparent border-b border-border py-2 pr-8 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-primary hover:text-primary/80 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground font-sans tracking-wider">
            &copy; {new Date().getFullYear()} DIVYORA LUXURY PRIVATE LIMITED. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground font-sans uppercase tracking-wider">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Shipping</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
