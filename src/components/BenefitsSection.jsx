
import { motion } from "framer-motion";
import {
  Heart,
  Brain,
  Flower2,
  Wind,
  Sparkles,
  Move3D,
} from "lucide-react";

const benefits = [
  {
    icon: Heart,
    title: "Physical Wellness",
    description: "Develop strength, flexibility and a healthier relationship with your body.",
  },
  {
    icon: Brain,
    title: "Mental Clarity",
    description: "Make space for calmness, focus and a more mindful everyday life.",
  },
  {
    icon: Wind,
    title: "Breath Awareness",
    description: "Explore breathing practices that bring awareness to every moment.",
  },
  {
    icon: Flower2,
    title: "Inner Balance",
    description: "Reconnect with yourself through movement, stillness and meditation.",
  },
];

function BenefitsSection() {
  return (
    <section className="bg-forest text-ivory py-24 md:py-32 px-6 md:px-16">
      <div className="max-w-[1440px] mx-auto">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sand text-xs tracking-[0.3em] uppercase">
              The Dhyanam experience
            </span>

            <h2 className="font-heading text-4xl md:text-6xl leading-tight mt-6">
              Nurture your body.
              <br />
              <span className="italic text-sand">
                Calm your mind.
              </span>
            </h2>

            <p className="text-ivory/65 leading-8 mt-7 max-w-lg">
              Yoga is more than a physical practice. It is an
              invitation to become more aware of yourself and
              create space for balance in everyday life.
            </p>

            <div className="flex items-center gap-4 mt-10">
              <div className="w-12 h-12 rounded-full border border-sand/40 flex items-center justify-center">
                <Sparkles size={21} className="text-sand" />
              </div>

              <p className="text-sm text-ivory/75">
                Move mindfully. Live consciously.
              </p>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="border border-ivory/15 rounded-2xl p-7 hover:bg-white/5 transition-colors"
                >
                  <Icon size={30} className="text-sand mb-7" />

                  <h3 className="font-heading text-2xl">
                    {item.title}
                  </h3>

                  <p className="text-ivory/60 text-sm leading-7 mt-4">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

export default BenefitsSection;
