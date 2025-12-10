import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MarqueeText from "@/components/MarqueeText";
import AnimatedSection from "@/components/AnimatedSection";

const skills = [
  "React",
  "Custom Theme Development",
  "Node JS",
  "PHP",
  "WordPress",
  "Shopify Custom Theme Development",
  "HTML 5",
  "CSS 3",
  "Javascript",
  "Mongo DB",
  "Tailwind",
];

const experience = [
  {
    period: "2024 - Present",
    title: "FullStack Developer",
    company: "Globix Core",
    description: "Building custom WordPress solutions for clients worldwide.",
  },
  {
    period: "2019 - 2021",
    title: "Frontend Developer",
    company: "Softiland",
    description: "Developed and maintained Web Applications for various clients.",
  },
  {
    period: "2017 - 2019",
    title: "Junior Web Developer",
    company: "Digixify Studio",
    description: "Started career in web development with focus on Custom Websites.",
  },
];

const About = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.title = "About - Shahbaz Ali";
  }, []);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-12 border-b border-border overflow-hidden">
        <MarqueeText
          text="About Us   /"
          className="text-6xl md:text-8xl lg:text-9xl font-display"
        />
      </section>

      {/* About Content */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          <AnimatedSection>
            <div className="relative">
              <img
                src="/abc.jpg"
                alt="Shahbaz Ali"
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
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
               <p>
  I’m Umer Jilani, a FullStack Developer with 4+ years of experience building fast, modern, and visually refined digital products. I work with technologies such as React, Node.js, PHP, WordPress, and Shopify, delivering clean, responsive, and high-performance solutions. My focus is on creating seamless user experiences that look great and function even better.
</p>

<p>
  I transform designs into pixel-perfect interfaces, develop custom web applications, integrate smooth animations, and optimize websites for speed, accessibility, and SEO. From business websites and landing pages to dashboards, eCommerce platforms, WordPress sites, Shopify stores, and full-stack solutions — I build polished, scalable, and results-driven digital products.
</p>
            </div>
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-accent text-accent-foreground font-medium hover:opacity-90 transition-opacity"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Resume</span>
              <span>Download</span>
            </motion.a>
          </AnimatedSection>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display mb-16">Education</h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div className="border-l border-accent pl-8">
              <p className="text-accent font-display text-xl mb-2">2017 - 2021 Dec</p>
              <h3 className="text-2xl font-display mb-2">Bachelor in Software Engineering</h3>
              <p className="text-muted-foreground">Virtual University</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display mb-16">Experience</h2>
          </AnimatedSection>
          <div className="space-y-12">
            {experience.map((exp, index) => (
              <AnimatedSection key={exp.title} delay={index * 0.1}>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 border-b border-border pb-12">
                  <p className="text-accent font-display">{exp.period}</p>
                  <div className="md:col-span-3">
                    <h3 className="text-2xl font-display mb-2">{exp.title}</h3>
                    <p className="text-accent mb-4">{exp.company}</p>
                    <p className="text-muted-foreground">{exp.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display mb-16">Skills</h2>
          </AnimatedSection>
          <div className="flex flex-wrap gap-4">
            {skills.map((skill, index) => (
              <AnimatedSection key={skill} delay={index * 0.05}>
                <motion.div
                  className="px-6 py-3 border border-border hover:border-accent hover:bg-accent hover:text-accent-foreground transition-all cursor-default"
                  whileHover={{ scale: 1.05 }}
                >
                  {skill}
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
