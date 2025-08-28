import { Button } from "@/components/ui/button";
import { ArrowRight, Cpu, Wifi, CircuitBoard } from "lucide-react";
import iotLogo from "@/assets/iot-logo.png";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const contact = document.getElementById('contact');
    contact?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-gradient-tech overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(35, 46, 92, 0.9), rgba(35, 46, 92, 0.8)), url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 opacity-20 animate-float">
          <Cpu size={60} className="text-accent" />
        </div>
        <div className="absolute top-1/3 right-20 opacity-20 animate-float" style={{ animationDelay: '2s' }}>
          <Wifi size={40} className="text-tech-green" />
        </div>
        <div className="absolute bottom-32 left-1/4 opacity-20 animate-float" style={{ animationDelay: '4s' }}>
          <CircuitBoard size={50} className="text-secondary" />
        </div>
      </div>

      <div className="container mx-auto px-6 z-10 text-center text-white">
        {/* Logo */}
        <div className="mb-8 animate-fade-in">
          <img 
            src={iotLogo} 
            alt="IoT Maker's Space Logo" 
            className="mx-auto w-64 h-auto drop-shadow-2xl"
          />
        </div>

        {/* Main content */}
        <div className="max-w-4xl mx-auto animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="hero-text">IoT Maker's Space</span>
          </h1>
          
          <p className="text-2xl md:text-3xl font-light mb-4 text-accent-light uppercase tracking-[0.3em]">
            Innovate, Prototype, Launch!
          </p>
          
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto font-light leading-relaxed text-gray-200">
            Center of Excellence at PES University for IoT research, sensor design, and wireless communication systems
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              onClick={scrollToContact}
              size="lg" 
              className="tech-button-primary group text-lg px-10 py-4"
            >
              Join Us
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="bg-white/10 text-white border-white/30 hover:bg-white/20 px-10 py-4 text-lg"
            >
              Explore Research
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};

export default Hero;