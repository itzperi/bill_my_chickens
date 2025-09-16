import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      shop: "Kumar Chicken Center, Mumbai",
      quote: "ChickBill saved me 3 hours daily! No more manual billing, everything is automatic. My customers love the professional receipts.",
      rating: 5,
      savings: "3 hours daily"
    },
    {
      name: "Priya Sharma",
      shop: "Fresh Chicken Corner, Delhi",
      quote: "The inventory tracking is amazing. I never run out of stock now and can plan my purchases better. Revenue increased by 30%.",
      rating: 5,
      savings: "30% revenue increase"
    },
    {
      name: "Mohammed Ali",
      shop: "Ali's Chicken Shop, Bangalore", 
      quote: "Mobile app is so convenient! I can check my sales even when I'm not at the shop. The UPI integration made payments seamless.",
      rating: 5,
      savings: "Mobile convenience"
    }
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Chicken Shop Owners Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real stories from shop owners who transformed their business with ChickBill
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              {/* Rating Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, starIndex) => (
                  <Star key={starIndex} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>

              {/* Author Info */}
              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.shop}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-primary">
                      {testimonial.savings}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-soft border border-border">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Active Shops</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">₹10L+</div>
              <div className="text-muted-foreground">Bills Processed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">15k+</div>
              <div className="text-muted-foreground">Hours Saved</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">4.9⭐</div>
              <div className="text-muted-foreground">Customer Rating</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            Join Happy Chicken Shop Owners
          </h3>
          <p className="text-muted-foreground mb-6">
            Start saving time and growing profits today
          </p>
          <button className="btn-hero">
            Get Your Free Demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;