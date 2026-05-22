import { motion } from "framer-motion";
import { ScanFace, Camera, Sparkles, MessageSquareText } from "lucide-react";

export default function AiStudio() {
  const features = [
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Virtual Saree Drape",
      desc: "Upload a photo to see how our heritage weaves drape on your exact silhouette."
    },
    {
      icon: <ScanFace className="w-6 h-6" />,
      title: "Jewellery Try-On",
      desc: "Experience 3D mapping that perfectly places our heavy bridal sets on you."
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Skin Analyzer",
      desc: "Clinical-grade computer vision analyzes 12 skin metrics for precise regimens."
    },
    {
      icon: <MessageSquareText className="w-6 h-6" />,
      title: "Royal Stylist Bot",
      desc: "Chat with an AI trained on 50 years of Indian bridal couture history."
    }
  ];

  return (
    <section id="ai-studio" className="py-32 bg-background relative overflow-hidden border-y border-primary/10">
      {/* Abstract Tech Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(201,168,76,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(201,168,76,0.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Text */}
          <div className="lg:w-5/12">
            <div className="inline-flex items-center gap-2 border border-primary/30 bg-primary/5 px-4 py-2 rounded-full mb-8">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <span className="font-sans text-xs uppercase tracking-widest text-primary font-bold">Neural Engine Active</span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
              The <span className="gold-text-gradient italic">Future</span> of Heritage
            </h2>
            <p className="text-muted-foreground font-sans text-lg font-light leading-relaxed mb-10">
              Step into the DIVYORA AI Studio. Our proprietary neural networks map your features, analyze your skin, and understand your preferences to curate a luxury experience previously reserved for royalty.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="w-12 h-12 rounded border border-primary/20 bg-card flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {feature.icon}
                  </div>
                  <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-foreground mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Interface Mockup */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-7/12 w-full"
          >
            <div className="relative gold-border-gradient p-[1px] rounded-xl bg-card/50 backdrop-blur-xl">
              <div className="bg-[#050505] rounded-xl overflow-hidden shadow-2xl">
                {/* Fake UI Header */}
                <div className="h-10 border-b border-primary/20 flex items-center px-4 gap-2 bg-[#0a0a0a]">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                  <div className="mx-auto text-[10px] font-mono text-muted-foreground tracking-widest">DIVYORA_VISION_OS_v2.0</div>
                </div>
                
                <div className="aspect-[16/9] relative">
                  <img 
                    src="/assets/ai-studio.png" 
                    alt="AI Studio Interface" 
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Fake UI Overlay Elements */}
                  <div className="absolute top-4 left-4 border border-primary/40 bg-background/80 backdrop-blur px-3 py-2 font-mono text-[10px] text-primary">
                    [FACE_DETECTED: ACCURACY 99.8%]
                  </div>
                  
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <button className="bg-primary text-primary-foreground px-4 py-2 font-sans text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                      <ScanFace className="w-4 h-4" /> Start Scan
                    </button>
                  </div>
                  
                  {/* Scanner Line */}
                  <motion.div 
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                    className="absolute left-0 right-0 h-1 bg-primary/50 shadow-[0_0_10px_rgba(201,168,76,0.8)] z-20 pointer-events-none"
                  />
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
