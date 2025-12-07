import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Crown, 
  Sparkles, 
  Home,
  Building2,
  Construction, 
  Hotel,
  Calendar,
  Diamond,
  Briefcase,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_LINK = "https://wa.me/255746705500";

const services = [
  {
    icon: Crown,
    title: "White-Glove Home Cleaning",
    description: "Experience meticulous, detail-driven cleaning designed for the most discerning homeowners. Our white-glove service ensures every surface, fixture, and furnishing is cared for with precision and respect.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80",
  },
  {
    icon: Sparkles,
    title: "Premium Deep Cleaning",
    description: "A comprehensive top-to-bottom refresh for homes that deserve the highest level of attention. From hand-polished finishes to disinfected high-touch areas, we elevate your space to a pristine standard.",
    image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&q=80",
  },
  {
    icon: Home,
    title: "Luxury Move-In/Move-Out Cleaning",
    description: "Transition into your new home with complete peace of mind. We provide luxury-grade cleaning that prepares your space to perfection—ideal for high-end properties, real estate showcases, and relocations.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  },
  {
    icon: Building2,
    title: "Estate & Large Property Cleaning",
    description: "Specialized care for estates, multi-level homes, and architecturally complex residences. Our trained team handles expansive spaces with efficiency, discretion, and refined technique.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
  },
  {
    icon: Construction,
    title: "Post-Construction & Renovation Cleaning",
    description: "We remove dust, residue, and debris with meticulous accuracy, restoring your newly designed space to a showroom-ready finish.",
    image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600&q=80",
  },
  {
    icon: Hotel,
    title: "Elite Short-Term Rental & Airbnb Cleaning",
    description: "For luxury Airbnb, villas, and boutique stays—flawless turnover cleaning with hotel-style presentation, premium linens, and staging support.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
  },
  {
    icon: Calendar,
    title: "Custom Luxury Maintenance Plans",
    description: "Weekly, bi-weekly, or monthly cleaning tailored to your lifestyle. Our maintenance plans keep your home in immaculate condition year-round.",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80",
  },
  {
    icon: Diamond,
    title: "Specialty Surface Care",
    description: "Expert care for marble, stone, stainless steel, hardwood, high-end appliances, and delicate materials using luxury-safe products and refined techniques.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
  },
  {
    icon: Briefcase,
    title: "Organizational & Concierge Add-Ons",
    description: "Wardrobe & closet organization, bedding refresh & linen changes, interior fridge, freezer & pantry detailing, laundry care & garment steaming, light staging for events or guests.",
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80",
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
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={service.image}
          alt={service.title}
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
        <p className="text-muted-foreground mb-4 text-sm line-clamp-3">{service.description}</p>
        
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
            Luxury Cleaning Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
            White-Glove <span className="text-gradient">Cleaning Excellence</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Premium cleaning services designed for discerning clients. From luxury estates to boutique properties, we deliver immaculate results with refined techniques.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
              Get Luxury Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};