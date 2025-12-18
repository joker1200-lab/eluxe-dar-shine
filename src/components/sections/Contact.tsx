import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_LINK = "https://wa.me/255746705500";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    value: "+255 746 705 500",
    link: "tel:+255746705500",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@eluxecleaners.co.tz",
    link: "mailto:info@eluxecleaners.co.tz",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+255 746 705 500",
    link: WHATSAPP_LINK,
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Dar es Salaam, Tanzania",
    link: "https://maps.google.com/?q=Dar+es+Salaam,+Tanzania",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "Mon - Sat: 7AM - 7PM",
    link: null,
  },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Contact Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Ready to experience the Eluxe difference? Contact us today for a free quote.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              {info.link ? (
                <a
                  href={info.link}
                  target={info.link.startsWith("http") ? "_blank" : undefined}
                  rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="block p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all text-center"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                    <info.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{info.title}</h3>
                  <p className="text-muted-foreground text-sm">{info.value}</p>
                </a>
              ) : (
                <div className="p-6 rounded-2xl bg-card border border-border text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                    <info.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{info.title}</h3>
                  <p className="text-muted-foreground text-sm">{info.value}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto p-8 lg:p-12 rounded-2xl bg-gradient-to-r from-primary via-primary/90 to-secondary text-primary-foreground text-center relative overflow-hidden"
        >
          {/* Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,white_1px,transparent_1px)] bg-[size:30px_30px]" />
          </div>

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary-foreground/20 flex items-center justify-center"
            >
              <MessageCircle className="w-10 h-10" />
            </motion.div>
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Book?</h3>
            <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
              Get an instant quote and book your cleaning service through WhatsApp. Our team responds within minutes!
            </p>
            <Button asChild variant="hero" size="xl">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5 mr-2" />
                Chat Now on WhatsApp
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
