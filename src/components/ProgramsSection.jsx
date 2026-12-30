
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const programs = [
  {
    number: "01",
    name: "Hatha Yoga",
    description: "Build strength, flexibility and balance through mindful traditional yoga postures.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "02",
    name: "Vinyasa Yoga",
    description: "Discover a flowing practice that connects movement with the rhythm of your breath.",
    image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "03",
    name: "Ashtanga Yoga",
    description: "Explore a structured and energetic practice that develops strength and discipline.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "04",
    name: "Meditation",
    description: "Create moments of stillness, awareness and connection with your inner self.",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85",
  },
];

function ProgramsSection() {
  return (
    <section id="programs" className="bg-[#EAE5D9] py-24 md:py-32 px-6 md:px-16">
      <div className="max-w-[1440px] mx-auto">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-sage text-xs tracking-[0.3em] uppercase">
              Find your practice
            </span>

            <h2 className="font-heading text-4xl md:text-6xl text-forest mt-5">
              Move with purpose.
              <br />
              <span className="italic">Breathe with intention.</span>
            </h2>
          </div>

          <p className="text-charcoal/60 max-w-sm leading-7">
            Every practice is an opportunity to reconnect with
            yourself. Find the rhythm that feels right for you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <motion.article
              key={program.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-t-[120px] rounded-b-2xl h-[340px]">
                <img
                  src={program.image}
                  alt={`${program.name} practice`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <span className="absolute top-5 left-5 bg-ivory/90 text-forest text-xs px-4 py-2 rounded-full">
                  {program.number}
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent opacity-70" />

                <span className="absolute bottom-6 left-6 text-white font-heading text-2xl">
                  {program.name}
                </span>
              </div>

              <div className="pt-5">
                <p className="text-charcoal/65 text-sm leading-7">
                  {program.description}
                </p>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 mt-5 text-forest text-sm font-semibold hover:text-sage transition-colors"
                >
                  Explore practice
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default ProgramsSection;
