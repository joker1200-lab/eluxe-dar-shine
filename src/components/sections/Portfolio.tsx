import { motion } from "framer-motion";
import { Building, Home, Hotel, School, Hospital, Factory } from "lucide-react";
import receptionCleaning from "@/assets/reception-cleaning.jpg.asset.json";
import homeCleaning from "@/assets/luxury-home-cleaning.jpg.asset.json";
import officeCleaning from "@/assets/office-vacuum-cleaning.jpg.asset.json";
import officeTeam from "@/assets/office-team-cleaning.jpg.asset.json";
import commercialCleaning from "@/assets/commercial-floor-cleaning.jpg.asset.json";
import industrialCleaning from "@/assets/industrial-floor-cleaning.jpg.asset.json";

const projects = [
  {
    icon: Building,
    company: "Premium Banking Institution",
    type: "Corporate Office",
    description: "Complete office cleaning and maintenance contract",
    image: receptionCleaning.url,
    imageAlt: "Cleaning team vacuuming and wiping a reception area",
  },
  {
    icon: Hotel,
    company: "5-Star Hotels",
    type: "Hospitality",
    description: "Deep cleaning and sanitization services",
    image: homeCleaning.url,
    imageAlt: "Cleaning professionals caring for a luxury living room",
  },
  {
    icon: Home,
    company: "Luxury Residences",
    type: "Residential Complex",
    description: "Move-in/out and regular cleaning services",
    image: officeCleaning.url,
    imageAlt: "Cleaning professionals vacuuming and wiping an interior workspace",
  },
  {
    icon: School,
    company: "International Schools",
    type: "Educational Institution",
    description: "Campus-wide cleaning and sanitization",
    image: officeTeam.url,
    imageAlt: "Cleaning team wiping desks and cleaning an office floor",
  },
  {
    icon: Hospital,
    company: "Private Hospitals",
    type: "Healthcare Facility",
    description: "Medical-grade cleaning and disinfection",
    image: commercialCleaning.url,
    imageAlt: "Cleaning professional operating a commercial floor machine",
  },
  {
    icon: Factory,
    company: "Industrial Warehouses",
    type: "Industrial Facility",
    description: "Post-construction and maintenance cleaning",
    image: industrialCleaning.url,
    imageAlt: "Cleaning professionals using industrial floor equipment",
  },
];

export const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Our Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
            Trusted by <span className="text-gradient">Leading</span> Organizations
          </h2>
          <p className="text-lg text-muted-foreground">
            We're proud to have served some of Dar es Salaam's most prestigious companies and institutions.
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.company}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 10 }}
                  className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-primary/90 backdrop-blur-sm flex items-center justify-center"
                >
                  <project.icon className="w-6 h-6 text-primary-foreground" />
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6 relative z-10">
                <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-medium mb-3">
                  {project.type}
                </span>
                <h3 className="text-xl font-bold text-foreground mb-2">{project.company}</h3>
                <p className="text-muted-foreground text-sm">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 border border-border text-center"
        >
          <p className="text-lg text-muted-foreground mb-4">
            Trusted by <span className="font-bold text-foreground">200+</span> businesses and homeowners across Dar es Salaam
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-muted-foreground">
            <span className="font-semibold">Banks</span>
            <span>•</span>
            <span className="font-semibold">Hotels</span>
            <span>•</span>
            <span className="font-semibold">Schools</span>
            <span>•</span>
            <span className="font-semibold">Hospitals</span>
            <span>•</span>
            <span className="font-semibold">Residences</span>
            <span>•</span>
            <span className="font-semibold">Warehouses</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};