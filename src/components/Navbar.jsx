
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import dhyanamLogo from "../assets/dhyanam-logo.webp";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Our Story", href: "#about" },
  { name: "Practices", href: "#programs" },
  { name: "Schedule", href: "#schedule" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 md:px-10 pt-3">
      <nav className="max-w-[1440px] mx-auto bg-white/95 backdrop-blur-md border border-forest/10 rounded-full px-5 md:px-8 py-1 flex items-center justify-between shadow-sm">

        {/* Official Dhyanam Logo */}
        <a href="#home" className="flex items-center shrink-0">
          <img
            src={dhyanamLogo}
            alt="Dhyanam Yoga Studio"
            className="w-16 h-16 md:w-20 md:h-20 object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-charcoal/75 hover:text-forest transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Booking Button */}
        <a
          href="#contact"
          className="hidden lg:flex items-center gap-2 bg-forest text-white px-6 py-3 rounded-full text-sm hover:bg-sage transition-all duration-300"
        >
          Begin Your Journey
          <ArrowUpRight size={16} />
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-forest p-2"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="lg:hidden max-w-[1440px] mx-auto mt-2 bg-white border border-forest/10 rounded-2xl p-6 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-forest border-b border-forest/10 hover:text-sage transition-colors"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="block mt-5 text-center bg-forest text-white py-3 rounded-full hover:bg-sage transition-colors"
          >
            Begin Your Journey
          </a>
        </div>
      )}
    </header>
  );
}

export default Navbar;
