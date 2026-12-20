import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Star, MessageCircle, Package, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import bdsPhoto from "@/assets/karcher-bds-43-150-c.asset.json";
import puzziPhoto from "@/assets/karcher-puzzi-10-1.asset.json";
import ntPhoto from "@/assets/karcher-nt-27-1.asset.json";
import sgPhoto from "@/assets/karcher-sg-4-4.asset.json";

const WHATSAPP_LINK = "https://wa.me/255746705500";

const categories = [
  { id: "All", label: "All Products", icon: Package },
  { id: "Machines", label: "Kärcher Machines", icon: Star },
  { id: "Bundles", label: "Cleaning Packages", icon: Briefcase },
];

const products = [
  // Kärcher Machines
  {
    name: "Kärcher BDS 43/150 C",
    price: "TZS 5,200,000",
    category: "Machines",
    image: bdsPhoto.url,
    rating: 5.0,
    reviews: 45,
    description: "Kärcher BDS 43/150 C single-disc machine for professional floor cleaning",
    badge: "Premium"
  },
  {
    name: "Kärcher Puzzi 10/1",
    price: "TZS 5,000,000",
    category: "Machines",
    image: puzziPhoto.url,
    rating: 5.0,
    reviews: 38,
    description: "Kärcher Puzzi 10/1 spray extraction cleaner for carpets and upholstery",
    badge: "Best Seller"
  },
  {
    name: "Kärcher NT 27/1",
    price: "TZS 1,200,000",
    category: "Machines",
    image: ntPhoto.url,
    rating: 4.9,
    reviews: 72,
    description: "Kärcher NT 27/1 wet and dry vacuum cleaner",
    badge: "Popular"
  },
  {
    name: "Kärcher SG 4/4",
    price: "TZS 5,000,000",
    category: "Machines",
    image: sgPhoto.url,
    rating: 5.0,
    reviews: 29,
    description: "Kärcher SG 4/4 professional steam cleaner for deep sanitization",
    badge: "Premium"
  },
  // Cleaning Packages
  {
    name: "Luxury Cleaning Care Full Package",
    price: "TZS 1,000,000",
    category: "Bundles",
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&q=80",
    rating: 5.0,
    reviews: 56,
    description: "Complete UK products cleaning solution with detergents, tools & hygiene products",
    badge: "Bundle",
    details: [
      "🧴 Detergents: Toilet cleaner, Multi-purpose detergent, Floor cleaner, Bathroom cleaner, Kitchen degreaser, Glass cleaner, Dishwashing liquid, Hand wash soap",
      "🧼 Fresheners: Air freshener spray, Air freshener gel, Toilet deodorizer, Scented room freshener",
      "🧻 Disposables: Toilet paper, Paper towels, Cleaning wipes, Waste bin liners",
      "🧹 Tools: Scrubbing brush, Toilet brush, Mop + bucket, Floor wiper, Microfiber cloths, Sponge set, Dustpan + brush, Window squeegee, Cleaning gloves, Luxe buckets",
      "🛋 Sitting Room: Surface cleaner, Fabric freshener, Dust remover spray, Electronics-safe cloth"
    ]
  },
];

export const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const handleOrder = (product: typeof products[0]) => {
    const message = `Hello! I'd like to order:\n\n${product.name}\nPrice: ${product.price}\n\nPlease confirm availability.`;
    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const getBadgeColor = (badge: string | null) => {
    switch (badge) {
      case "Best Seller": return "bg-secondary text-secondary-foreground";
      case "Premium": return "bg-primary text-primary-foreground";
      case "Bundle": return "bg-purple-500 text-white";
      case "Popular": return "bg-blue-500 text-white";
      default: return "";
    }
  };

  return (
    <section id="shop" className="py-20 bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            <ShoppingCart className="w-4 h-4 inline mr-2" />
            Equipment & Supplies
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
            Professional <span className="text-gradient">Cleaning Supplies</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            High-quality cleaning tools and equipment tested and approved by professionals. Perfect for homes, businesses, and new cleaning ventures.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <category.icon className="w-4 h-4" />
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-110 ${product.category === "Machines" ? "object-contain bg-white p-2" : "object-cover"}`}
                  />
                  {product.badge && (
                    <div className="absolute top-3 left-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(product.badge)}`}>
                        {product.badge}
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-1 bg-background/90 backdrop-blur-sm rounded-full text-xs font-medium">
                      {product.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-secondary text-secondary" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
                  </div>

                  {/* Name */}
                  <h3 className="font-bold text-foreground mb-1 line-clamp-1">{product.name}</h3>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{product.description}</p>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">{product.price}</span>
                    <Button
                      onClick={() => handleOrder(product)}
                      variant="secondary"
                      size="sm"
                      className="gap-1"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Order
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Shop CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button asChild variant="default" size="xl">
            <a href={`${WHATSAPP_LINK}?text=${encodeURIComponent("Hello! I'd like to see your complete product catalog.")}`} target="_blank" rel="noopener noreferrer">
              <ShoppingCart className="w-5 h-5 mr-2" />
              View Full Catalog
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
