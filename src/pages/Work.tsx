import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import LoadingScreen from "@/components/LoadingScreen";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";

const projects = [
  { title: "Hydrovac Excavation Ontario", category: "WordPress", year: "2024", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80" },
  { title: "Your Spa Global", category: "E-commerce", year: "2024", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80" },
  { title: "Spotless Global Cleaning", category: "WordPress", year: "2024", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80" },
  { title: "CEGENCE", category: "Corporate", year: "2024", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" },
  { title: "Visionied", category: "WordPress", year: "2024", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" },
  { title: "Fine & Estates", category: "Real Estate", year: "2024", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80" },
  { title: "SENSUAL MASSAGE", category: "Wellness", year: "2024", image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80" },
  { title: "Kathryn Jones Serums", category: "E-commerce", year: "2024", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80" },
  { title: "Revive BHM", category: "Health", year: "2024", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80" },
  { title: "Pamper Massage", category: "Wellness", year: "2024", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80" },
  { title: "BIN BUDDY'S", category: "Service", year: "2024", image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=80" },
  { title: "PureSupply", category: "E-commerce", year: "2024", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80" },
  { title: "Nu Me Salon", category: "Beauty", year: "2024", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80" },
  { title: "Chaiiwala", category: "Restaurant", year: "2024", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80" },
  { title: "Bright Spot Cleaning", category: "Service", year: "2024", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80" },
  { title: "Canberry", category: "WordPress", year: "2024", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80" },
];

const Work = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(projects.map((p) => p.category))];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter((p) => p.category === filter);

  useEffect(() => {
    document.title = "Work - Shahbaz Ali";
  }, []);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display mb-8">
              Works
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              A selection of projects I've worked on over the years, showcasing my expertise in WordPress development and design.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Filter */}
      <section className="px-6 md:px-12 pb-12">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="flex flex-wrap gap-4">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-6 py-2 border transition-all ${
                    filter === category
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border hover:border-accent"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            {filteredProjects.map((project, index) => (
              <AnimatedSection key={project.title} delay={index * 0.05}>
                <motion.div
                  className="group cursor-pointer"
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-secondary mb-4">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <motion.div
                        className="w-16 h-16 rounded-full border border-accent flex items-center justify-center"
                        whileHover={{ scale: 1.1 }}
                      >
                        <ArrowUpRight className="w-6 h-6 text-accent" />
                      </motion.div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-display group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{project.category}</p>
                    </div>
                    <span className="text-accent">{project.year}</span>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <AnimatedSection>
              <span className="text-6xl md:text-7xl font-display text-accent">25+</span>
              <p className="text-muted-foreground mt-4">Completed Projects</p>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <span className="text-6xl md:text-7xl font-display text-accent">50+</span>
              <p className="text-muted-foreground mt-4">Happy Clients</p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <span className="text-6xl md:text-7xl font-display text-accent">4+</span>
              <p className="text-muted-foreground mt-4">Years Experience</p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Work;
