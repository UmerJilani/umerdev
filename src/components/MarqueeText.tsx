import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface MarqueeTextProps {
  text: string;
  className?: string;
  speed?: number;
  reverse?: boolean;
}

const MarqueeText = ({
  text,
  className = "",
  speed = 20,
  reverse = false,
}: MarqueeTextProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    reverse ? ["-25%", "0%"] : ["0%", "-25%"]
  );

  const repeatedText = `${text}   ${text}   ${text}   ${text}   `;

  return (
    <div ref={containerRef} className="overflow-hidden whitespace-nowrap">
      <motion.div
        className={`inline-flex ${className}`}
        style={{ x }}
        transition={{ type: "tween", ease: "linear" }}
      >
        <span className="whitespace-nowrap">{repeatedText}</span>
        <span className="whitespace-nowrap">{repeatedText}</span>
      </motion.div>
    </div>
  );
};

export default MarqueeText;
