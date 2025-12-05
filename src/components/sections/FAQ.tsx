import { motion } from "framer-motion";
import { Plus, Minus, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const WHATSAPP_LINK = "https://wa.me/255746705500";

const faqs = [
  {
    question: "What areas in Dar es Salaam do you serve?",
    answer: "We serve all areas of Dar es Salaam including Masaki, Oyster Bay, Mikocheni, Kinondoni, Kariakoo, Tegeta, Mbezi, and surrounding regions. Contact us to confirm service availability in your specific location.",
  },
  {
    question: "How do I book a cleaning service?",
    answer: "Booking is easy! Simply click any 'Book Now' button on our website to reach us via WhatsApp, or call us directly at +255 746 705 500. We'll discuss your needs and schedule a convenient time for you.",
  },
  {
    question: "What cleaning products do you use?",
    answer: "We use eco-friendly, professional-grade cleaning products that are safe for children, pets, and the environment. We also offer the option to use hypoallergenic products upon request.",
  },
  {
    question: "How long does a typical cleaning session take?",
    answer: "The duration depends on the size of your space and the type of cleaning required. A standard home cleaning takes 2-4 hours, while deep cleaning may take 4-8 hours. We'll provide an accurate estimate during booking.",
  },
  {
    question: "Do I need to be home during the cleaning?",
    answer: "It's not required, but it's your choice. Many clients provide access arrangements and go about their day. Our cleaners are fully vetted and insured for your peace of mind.",
  },
  {
    question: "What if I'm not satisfied with the cleaning?",
    answer: "Your satisfaction is guaranteed. If you're not completely happy with any aspect of our service, contact us within 24 hours and we'll return to address any concerns at no extra cost.",
  },
  {
    question: "Do you provide cleaning supplies and equipment?",
    answer: "Yes, we bring all necessary cleaning supplies and equipment. However, if you prefer us to use specific products, we're happy to accommodate your preferences.",
  },
  {
    question: "Are your cleaners insured and background-checked?",
    answer: "Absolutely. All our cleaning professionals undergo thorough background checks and are fully insured. Your safety and security are our top priorities.",
  },
  {
    question: "Can I schedule recurring cleaning services?",
    answer: "Yes! We offer flexible scheduling options including weekly, bi-weekly, and monthly cleaning plans. Regular clients enjoy priority booking and discounted rates.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept mobile money (M-Pesa, Tigo Pesa, Airtel Money), bank transfers, and cash payments. Payment is due upon completion of the service.",
  },
];

const FAQItem = ({ faq, index }: { faq: typeof faqs[0]; index: number }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="border border-border rounded-xl overflow-hidden bg-card"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
      >
        <span className="font-semibold text-foreground pr-4">{faq.question}</span>
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
          isOpen ? "bg-primary text-primary-foreground" : "bg-muted"
        }`}>
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>
      
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-5 text-muted-foreground">
          {faq.answer}
        </div>
      </motion.div>
    </motion.div>
  );
};

export const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Header & CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <span className="inline-block px-4 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-6">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Find answers to common questions about our cleaning services. Can't find what you're looking for? Reach out to us directly.
            </p>

            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="font-bold text-foreground mb-2">Still have questions?</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Our team is ready to help you with any questions about our services.
              </p>
              <Button asChild variant="whatsapp" className="w-full">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Right - FAQ List */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem key={faq.question} faq={faq} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
