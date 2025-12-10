import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import LoadingScreen from "@/components/LoadingScreen";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MarqueeText from "@/components/MarqueeText";
import AnimatedSection from "@/components/AnimatedSection";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";

const projects = [
  { title: "Canberry", year: "2024", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" },
  { title: "SELL ANY BIZ", year: "2024", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80" },
  { title: "KJ SERUMS", year: "2024", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80" },
  { title: "MIRABELLA'S CAFE", year: "2024", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80" },
  { title: "SENSUAL MASSAGE", year: "2024", image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80" },
  { title: "Your Spa Global", year: "2024", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80" },
];

const services = [
  {
    title: "React",
    image: "react-1.png",
     
  },
  {
    title: "Node.js",
    image: "node-1.png",
     
  },
  {
    title: "PHP Websites & APIs",
    image: "php-1.png",
     
  },
  {
    title: "WordPress Development",
    image: "wordpress-1.png",
     
  },
  {
    title: "Shopify Store Development",
    image: "shopify-2.png",
     
  },
  {
    title: "HTML 5",
    image: "html-1.png",
     
  },
  {
    title: "CSS 3",
    image: "css-1.png",
     
  },
  {
    title: "Javascript",
    image: "js-1.png",
     
  },
  {
    title: "MongoDB",
    image: "mongodb-1.png",
     
  },
  {
    title: "Tailwind",
    image: "tailwind-1.png",
     
  },
];


const testimonials = [
  {
    quote: "Umer Jilani is a true expert in Frontend development. His attention to detail and commitment to delivering high-quality, responsive websites have greatly benefited our business. We highly recommend his services.",
    author: "John Smith",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
  },
  {
    quote: "Working with Umer Jilani has been an absolute pleasure. His professionalism and expertise in web design and development have exceeded our expectations. We're thrilled with the results and look forward to collaborating with him on future projects.",
    author: "Emily Johnson",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
  },
  {
    quote: "Umer Jilani is a talented FullStack Developer who understands the needs of his clients exceptionally well. His ability to translate our vision into a functional and visually stunning website has been remarkable.",
    author: "Gilbert Andrews",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
  },
  {
    quote: "We've had the pleasure of partnering with Umer Jilani for our website redesign project, and the results speak for themselves. His expertise in Frontend, coupled with his creativity and professionalism, have elevated our online presence significantly.",
    author: "Kat Thompson",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
  },
];

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.title = "Umer Jilani - FullStack Developer & Designer";
  }, []);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
     <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-12 relative overflow-hidden">
  {/* Background Text */}
  <motion.div
    className="text-center"
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.2 }}
  >
    <p className="text-sm md:text-base text-muted-foreground mb-6 tracking-widest">
      FullStack Developer & Designer
    </p>

    <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-display leading-none tracking-wide flex justify-center">
      {/* U M E R */}
      <motion.span className="inline-block" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
        U
      </motion.span>
      <motion.span className="inline-block" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}>
        M
      </motion.span>
      <motion.span className="inline-block" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
        E
      </motion.span>
      <motion.span className="inline-block" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }}>
        R
      </motion.span>

      {/* 🔥 Space after R (fixed) */}
      <span className="inline-block w-8" />

      {/* J I L */}
      <motion.span className="inline-block" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}>
        J
      </motion.span>
      <motion.span className="inline-block" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }}>
        I
      </motion.span>
      <motion.span className="inline-block" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}>
        L
      </motion.span>

      {/* A N I */}
      <motion.span className="inline-block" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.7 }}>
        A
      </motion.span>
      <motion.span className="inline-block" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.75 }}>
        N
      </motion.span>
      <motion.span className="inline-block" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.8 }}>
        I
      </motion.span>
    </h1>
  </motion.div>

  {/* Scroll Indicator */}
  <motion.div
    className="absolute bottom-12 left-1/2 -translate-x-1/2"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1.2 }}
  >
    <MarqueeText
      text="SCROLL DOWN → "
      className="text-sm tracking-widest text-muted-foreground"
      speed={10}
    />
  </motion.div>
</section>


      {/* About Section */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <AnimatedSection>
            <div className="relative">
              <img
                src="/abc.jpg"
                alt="Umer Jilani"
                className="w-full aspect-[3/4] object-cover"
              />
              <div className="absolute -bottom-8 -right-8 bg-card border border-border p-6">
                <span className="text-5xl font-display text-accent">4+</span>
                <p className="text-sm text-muted-foreground mt-2">Years of Experience</p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <h2 className="text-3xl md:text-4xl font-display mb-8">About</h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
             <p>
  I’m Umer Jilani, a FullStack Developer with 4+ years of experience building fast, modern, and visually refined digital products. I work with technologies such as React, Node.js, PHP, WordPress, and Shopify, delivering clean, responsive, and high-performance solutions. My focus is on creating seamless user experiences that look great and function even better.
</p>

<p>
  I transform designs into pixel-perfect interfaces, develop custom web applications, integrate smooth animations, and optimize websites for speed, accessibility, and SEO. From business websites and landing pages to dashboards, eCommerce platforms, WordPress sites, Shopify stores, and full-stack solutions — I build polished, scalable, and results-driven digital products.
</p>

            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Works Marquee */}
      <section className="py-12 border-y border-border overflow-hidden">
        <MarqueeText
          text="Featured Works   /"
          className="text-4xl md:text-6xl font-display"
        />
      </section>

      {/* Projects Grid */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <AnimatedSection key={project.title} delay={index * 0.1}>
                <Link to="/work" className="group block">
                  <div className="relative overflow-hidden aspect-[4/3] bg-secondary mb-4">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700"
                      whileHover={{ scale: 1.1 }}
                    />
                    <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <ArrowRight className="w-8 h-8 text-accent" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{project.year}</p>
                  <h3 className="text-xl font-display group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <div className="flex items-center justify-between mt-16">
            <div className="flex items-center gap-4">
              <span className="text-5xl font-display text-accent">25</span>
              <span className="text-muted-foreground">+ Completed Projects</span>
            </div>
            <Link
              to="/work"
              className="group flex items-center gap-2 text-accent hover:opacity-80 transition-opacity"
            >
              <span className="font-medium">All Works</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Video/Reel Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-secondary/30">
        <AnimatedSection>
          <div className="max-w-5xl mx-auto relative group cursor-pointer">
            <div className="aspect-video overflow-hidden bg-card">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"
                alt="Reel Cover"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-accent flex items-center justify-center bg-background/80 backdrop-blur-sm"
                whileHover={{ scale: 1.1 }}
              >
                <span className="text-accent font-display">Play Reel</span>
              </motion.div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Services Marquee */}
      <section className="py-12 border-y border-border overflow-hidden">
        <MarqueeText
          text="Services   /"
          className="text-4xl md:text-6xl font-display"
          reverse
        />
      </section>

      {/* Services Section */}
    <section className="py-24 px-6">
  <div className="max-w-7xl mx-auto">

    {/* ✅ Heading */}
    <div className="text-center mb-16">
      <h2 className="text-4xl font-display text-white mb-4">
        My Technical Skills
      </h2>

      <p className="text-lg text-gray-400">
        Technologies I've been working with recently
      </p>
    </div>

    {/* ✅ Skills Grid (No Background, No Box, Only Icons) */}
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-12">

      {services.map((skill, index) => (
        <AnimatedSection key={skill.title} delay={index * 0.1}>

          <div className="flex flex-col items-center justify-center">

            {/* ✅ Big Icon (No Background, Transparent) */}
            <img
              src={skill.image}
              alt={skill.title}
              className="w-20 h-20 object-contain transition-transform duration-300 hover:scale-110"
            />

            {/* ✅ Skill Name */}
            <p className="text-white text-lg font-medium mt-4">
              {skill.title}
            </p>

          </div>

        </AnimatedSection>
      ))}

    </div>

  </div>
</section>






      {/* Custom Session CTA */}
      <section className="py-12 border-y border-border overflow-hidden">
        <Link to="/contact" className="block hover:opacity-80 transition-opacity">
          <MarqueeText
            text="Custom Session   /"
            className="text-4xl md:text-6xl font-display"
          />
        </Link>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display mb-16 text-center">
              Testimonials
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.author} delay={index * 0.1}>
                <TestimonialCard {...testimonial} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-secondary/30">
        <div className="max-w-7xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display mb-4">Instagram</h2>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:opacity-80 transition-opacity"
            >
              @sam_soomr0
            </a>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-12">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                className="aspect-square overflow-hidden bg-card"
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={`https://images.unsplash.com/photo-${1460925895917 + i * 1000}-afdab827c52f?w=300&q=80`}
                  alt={`Instagram post ${i}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
