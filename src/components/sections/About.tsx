import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Clock, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import cleaningKit from "@/assets/cleaning-material-kit.jpg.asset.json";
import cleaningProducts from "@/assets/cleaning-material-products.jpg.asset.json";

const WHATSAPP_LINK = "https://wa.me/255746705500";

const stats = [
  { icon: Award, value: "500+", label: "Projects Completed" },
  { icon: Users, value: "200+", label: "Happy Clients" },
  { icon: Clock, value: "5+", label: "Years Experience" },
  { icon: Shield, value: "100%", label: "Satisfaction Rate" },
];

const features = [
  "Trained and vetted cleaning professionals",
  "Eco-friendly and safe cleaning products",
  "Flexible scheduling to fit your needs",
  "Competitive and transparent pricing",
  "Fully insured and licensed company",
  "Customer satisfaction guaranteed",
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 hero-pattern opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Images */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative z-10 rounded-2xl overflow-hidden"
              >
                <img
                  src={cleaningKit.url}
                  alt="Cleaning materials in a carry tray with bottles, brushes and a sponge"
                  className="w-full h-80 object-cover"
                />
              </motion.div>

              {/* Secondary Image */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.6 }}
                whileHover={{ scale: 1.02 }}
                className="absolute -bottom-12 -right-4 lg:-right-12 w-64 rounded-2xl overflow-hidden border-4 border-background z-20"
              >
                <img
                  src={cleaningProducts.url}
                  alt="Multipurpose cleaning bottles and a scrubbing brush on a shelf"
                  className="w-full h-48 object-cover object-bottom"
                />
              </motion.div>

              {/* Stats Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -top-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-lg"
              >
                <div className="text-4xl font-bold">5+</div>
                <div className="text-sm opacity-90">Years of Excellence</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              About Eluxe Cleaners
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-6">
              Dar es Salaam's <span className="text-gradient">Trusted</span> Cleaning Experts
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              At Eluxe Cleaners, we're more than just a cleaning company – we're your partners in maintaining a pristine and healthy environment. Based in Dar es Salaam, Tanzania, we've been transforming spaces with our professional cleaning services for over 5 years.
            </p>
            <p className="text-muted-foreground mb-8">
              Our team of trained professionals uses eco-friendly products and the latest cleaning techniques to deliver exceptional results every time. Whether it's your home, office, or a post-construction site, we treat every space with the utmost care and attention to detail.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>

            <Button asChild variant="default" size="lg">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                Contact Us Today
              </a>
            </Button>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative p-6 rounded-2xl bg-card border border-border text-center group hover:border-primary/30 transition-all"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                <stat.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
