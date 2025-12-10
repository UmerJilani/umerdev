import { Link } from "react-router-dom";
import MarqueeText from "./MarqueeText";

const Footer = () => {
  return (
    <footer className="border-t border-border">
      {/* CTA Section */}
      <div className="py-16 md:py-24">
        <p className="text-center text-lg mb-8 text-muted-foreground">
          Ready to Work Together?
        </p>
        <Link to="/contact" className="block overflow-hidden hover:opacity-80 transition-opacity">
          <MarqueeText
            text="Get in Touch   /"
            className="text-4xl md:text-6xl lg:text-8xl font-display"
            speed={15}
          />
        </Link>
      </div>

      {/* Footer Info */}
      <div className="border-t border-border px-6 md:px-12 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="text-sm text-muted-foreground mb-4">Address</h4>
          <p className="text-lg">Lahore, Punjab Pakistan</p>
        </div>

        <div>
          <h4 className="text-sm text-muted-foreground mb-4">Phones</h4>
          <div className="flex flex-col gap-2">
            <a
              href="tel:+923364797545"
              className="text-lg hover-underline w-fit hover:text-accent transition-colors"
            >
              +923364797545
            </a>
            <a
              href="tel:+923134411760"
              className="text-lg hover-underline w-fit hover:text-accent transition-colors"
            >
              +923134411760
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm text-muted-foreground mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            <Link
              to="/work"
              className="text-lg hover-underline w-fit hover:text-accent transition-colors"
            >
              Latest Works
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-border px-6 md:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © 2025 Umer Jilani Fullstack Developer
        </p>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm hover:text-accent transition-colors"
        >
          Instagram
        </a>
      </div>
    </footer>
  );
};

export default Footer;
