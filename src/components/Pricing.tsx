import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const Pricing = () => {
  const features = [
    "One-click billing system",
    "Inventory management",
    "Mobile dashboard access",
    "Customer database",
    "Daily sales reports",
    "Low stock alerts",
    "UPI payment integration",
    "Cloud data backup",
    "WhatsApp support",
    "Free updates & training"
  ];

  return (
    <section className="py-20 bg-background">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            No hidden costs, no complex plans. Just one affordable price to transform your chicken shop
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-md mx-auto">
          <div className="pricing-card-featured text-center">
            {/* Popular Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-semibold">
                Most Popular
              </div>
            </div>

            {/* Pricing Header */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                ChickBill Complete
              </h3>
              <p className="text-muted-foreground mb-6">
                Everything you need to digitize your chicken shop
              </p>
              
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-4xl font-bold text-primary">₹6,000</span>
                  <span className="text-muted-foreground">one-time setup</span>
                </div>
                <div className="text-lg text-foreground">
                  + <span className="font-semibold text-primary">₹349/month</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Includes installation, training & ongoing support
                </p>
              </div>
            </div>

            {/* Features List */}
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-foreground text-left">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Button 
              className="btn-hero w-full text-lg py-4 mb-4"
              onClick={() => window.open('https://wa.me/919444420367?text=Hi, I want to start my digital journey with ChickBill', '_blank')}
            >
              Start Your Digital Journey
            </Button>
            
            <p className="text-sm text-muted-foreground">
              Free demo available • WhatsApp support included
            </p>
          </div>
        </div>

        {/* Value Props */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h4 className="font-semibold text-foreground mb-2">No Hidden Costs</h4>
            <p className="text-sm text-muted-foreground">
              What you see is what you pay. No surprise charges or additional fees.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📱</span>
            </div>
            <h4 className="font-semibold text-foreground mb-2">Complete Setup</h4>
            <p className="text-sm text-muted-foreground">
              We install, configure and train your team. You focus on running your shop.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h4 className="font-semibold text-foreground mb-2">ROI Guarantee</h4>
            <p className="text-sm text-muted-foreground">
              Save 10+ hours per week or get your first month free.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;