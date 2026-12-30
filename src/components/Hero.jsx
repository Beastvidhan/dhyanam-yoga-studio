
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-forest"
    >
      <img
        src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=2200&q=85"
        alt="Peaceful yoga practice"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#17251c]/85 via-[#17251c]/45 to-transparent" />

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 md:px-16 pt-28 pb-20">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-3xl"
        >
          <span className="inline-block text-sand text-xs md:text-sm tracking-[0.3em] uppercase mb-8">
            A space to breathe · A journey within
          </span>

          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-ivory leading-[1.08]">
            Find your
            <br />
            balance.
            <br />
            <span className="italic text-sand">
              Discover yourself.
            </span>
          </h1>

          <p className="text-ivory/80 text-base md:text-lg max-w-lg mt-8 leading-relaxed">
            Reconnect with your mind, body and soul through
            the timeless practice of yoga. Begin your journey
            towards a more mindful life.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-10">
            <a
              href="#programs"
              className="bg-ivory text-forest px-7 py-4 rounded-full flex items-center gap-3 text-sm font-medium hover:bg-sand transition-colors"
            >
              Explore Our Practices
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#about"
              className="text-ivory border border-ivory/40 px-7 py-4 rounded-full text-sm hover:bg-white/10 transition-colors"
            >
              Discover Dhyanam
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-9 left-6 md:left-16 flex items-center gap-3 text-ivory/70 text-xs tracking-widest uppercase">
        <ArrowDown size={17} />
        Scroll to explore
      </div>

      <div className="hidden md:block absolute bottom-9 right-16 text-ivory/70 text-xs tracking-widest">
        MINDFULNESS · MOVEMENT · BALANCE
      </div>
    </section>
  );
}

export default Hero;
