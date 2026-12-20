import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Crown, 
  Home,
  Building2,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import surfaceCleaning from "@/assets/surface-cleaning.jpg.asset.json";
import floorMopping from "@/assets/floor-mopping.jpg.asset.json";
import glassCleaning from "@/assets/glass-cleaning.jpg.asset.json";
import cleanerWithSupplies from "@/assets/cleaner-with-supplies.jpg.asset.json";

const WHATSAPP_LINK = "https://wa.me/255746705500";

const services = [
  {
    icon: Crown,
    title: "Luxury Home Cleaning",
    description: "Premium cleaning designed for high-end homes, mansions, villas, and Airbnbs focusing on care, detail, and protection of delicate materials and surfaces.",
    image: surfaceCleaning.url,
    imageAlt: "Black woman wiping a living-room table with protective gloves",
    features: ["Mansion & Villa Care", "Delicate Material Protection", "White-Glove Service", "Airbnb Ready"]
  },
  {
    icon: Home,
    title: "Residential & Apartment Cleaning",
    description: "Reliable, thorough cleaning for everyday living spaces—perfect for busy households and individuals who value a clean home.",
    image: floorMopping.url,
    imageAlt: "Black woman mopping the floor of a modern home",
    features: ["Regular Maintenance", "Flexible Scheduling", "Family-Friendly Products", "Apartment Specialists"]
  },
  {
    icon: Building2,
    title: "Hotel & Hospitality Cleaning",
    description: "Professional cleaning support for boutique hotels, Airbnb hosts, and hospitality businesses who want to maintain an exceptional guest experience.",
    image: cleanerWithSupplies.url,
    imageAlt: "Black man preparing a spray bottle and sponge for bedroom cleaning",
    features: ["Hotel Standards", "Guest-Ready Turnovers", "Linen Management", "24/7 Availability"]
  },
  {
    icon: Sparkles,
    title: "Special Cleaning Services",
    description: "Deep cleaning, move-in/move-out cleaning, post-renovation cleaning, eco-friendly cleaning, and high-touch surface sanitation for specific needs.",
    image: glassCleaning.url,
    imageAlt: "Black woman in cleaning overalls wiping a glass door",
    features: ["Deep Cleaning", "Move-In/Move-Out", "Post-Renovation", "Eco-Friendly Options"]
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <motion.img
          src={service.image}
          alt={service.imageAlt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        
        {/* Icon Badge */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 10 }}
          className="absolute top-4 right-4 w-14 h-14 rounded-xl bg-primary flex items-center justify-center shadow-lg"
        >
          <service.icon className="w-7 h-7 text-primary-foreground" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {service.title}
        </h3>
        <p className="text-muted-foreground mb-4 text-sm">{service.description}</p>
        
        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          {service.features.map((feature) => (
            <span key={feature} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
              {feature}
            </span>
          ))}
        </div>
        
        <Button asChild variant="link" className="p-0 h-auto font-semibold group/btn">
          <a href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Hello! I'm interested in your ${service.title} service.`)}`} target="_blank" rel="noopener noreferrer">
            Book Now
            <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
          </a>
        </Button>
      </div>

      {/* Hover Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
};

export const Services = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="services" className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
            Our Cleaning Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
            Professional <span className="text-gradient">Cleaning Excellence</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From luxury homes to hotels, we deliver exceptional cleaning services tailored to your specific needs with attention to every detail.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <Button asChild variant="secondary" size="xl">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              Get Free Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
