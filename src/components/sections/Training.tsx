import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  GraduationCap, 
  BookOpen, 
  Users, 
  Award,
  CheckCircle,
  ArrowRight,
  Building2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import cleanerWithSupplies from "@/assets/cleaner-with-supplies.jpg.asset.json";
import cleaningTeam from "@/assets/cleaning-team-at-work.jpg.asset.json";

const WHATSAPP_LINK = "https://wa.me/255746705500";

const consultationServices = [
  "New cleaning business owners",
  "Hotel or property managers",
  "Homeowners wanting to improve cleaning standards",
  "Develop best cleaning routines",
  "Product choices and workflow plans"
];

const trainingServices = [
  "Individuals wanting advanced cleaning techniques",
  "Staff training for hotels and rentals",
  "Cleaning company team training",
  "Career starters in the cleaning industry",
  "Hands-on and virtual options available"
];

export const Training = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });
  const contentRef = useRef(null);
  const isContentInView = useInView(contentRef, { once: true, margin: "-100px" });

  return (
    <section id="training" className="py-20 bg-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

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
            <GraduationCap className="w-4 h-4 inline mr-2" />
            Consultation & Training
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
            Learn <span className="text-gradient">Professional Cleaning</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We don't just offer cleaning—we help others learn it professionally. Get expert guidance and hands-on training from industry experts.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div ref={contentRef} className="grid lg:grid-cols-2 gap-8">
          {/* Consultation Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isContentInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="group relative rounded-2xl overflow-hidden"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={cleanerWithSupplies.url}
                alt="Black man preparing cleaning supplies at an indoor work site"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-secondary-foreground" />
              </div>
            </div>
            <div className="bg-card border border-border rounded-b-2xl p-6 -mt-8 relative z-10">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span>Cleaning Consultation</span>
              </h3>
              <p className="text-muted-foreground mb-6">
                Personalized guidance to help you develop the best cleaning routines, product choices, and workflow plans.
              </p>
              <ul className="space-y-3 mb-6">
                {consultationServices.map((service, index) => (
                  <motion.li
                    key={service}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isContentInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 text-sm"
                  >
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span>{service}</span>
                  </motion.li>
                ))}
              </ul>
              <Button asChild variant="outline" className="w-full group/btn">
                <a href={`${WHATSAPP_LINK}?text=${encodeURIComponent("Hello! I'm interested in your Cleaning Consultation services.")}`} target="_blank" rel="noopener noreferrer">
                  Book Consultation
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Training Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isContentInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative rounded-2xl overflow-hidden"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={cleaningTeam.url}
                alt="Black cleaning team practicing floor and wall cleaning with professional equipment"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                <Award className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>
            <div className="bg-card border border-border rounded-b-2xl p-6 -mt-8 relative z-10">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span>Professional Cleaning Training</span>
              </h3>
              <p className="text-muted-foreground mb-6">
                Hands-on or virtual training for individuals and teams looking to master advanced cleaning techniques.
              </p>
              <ul className="space-y-3 mb-6">
                {trainingServices.map((service, index) => (
                  <motion.li
                    key={service}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isContentInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-3 text-sm"
                  >
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{service}</span>
                  </motion.li>
                ))}
              </ul>
              <Button asChild className="w-full group/btn">
                <a href={`${WHATSAPP_LINK}?text=${encodeURIComponent("Hello! I'm interested in your Professional Cleaning Training program.")}`} target="_blank" rel="noopener noreferrer">
                  Enroll Now
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { icon: Users, value: "200+", label: "Trained Professionals" },
            { icon: Building2, value: "50+", label: "Hotels Consulted" },
            { icon: Award, value: "100%", label: "Satisfaction Rate" },
            { icon: GraduationCap, value: "5+", label: "Years Experience" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-muted/50 rounded-xl"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
              <div className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
