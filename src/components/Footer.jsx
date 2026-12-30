
import {
  ArrowUpRight,
  Phone,
  MessageCircle,
  Heart,
} from "lucide-react";

import dhyanamLogo from "../assets/dhyanam-logo.webp";

const PHONE = "919964258444";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Our Practices", href: "#programs" },
  { name: "Our Services", href: "#services" },
  { name: "Schedule", href: "#schedule" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact Us", href: "#contact" },
];

const services = [
  "Ashtanga Yoga",
  "Hatha Yoga",
  "Vinyasa Yoga",
  "Meditation",
  "Pranayama",
  "Personal Sessions",
];

function Footer() {
  const whatsappMessage = encodeURIComponent(
    "Hello Dhyanam Yoga Studio! I would like to book a free trial yoga class."
  );

  return (
    <footer className="bg-[#24483b] text-[#f8f6ef]">

      <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-16 md:px-12 lg:pt-20">

        <div className="grid gap-12 border-b border-white/15 pb-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.2fr] lg:gap-10">

          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-white p-2">
                <img
                  src={dhyanamLogo}
                  alt="Dhyanam Yoga Studio"
                  className="h-full w-full object-contain"
                />
              </div>
            </a>

            <h2 className="mt-5 font-heading text-3xl">
              dhyanam<span className="text-[#c99b79]">.</span>
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-7 text-white/65">
              Find balance, strength and inner peace with Dhyanam Yoga
              Studio. Begin your journey towards a healthier, happier
              and more mindful life.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">

              <a
                href={`https://wa.me/${PHONE}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-[#77bd7b]"
              >
                <MessageCircle size={19} />
              </a>

              <a
                href="https://www.instagram.com/dhyanam.yoga.studio/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 font-semibold text-xl transition hover:-translate-y-1 hover:bg-[#77bd7b]"
              >
                @
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-xl text-[#e3c4a8]">
              Quick Links
            </h3>

            <ul className="mt-7 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition hover:pl-1 hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-xl text-[#e3c4a8]">
              Our Services
            </h3>

            <ul className="mt-7 space-y-4">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-white/70 transition hover:pl-1 hover:text-white"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Information */}
          <div>
            <h3 className="font-heading text-xl text-[#e3c4a8]">
              Dhyanam Yoga Studio
            </h3>

            <a
              href="tel:+919964258444"
              className="mt-7 flex items-center gap-3 text-sm text-white/80 transition hover:text-[#e3c4a8]"
            >
              <Phone size={18} className="text-[#8acb91]" />
              +91 99642 58444
            </a>

            <div className="mt-5 space-y-4 text-sm leading-6 text-white/65">

              <p>
                <span className="text-white/90">Established:</span>
                <br />
                January 2024
              </p>

              <p>
                <span className="text-white/90">Languages:</span>
                <br />
                English, Kannada & Hindi
              </p>

              <p>
                <span className="text-white/90">Payments:</span>
                <br />
                UPI, Google Pay, PhonePe, Bank Transfer & Cash
              </p>

            </div>

            <a
              href={`https://wa.me/${PHONE}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#77bd7b] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#65aa6a]"
            >
              Book Free Trial
              <ArrowUpRight size={17} />
            </a>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-white/55">
            © {new Date().getFullYear()} Dhyanam Yoga Studio.
            All Rights Reserved.
          </p>

          <p className="flex items-center gap-2 text-xs text-white/55">
            Made with
            <Heart
              size={13}
              className="fill-[#c99b79] text-[#c99b79]"
            />
            mindfulness.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
