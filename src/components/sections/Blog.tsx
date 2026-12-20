import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_LINK = "https://wa.me/255746705500";

const blogPosts = [
  {
    title: "10 Tips for Keeping Your Home Clean Between Professional Visits",
    excerpt: "Maintain that fresh, clean feeling longer with these simple daily habits and quick cleaning routines.",
    image: "https://images.pexels.com/photos/6197046/pexels-photo-6197046.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt: "Black woman wiping a table with a cleaning cloth and protective gloves",
    date: "Dec 1, 2024",
    readTime: "5 min read",
    category: "Home Tips",
  },
  {
    title: "Why Post-Construction Cleaning Matters for Your Health",
    excerpt: "Construction dust contains harmful particles. Learn why professional cleaning after renovation is essential.",
    image: "https://images.pexels.com/photos/6196695/pexels-photo-6196695.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt: "Black cleaning professional scrubbing an interior wall with a brush and bucket",
    date: "Nov 28, 2024",
    readTime: "4 min read",
    category: "Health & Safety",
  },
  {
    title: "The Benefits of Green Cleaning Products",
    excerpt: "Discover why eco-friendly cleaning products are better for your family, pets, and the environment.",
    image: "https://images.pexels.com/photos/7641010/pexels-photo-7641010.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt: "Black woman applying cleaning spray to a window",
    date: "Nov 25, 2024",
    readTime: "6 min read",
    category: "Sustainability",
  },
  {
    title: "How Often Should You Deep Clean Your Office?",
    excerpt: "A clean workspace boosts productivity and reduces sick days. Here's the ideal cleaning schedule.",
    image: "https://images.pexels.com/photos/6200808/pexels-photo-6200808.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt: "Black professional cleaner in overalls wiping a large glass window",
    date: "Nov 20, 2024",
    readTime: "4 min read",
    category: "Office Cleaning",
  },
  {
    title: "Preparing Your Home for Professional Cleaning Services",
    excerpt: "Make the most of your cleaning appointment with these simple preparation tips.",
    image: "https://images.pexels.com/photos/6196582/pexels-photo-6196582.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt: "Black woman mopping the floor of a bright living room",
    date: "Nov 15, 2024",
    readTime: "3 min read",
    category: "Home Tips",
  },
  {
    title: "The Importance of Regular Carpet Cleaning",
    excerpt: "Carpets harbor allergens and bacteria. Learn how regular professional cleaning protects your health.",
    image: "https://images.pexels.com/photos/7641548/pexels-photo-7641548.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt: "Black man vacuuming a white bedroom rug",
    date: "Nov 10, 2024",
    readTime: "5 min read",
    category: "Deep Cleaning",
  },
];

export const Blog = () => {
  return (
    <section id="blog" className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
            Our Blog
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
            Cleaning <span className="text-gradient">Tips & Insights</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Stay informed with our latest articles on cleaning best practices, health tips, and industry insights.
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary/90 backdrop-blur-sm text-primary-foreground rounded-full text-xs font-medium">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>

                {/* Link */}
                <Button variant="link" className="p-0 h-auto font-semibold group/btn">
                  Read More
                  <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 lg:p-12 rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-center relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,white_1px,transparent_1px)] bg-[size:20px_20px]" />
          </div>
          
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Need Cleaning Advice?</h3>
            <p className="text-primary-foreground/80 mb-6 max-w-xl mx-auto">
              Have questions about cleaning your space? Get personalized advice from our experts through WhatsApp.
            </p>
            <Button asChild variant="hero" size="xl">
              <a href={`${WHATSAPP_LINK}?text=${encodeURIComponent("Hello! I have a question about cleaning services.")}`} target="_blank" rel="noopener noreferrer">
                Chat With Our Experts
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};