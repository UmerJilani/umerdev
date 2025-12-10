import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import LoadingScreen from "@/components/LoadingScreen";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MarqueeText from "@/components/MarqueeText";
import AnimatedSection from "@/components/AnimatedSection";

const Contact = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    phone: "",
    message: "",
  });
  const { toast } = useToast();

  useEffect(() => {
    document.title = "Contact - Shahbaz Ali";
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for your message. I'll get back to you soon.",
    });
    setFormData({ name: "", email: "", subject: "", phone: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-12 border-b border-border overflow-hidden">
        <MarqueeText
          text="Get in Touch   /"
          className="text-6xl md:text-8xl lg:text-9xl font-display"
        />
      </section>

      {/* Contact Form Section */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display mb-12">Send Message</h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-border py-4 focus:border-accent focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-border py-4 focus:border-accent focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-border py-4 focus:border-accent focus:outline-none transition-colors"
                    placeholder="Project Inquiry"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-border py-4 focus:border-accent focus:outline-none transition-colors"
                    placeholder="+1 234 567 890"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Your Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full bg-transparent border-b border-border py-4 focus:border-accent focus:outline-none transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                className="px-12 py-4 bg-accent text-accent-foreground font-medium hover:opacity-90 transition-opacity"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Submit Form
              </motion.button>
            </form>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-secondary/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <AnimatedSection>
            <h3 className="text-sm text-muted-foreground mb-4">Email</h3>
            <a
              href="mailto:hello@shahbazdev.com"
              className="text-xl hover:text-accent transition-colors"
            >
              hello@shahbazdev.com
            </a>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h3 className="text-sm text-muted-foreground mb-4">Phone</h3>
            <div className="space-y-2">
              <a
                href="tel:+923368053200"
                className="block text-xl hover:text-accent transition-colors"
              >
                +923368053200
              </a>
              <a
                href="tel:+923093474432"
                className="block text-xl hover:text-accent transition-colors"
              >
                +923093474432
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <h3 className="text-sm text-muted-foreground mb-4">Location</h3>
            <p className="text-xl">Karachi, Sindh Pakistan</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Social Links */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display mb-12">
              Let's Connect
            </h2>
            <div className="flex flex-wrap justify-center gap-8">
              {["Instagram", "LinkedIn", "Twitter", "GitHub"].map((social, index) => (
                <motion.a
                  key={social}
                  href="#"
                  className="text-xl hover:text-accent transition-colors"
                  whileHover={{ y: -5 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  {social}
                </motion.a>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
