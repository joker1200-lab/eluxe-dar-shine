import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Waves, 
  Droplets, 
  Settings, 
  Sparkles,
  Filter,
  ThermometerSun,
  Calendar,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_LINK = "https://wa.me/255746705500";

const poolServices = [
  {
    icon: Waves,
    title: "Regular Pool Cleaning",
    description: "Skimming, brushing, vacuuming, and debris removal to keep your water spotless and inviting."
  },
  {
    icon: Droplets,
    title: "Water Balancing & Chemical Treatment",
    description: "Proper pH, chlorine, and mineral balancing for safe and healthy swimming conditions."
  },
  {
    icon: Filter,
    title: "Filter & Pump Maintenance",
    description: "Inspection, cleaning, and maintenance of filters, pumps, and circulation systems."
  },
  {
    icon: Sparkles,
    title: "Deep Pool Cleaning",
    description: "Thorough cleaning for neglected or seasonal pools that need extra attention."
  },
  {
    icon: Settings,
    title: "Tile & Surface Cleaning",
    description: "Gentle yet effective methods to remove buildup from tiles and surfaces."
  },
  {
    icon: ThermometerSun,
    title: "Pool Equipment Checks",
    description: "Ensuring heaters, lights, pumps, and other equipment are working correctly."
  },
  {
    icon: Calendar,
    title: "Seasonal Opening & Closing",
    description: "Preparing your pool for summer use or winter protection with full seasonal care."
  },
];

export const PoolCleaning = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="pool-cleaning" className="py-20 bg-gradient-to-b from-primary/5 to-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl -translate-x-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            <Waves className="w-4 h-4 inline mr-2" />
            Pool Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
            Pool Cleaning & <span className="text-gradient">Maintenance</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Keep your pool crystal-clear, safe, and ready to enjoy all year long. We provide reliable pool care for luxury homes, residences, apartments, and hotels.
          </p>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden mb-16 h-64 md:h-80"
        >
          <img
            src="https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=1200&q=80"
            alt="Black African professionals cleaning a pool"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent flex items-center">
            <div className="p-8 md:p-12 max-w-xl">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Crystal Clear Pools, Year Round
              </h3>
              <p className="text-white/90 mb-6">
                Professional pool maintenance for homes and commercial properties across Dar es Salaam.
              </p>
              <Button asChild variant="secondary" size="lg">
                <a href={`${WHATSAPP_LINK}?text=${encodeURIComponent("Hello! I'm interested in your Pool Cleaning services.")}`} target="_blank" rel="noopener noreferrer">
                  Get Pool Quote
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {poolServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group p-6 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors"
              >
                <service.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </motion.div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {service.description}
              </p>
            </motion.div>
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
          <p className="text-muted-foreground mb-6">
            Ready to enjoy a sparkling clean pool? Contact us for a free assessment.
          </p>
          <Button asChild size="xl">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              Schedule Pool Service
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
