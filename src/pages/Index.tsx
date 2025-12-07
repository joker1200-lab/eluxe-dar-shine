import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Training } from "@/components/sections/Training";
import { PoolCleaning } from "@/components/sections/PoolCleaning";
import { About } from "@/components/sections/About";
import { Portfolio } from "@/components/sections/Portfolio";
import { Testimonials } from "@/components/sections/Testimonials";
import { Blog } from "@/components/sections/Blog";
import { Shop } from "@/components/sections/Shop";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppChat } from "@/components/WhatsAppChat";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Training />
        <PoolCleaning />
        <About />
        <Portfolio />
        <Testimonials />
        <Blog />
        <Shop />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppChat />
    </div>
  );
};

export default Index;
