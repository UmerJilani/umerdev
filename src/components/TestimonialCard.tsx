import { motion } from "framer-motion";

interface TestimonialCardProps {
  quote: string;
  author: string;
  image?: string;
}

const TestimonialCard = ({ quote, author, image }: TestimonialCardProps) => {
  return (
    <motion.div
      className="testimonial-card flex flex-col"
      whileHover={{ borderColor: "hsl(var(--accent))" }}
    >
      <blockquote className="text-lg md:text-xl leading-relaxed mb-8 flex-1">
        "{quote}"
      </blockquote>
      <div className="flex items-center gap-4">
        {image && (
          <img
            src={image}
            alt={author}
            className="w-12 h-12 rounded-full object-cover"
          />
        )}
        <p className="text-accent font-medium">{author}</p>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
