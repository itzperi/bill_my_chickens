import { MessageCircle, Phone, Mail, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Support = () => {
  const supportOptions = [
    {
      icon: MessageCircle,
      title: "WhatsApp Support",
      description: "Instant help via WhatsApp",
      contact: "+91 9444420367",
      action: "Chat Now",
      primary: true
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Direct call support",
      contact: "+91 9444420367",
      action: "Call Now",
      primary: false
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Detailed technical help",
      contact: "billmychickens@gmail.com",
      action: "Email Us",
      primary: false
    }
  ];

  const faqs = [
    {
      question: "How quickly can I start using ChickBill?",
      answer: "We can have you up and running within 24 hours of payment. Our team will install, configure, and train your staff."
    },
    {
      question: "Do I need internet connection all the time?",
      answer: "ChickBill works offline too! Bills are saved locally and sync automatically when internet is available."
    },
    {
      question: "What if I'm not tech-savvy?",
      answer: "No worries! We provide complete training and our interface is designed to be extremely simple. Plus, WhatsApp support is always available."
    },
    {
      question: "Can I try before buying?",
      answer: "Yes! We offer a free demo where we'll show you exactly how ChickBill will work for your shop."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            We're Here to Help You Succeed
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get instant support, training, and guidance whenever you need it
          </p>
        </div>

        {/* Support Options */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {supportOptions.map((option, index) => (
            <div key={index} className="feature-card text-center">
              <div className="mb-6 flex justify-center">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                  option.primary ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
                }`}>
                  <option.icon className="w-8 h-8" />
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {option.title}
              </h3>
              
              <p className="text-muted-foreground mb-4">
                {option.description}
              </p>

              <p className="font-semibold text-foreground mb-4">
                {option.contact}
              </p>

              <Button 
                className={option.primary ? "btn-hero" : "btn-hero-secondary"}
                size="sm"
                onClick={() => {
                  if (option.title === 'WhatsApp Support') {
                    window.open('https://wa.me/919444420367?text=Hi, I need support with ChickBill', '_blank');
                  } else if (option.title === 'Phone Support') {
                    window.open('tel:+919444420367', '_blank');
                  } else if (option.title === 'Email Support') {
                    window.open('mailto:billmychickens@gmail.com?subject=ChickBill Support Request', '_blank');
                  }
                }}
              >
                {option.action}
              </Button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-secondary/30 rounded-2xl p-8">
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">
            Frequently Asked Questions
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-soft border border-border">
                <h4 className="font-semibold text-foreground mb-3 flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  {faq.question}
                </h4>
                <p className="text-muted-foreground leading-relaxed pl-7">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>



        {/* Final CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            Ready to Digitize Your Chicken Shop?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Join 50+ chicken shop owners who are already saving time and growing profits with ChickBill
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="btn-hero text-lg px-8 py-4"
              onClick={() => window.open('https://wa.me/919444420367?text=Hi, I want to start ChickBill for ₹6,000', '_blank')}
            >
              Start for ₹6,000
            </Button>
            <Button 
              variant="outline" 
              className="btn-hero-secondary text-lg px-8 py-4"
              onClick={() => window.open('https://wa.me/919444420367?text=Hi, I would like to schedule a free demo of ChickBill', '_blank')}
            >
              Schedule Free Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Support;