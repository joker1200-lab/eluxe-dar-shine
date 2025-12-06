import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Amina Mwangi",
    role: "Homeowner, Masaki",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=80",
    content: "Eluxe Cleaners transformed my home! Their attention to detail is incredible. I've never seen my house this spotless. Highly recommend their services to everyone.",
    rating: 5,
  },
  {
    name: "Joseph Kimaro",
    role: "Office Manager, CBD",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    content: "We've been using Eluxe for our office cleaning for over a year now. Professional, punctual, and thorough. Our workspace has never looked better.",
    rating: 5,
  },
  {
    name: "Grace Njau",
    role: "Restaurant Owner, Oyster Bay",
    image: "https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?w=200&q=80",
    content: "Their deep cleaning service saved us during health inspections. The team went above and beyond. They understand the importance of hygiene in the food industry.",
    rating: 5,
  },
  {
    name: "David Ochieng",
    role: "Property Developer",
    image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=200&q=80",
    content: "Post-construction cleaning is their specialty! Every project they've handled has been delivered spotless. A reliable partner for any developer.",
    rating: 5,
  },
  {
    name: "Fatima Hassan",
    role: "Hotel Manager, Kariakoo",
    image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=200&q=80",
    content: "The team at Eluxe Cleaners is exceptional. They handle our hotel with care and professionalism. Our guests always comment on how clean everything is.",
    rating: 5,
  },
  {
    name: "Michael Banda",
    role: "Clinic Director, Mikocheni",
    image: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=200&q=80",
    content: "Hygiene is critical in healthcare. Eluxe Cleaners understands this perfectly. Their sanitization protocols are top-notch. Truly professional service.",
    rating: 5,
  },
  {
    name: "Sarah Lwanga",
    role: "Homeowner, Kinondoni",
    image: "https://images.unsplash.com/photo-1611432579699-484f7990b127?w=200&q=80",
    content: "Moving into a new house was stressful, but Eluxe made the cleaning part effortless. They cleaned every corner before we moved in. Amazing team!",
    rating: 5,
  },
  {
    name: "Emmanuel Mushi",
    role: "School Administrator, Tegeta",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    content: "They've been cleaning our school campus for 2 years. The students and staff appreciate the clean environment. Professional and affordable services.",
    rating: 5,
  },
];

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (typeof window !== 'undefined') {
        if (window.innerWidth >= 1024) setVisibleCount(3);
        else if (window.innerWidth >= 768) setVisibleCount(2);
        else setVisibleCount(1);
      }
    };
    
    updateVisibleCount();
    window.addEventListener('resize', updateVisibleCount);
    return () => window.removeEventListener('resize', updateVisibleCount);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - visibleCount);

  const next = () => setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  const prev = () => setCurrentIndex((prev) => Math.max(prev - 1, 0));

  return (
    <section id="testimonials" className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
            What Our <span className="text-gradient">Clients</span> Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our satisfied customers have to say about Eluxe Cleaners.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <div ref={containerRef} className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: `-${currentIndex * (100 / visibleCount + 2)}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <div className="bg-card rounded-2xl p-6 h-full border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 relative">
                    {/* Quote Icon */}
                    <Quote className="absolute top-4 right-4 w-10 h-10 text-primary/10" />

                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-foreground mb-6 leading-relaxed">{testimonial.content}</p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                      />
                      <div>
                        <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              disabled={currentIndex === 0}
              className="p-3 rounded-full bg-card border border-border hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === currentIndex ? "w-8 bg-primary" : "w-2 bg-primary/30"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              disabled={currentIndex === maxIndex}
              className="p-3 rounded-full bg-card border border-border hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
