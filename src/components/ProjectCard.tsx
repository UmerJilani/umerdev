import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface ProjectCardProps {
  title: string;
  year: string;
  image: string;
  link?: string;
}

const ProjectCard = ({ title, year, image, link = "#" }: ProjectCardProps) => {
  return (
    <Link to={link}>
      <motion.div
        className="group relative overflow-hidden cursor-pointer"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4 }}
      >
        <div className="aspect-[4/3] overflow-hidden bg-secondary">
          <motion.img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <p className="text-sm text-accent mb-2">{year}</p>
          <h3 className="text-xl font-display">{title}</h3>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProjectCard;
