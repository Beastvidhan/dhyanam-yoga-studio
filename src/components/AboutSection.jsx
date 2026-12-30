
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

function AboutSection() {
  return (
    <section id="about" className="bg-ivory py-24 md:py-32 px-6 md:px-16">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1100&q=85"
            alt="Peaceful yoga and meditation practice"
            className="w-full h-[440px] md:h-[580px] object-cover rounded-t-[180px] rounded-b-2xl"
          />

          <div className="absolute -bottom-6 -right-2 md:-right-8 bg-sand p-6 md:p-8 rounded-full text-center shadow-xl">
            <Sparkles className="mx-auto text-forest mb-2" size={22} />
            <p className="font-heading text-forest text-lg italic">Find your</p>
            <p className="font-heading text-forest text-lg italic">inner peace</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sage text-xs tracking-[0.3em] uppercase">
            A little about us
          </span>

          <h2 className="font-heading text-4xl md:text-6xl text-forest leading-tight mt-6">
            More than yoga.
            <br />
            <span className="italic text-sage">A way of life.</span>
          </h2>

          <p className="text-charcoal/65 leading-8 mt-8">
            At Dhyanam Yoga Studio, we believe that wellness begins
            when the mind, body and soul find harmony. Our space
            welcomes you to slow down, reconnect with yourself
            and discover the transformative power of mindful movement.
          </p>

          <p className="text-charcoal/65 leading-8 mt-4">
            Whether you are beginning your yoga journey or deepening
            an existing practice, discover a mindful approach to
            movement, breathing and inner balance.
          </p>

          <a
            href="#programs"
            className="inline-flex items-center gap-3 mt-9 text-forest border-b border-forest pb-3 text-sm font-semibold hover:text-sage transition-colors"
          >
            Discover our approach
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default AboutSection;
