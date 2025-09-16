import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Smart Billing Software for{" "}
              <span className="text-primary">Chicken Shops</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Save hours every week, manage inventory, and grow profits – all in one place
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                className="btn-hero text-lg px-8 py-4"
                onClick={() => window.open('https://wa.me/919444420367?text=Hi, I want to start ChickBill for ₹6,000', '_blank')}
              >
                Start for ₹6,000
              </Button>
              <Button 
                variant="outline" 
                className="btn-hero-secondary text-lg px-8 py-4"
                onClick={() => window.open('https://wa.me/919444420367?text=Hi, I would like to see a demo of ChickBill', '_blank')}
              >
                See Demo
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground mb-2">Trusted by chicken shop owners across India</p>
              <div className="flex items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>50+ Active Shops</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>₹10L+ Processed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>5⭐ Rating</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-large">
              <img
                src={heroImage}
                alt="Chicken shop owner using ChickBill software"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent"></div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -left-4 bg-white rounded-xl p-4 shadow-medium border border-border">
              <div className="text-sm font-semibold text-primary">₹349/month</div>
              <div className="text-xs text-muted-foreground">After setup</div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 bg-white rounded-xl p-4 shadow-medium border border-border">
              <div className="text-sm font-semibold text-primary">One-Click</div>
              <div className="text-xs text-muted-foreground">Billing</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;