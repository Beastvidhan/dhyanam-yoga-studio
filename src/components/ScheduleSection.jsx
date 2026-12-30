
import { ArrowUpRight, Sunrise, Leaf, Flower2, Moon } from "lucide-react";

const schedules = [
  {
    day: "Monday – Friday",
    title: "Morning Batch",
    time: "5:30 AM – 6:50 AM",
    description:
      "Start your day with mindful movement, breathing, and yoga practice.",
    icon: Sunrise,
    status: "Regular Classes",
  },
  {
    day: "Saturday",
    title: "Weekend Workshops",
    time: "Special Classes",
    description:
      "Join our weekend sessions for focused practices, workshops, and wellness experiences.",
    icon: Leaf,
    status: "Special Sessions",
    link: true,
  },
  {
    day: "Sunday",
    title: "Rest & Reconnect",
    time: "Holiday",
    description:
      "Take a day to rest, recharge, and reconnect with yourself.",
    icon: Flower2,
    status: "Weekly Holiday",
  },
];

function ScheduleSection() {
  return (
    <section
      id="schedule"
      className="bg-[#f8f6f0] px-6 md:px-16 py-24 md:py-32"
    >
      <div className="max-w-[1250px] mx-auto">

        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#a87559] text-xs tracking-[0.3em] uppercase font-semibold">
            Find your time
          </span>

          <h2 className="font-heading text-4xl md:text-6xl text-[#25483b] mt-5">
            Yoga that fits
            <span className="italic text-[#a87559]"> your routine.</span>
          </h2>

          <p className="text-[#625f56] mt-6 leading-8">
            Make time for yourself with simple, structured yoga
            sessions designed to fit into your daily routine.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {schedules.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group bg-[#f1ece2] border border-[#e5dfd3] rounded-3xl p-8 md:p-9 text-center hover:bg-[#25483b] transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-white flex items-center justify-center text-[#a87559] group-hover:bg-white/15 group-hover:text-white transition-all">
                  <Icon size={27} strokeWidth={1.5} />
                </div>

                <p className="text-[#a87559] group-hover:text-[#d8b99e] text-xs tracking-[0.2em] uppercase font-semibold mt-7 transition-colors">
                  {item.day}
                </p>

                <h3 className="font-heading text-2xl text-[#25483b] group-hover:text-white mt-4 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xl font-semibold text-[#332f29] group-hover:text-[#f4eadd] mt-5 transition-colors">
                  {item.time}
                </p>

                <p className="text-sm leading-7 text-[#716c63] group-hover:text-white/70 mt-5 min-h-[84px] transition-colors">
                  {item.description}
                </p>

                <div className="mt-7">
                  {item.link ? (
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full bg-[#a87559] text-white px-6 py-3 text-sm hover:bg-white hover:text-[#25483b] transition-all"
                    >
                      View Workshops
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="inline-block rounded-full border border-[#a87559]/40 group-hover:border-white/40 px-5 py-2 text-xs text-[#a87559] group-hover:text-white transition-colors">
                      {item.status}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Evening Batch */}
        <div className="max-w-3xl mx-auto mt-10 bg-[#282720] rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-5">
            <div className="w-12 h-12 rounded-full bg-white/10 text-[#d8b99e] flex items-center justify-center shrink-0">
              <Moon size={23} />
            </div>

            <div>
              <h3 className="font-heading text-2xl text-white">
                Evening Batch
              </h3>
              <p className="text-white/60 text-sm mt-2 leading-6">
                Evening sessions will be introduced soon.
                Stay connected for updates.
              </p>
            </div>
          </div>

          <span className="shrink-0 border border-[#a87559] text-[#d8b99e] rounded-full px-6 py-3 text-sm">
            Coming Soon
          </span>
        </div>

      </div>
    </section>
  );
}

export default ScheduleSection;
