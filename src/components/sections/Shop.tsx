import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Star, MessageCircle, Package, Leaf, Wrench, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_LINK = "https://wa.me/255746705500";

const categories = [
  { id: "All", label: "All Products", icon: Package },
  { id: "Professional", label: "Professional-Grade", icon: Star },
  { id: "Eco-Friendly", label: "Eco-Friendly", icon: Leaf },
  { id: "Specialized", label: "Specialized Tools", icon: Wrench },
  { id: "Bundles", label: "Business Bundles", icon: Briefcase },
];

const products = [
  // Professional-Grade
  {
    name: "Industrial Floor Scrubber",
    price: "TZS 850,000",
    category: "Professional",
    image: "https://images.unsplash.com/photo-1527515545081-5db817172677?w=400&q=80",
    rating: 4.9,
    reviews: 67,
    description: "Commercial-grade floor scrubbing machine for large spaces",
    badge: "Best Seller"
  },
  {
    name: "Professional Vacuum Cleaner",
    price: "TZS 450,000",
    category: "Professional",
    image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400&q=80",
    rating: 4.8,
    reviews: 89,
    description: "Heavy-duty vacuum with HEPA filtration system",
    badge: null
  },
  {
    name: "Steam Cleaning System",
    price: "TZS 680,000",
    category: "Professional",
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&q=80",
    rating: 4.9,
    reviews: 45,
    description: "Multi-surface steam cleaner for deep sanitization",
    badge: "New"
  },
  // Eco-Friendly
  {
    name: "Organic All-Purpose Cleaner",
    price: "TZS 18,000",
    category: "Eco-Friendly",
    image: "https://images.unsplash.com/photo-1624372644702-64378bdebe8d?w=400&q=80",
    rating: 4.7,
    reviews: 156,
    description: "Plant-based, biodegradable multi-surface cleaner (1L)",
    badge: "Eco"
  },
  {
    name: "Natural Disinfectant Spray",
    price: "TZS 22,000",
    category: "Eco-Friendly",
    image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0eb2?w=400&q=80",
    rating: 4.8,
    reviews: 98,
    description: "Essential oil-based disinfectant, safe for families",
    badge: null
  },
  {
    name: "Bamboo Cleaning Brush Set",
    price: "TZS 35,000",
    category: "Eco-Friendly",
    image: "https://images.unsplash.com/photo-1607013407627-6ee814329547?w=400&q=80",
    rating: 4.6,
    reviews: 72,
    description: "Sustainable bamboo brushes for all surfaces (5-piece)",
    badge: null
  },
  // Specialized Tools
  {
    name: "High-Reach Window Kit",
    price: "TZS 125,000",
    category: "Specialized",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&q=80",
    rating: 4.8,
    reviews: 34,
    description: "Telescopic pole system for high windows and glass",
    badge: null
  },
  {
    name: "Grout Restoration System",
    price: "TZS 85,000",
    category: "Specialized",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=80",
    rating: 4.7,
    reviews: 28,
    description: "Complete tile and grout deep cleaning kit",
    badge: null
  },
  {
    name: "Upholstery Cleaning Machine",
    price: "TZS 420,000",
    category: "Specialized",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    rating: 4.9,
    reviews: 41,
    description: "Professional fabric and upholstery extractor",
    badge: "Popular"
  },
  // Business Bundles
  {
    name: "Starter Business Kit",
    price: "TZS 1,200,000",
    category: "Bundles",
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&q=80",
    rating: 5.0,
    reviews: 23,
    description: "Everything you need to start a cleaning business",
    badge: "Bundle"
  },
  {
    name: "Hotel Housekeeping Set",
    price: "TZS 2,500,000",
    category: "Bundles",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80",
    rating: 4.9,
    reviews: 15,
    description: "Complete equipment package for hotel operations",
    badge: "Bundle"
  },
  {
    name: "Residential Pro Package",
    price: "TZS 950,000",
    category: "Bundles",
    image: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400&q=80",
    rating: 4.8,
    reviews: 31,
    description: "Professional-grade tools for residential cleaning",
    badge: "Value"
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
      case "New": return "bg-primary text-primary-foreground";
      case "Eco": return "bg-green-500 text-white";
      case "Bundle": return "bg-purple-500 text-white";
      case "Value": return "bg-orange-500 text-white";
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
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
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
