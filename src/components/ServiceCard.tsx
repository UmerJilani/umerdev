import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  image: string;
  price: string;
}

const ServiceCard = ({ title, image, price }: ServiceCardProps) => {
  return (
    <motion.div
      className="group relative bg-card border border-border overflow-hidden cursor-pointer"
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <div className="aspect-square overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <div className="p-6">
        <p className="text-sm text-muted-foreground mb-2">{price}</p>
        <h3 className="text-xl font-display mb-4">{title}</h3>
        <div className="flex items-center gap-2 text-sm text-accent opacity-0 group-hover:opacity-100 transition-opacity">
          <span>View Service</span>
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
