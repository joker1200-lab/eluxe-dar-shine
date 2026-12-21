import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import receptionCleaning from "@/assets/reception-cleaning.jpg.asset.json";
import homeCleaning from "@/assets/luxury-home-cleaning.jpg.asset.json";
import officeTeam from "@/assets/office-team-cleaning.jpg.asset.json";

const WHATSAPP_LINK = "https://wa.me/255746705500";

const heroSlides = [
  {
    image: homeCleaning.url,
    title: "Luxury Cleaning Services",
    subtitle: "White-glove care for the most discerning clients",
  },
  {
    image: receptionCleaning.url,
    title: "Premium Estate Cleaning",
    subtitle: "Elite mansion & real estate cleaning excellence",
  },
  {
    image: officeTeam.url,
    title: "High-End Property Care",
    subtitle: "Exclusive cleaning for luxury homes",
  },
];

const features = [
  "100% Satisfaction Guaranteed",
  "Eco-Friendly Products",
  "Trained Professionals",
  "Flexible Scheduling",
];

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello Eluxe Cleaners! I'm ${formData.name}.\n\nService: ${formData.service}\nMessage: ${formData.message}\n\nPhone: ${formData.phone}`;
    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      {/* Background Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div
            data-testid="hero-background"
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroSlides[currentSlide].image})` }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/2 w-full h-full border border-primary-foreground/10 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full border border-secondary/20 rounded-full"
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-primary-foreground bg-primary/95 rounded-2xl p-6 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6"
            >
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium">Dar es Salaam's Premier Luxury Cleaners</span>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div key={currentSlide}>
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-bold font-display leading-tight mb-4"
                >
                  {heroSlides[currentSlide].title}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-xl md:text-2xl text-primary-foreground/80 mb-8"
                >
                  {heroSlides[currentSlide].subtitle}
                </motion.p>
              </motion.div>
            </AnimatePresence>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 gap-3 mb-8"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Button asChild variant="hero" size="xl">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  Book Now on WhatsApp
                </a>
              </Button>
              <Button asChild variant="hero-outline" size="xl">
                <a href="#services">Explore Services</a>
              </Button>
            </motion.div>

            {/* Slider Controls */}
            <div className="flex items-center gap-4 mt-10">
              <button
                aria-label="Previous slide"
                onClick={prevSlide}
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    aria-label={`Go to slide ${index + 1}`}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide ? "w-8 bg-secondary" : "w-2 bg-primary-foreground/30"
                    }`}
                  />
                ))}
              </div>
              <button
                aria-label="Next slide"
                onClick={nextSlide}
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          {/* Quote Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="bg-background/95 backdrop-blur-xl rounded-2xl p-8 shadow-2xl">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">Get Free Quote</h3>
                <p className="text-muted-foreground">Fill out the form below and we'll get back to you</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="h-12"
                />
                <Input
                  placeholder="Phone Number"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="h-12"
                />
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  required
                  className="w-full h-12 px-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select Service</option>
                  <option value="White-Glove Home Cleaning">White-Glove Home Cleaning</option>
                  <option value="Premium Deep Cleaning">Premium Deep Cleaning</option>
                  <option value="Luxury Move-In/Move-Out">Luxury Move-In/Move-Out</option>
                  <option value="Estate & Large Property">Estate & Large Property</option>
                  <option value="Post-Construction Cleaning">Post-Construction Cleaning</option>
                  <option value="Elite Airbnb & Rental">Elite Airbnb & Rental Cleaning</option>
                  <option value="Custom Maintenance Plan">Custom Maintenance Plan</option>
                  <option value="Specialty Surface Care">Specialty Surface Care</option>
                  <option value="Concierge Add-Ons">Concierge Add-Ons</option>
                </select>
                <Textarea
                  placeholder="Additional Details"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={3}
                />
                <Button type="submit" variant="whatsapp" className="w-full" size="lg">
                  Send to WhatsApp
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};