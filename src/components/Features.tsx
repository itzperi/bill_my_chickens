import billingIcon from "@/assets/billing-icon.png";
import inventoryIcon from "@/assets/inventory-icon.png";
import mobileIcon from "@/assets/mobile-icon.png";
import paymentIcon from "@/assets/payment-icon.png";

const Features = () => {
  const features = [
    {
      title: "One-Click Billing",
      description: "Generate professional bills instantly with customer details and itemized pricing. No more manual calculations or paperwork.",
      icon: billingIcon,
      benefits: ["Instant bill generation", "Professional invoices", "Customer database"]
    },
    {
      title: "Inventory Tracking",
      description: "Monitor stock levels, track daily sales, and get alerts when inventory is low. Never run out of chicken again.",
      icon: inventoryIcon,
      benefits: ["Real-time stock levels", "Low stock alerts", "Daily sales reports"]
    },
    {
      title: "Mobile-Friendly Dashboard",
      description: "Access your shop data anytime, anywhere. Check sales, inventory, and generate reports from your smartphone.",
      icon: mobileIcon,
      benefits: ["Mobile access", "Real-time reports", "Cloud backup"]
    },
    {
      title: "Digital Payment Support",
      description: "Accept UPI, card payments, and cash. Automatically track all payment methods and reconcile daily collections.",
      icon: paymentIcon,
      benefits: ["UPI integration", "Card payments", "Payment tracking"]
    }
  ];

  return (
    <section className="py-20 bg-secondary/50">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Run Your Chicken Shop
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our software is designed specifically for chicken shop owners, with features that solve your daily challenges
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="feature-card text-center">
              <div className="mb-6 flex justify-center">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <img
                    src={feature.icon}
                    alt={feature.title}
                    className="w-12 h-12 object-contain"
                  />
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {feature.description}
              </p>

              <ul className="space-y-2">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-soft border border-border max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Ready to Transform Your Chicken Shop?
            </h3>
            <p className="text-muted-foreground mb-6">
              Join 50+ chicken shop owners who are already saving 10+ hours per week
            </p>
            <button className="btn-hero">
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;