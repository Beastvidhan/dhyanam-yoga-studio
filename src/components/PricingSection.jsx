
import { ArrowUpRight, Users, UserRound, Leaf, Gift, Check } from "lucide-react";

const plans = [
  {
    label: "POPULAR",
    title: "Monthly Group Classes",
    price: "₹1,499",
    period: "per month",
    description:
      "Regular guided group yoga sessions designed to support your health, flexibility, strength, and overall well-being.",
    features: [
      "Guided group yoga sessions",
      "Regular monthly classes",
      "Supportive group environment",
    ],
    icon: Users,
    button: "Join Group Classes",
    featured: true,
  },
  {
    label: "ONE-TO-ONE",
    title: "Personal Yoga Sessions",
    price: "₹600",
    period: "per month",
    description:
      "Individual yoga guidance tailored to your personal goals and needs.",
    features: [
      "Personalized yoga guidance",
      "Individual attention",
      "Practice tailored to your needs",
    ],
    icon: UserRound,
    button: "Book Personal Session",
  },
  {
    label: "SPECIAL OFFER",
    title: "Weekend Workshops",
    price: "FREE",
    period: "No additional fee",
    description:
      "Join our weekend workshops and special classes at no additional fee.",
    features: [
      "Special weekend sessions",
      "Focused yoga practices",
      "Wellness experiences",
    ],
    icon: Leaf,
    button: "View Workshops",
  },
  {
    label: "START HERE",
    title: "Trial Class",
    price: "FREE",
    period: "First experience",
    description:
      "Experience a yoga session before beginning your regular practice.",
    features: [
      "Experience our yoga studio",
      "Discover your practice",
      "Begin your wellness journey",
    ],
    icon: Gift,
    button: "Book Free Trial",
  },
];

function PricingSection() {
  return (
    <section
      id="pricing"
      className="bg-[#eae7db] px-6 md:px-16 py-24 md:py-32"
    >
      <div className="max-w-[1400px] mx-auto">

        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#a87559] text-xs tracking-[0.3em] uppercase font-semibold">
            Simple & Accessible
          </span>

          <h2 className="font-heading text-4xl md:text-6xl text-[#25483b] mt-5">
            Invest in your
            <span className="italic text-[#a87559]"> well-being.</span>
          </h2>

          <p className="text-[#625f56] mt-6 leading-8">
            Choose the option that works best for your practice.
            Start your yoga journey with a free trial class.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">

          {plans.map((plan) => {
            const Icon = plan.icon;

            return (
              <article
                key={plan.title}
                className={`relative rounded-3xl p-7 md:p-8 flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                  plan.featured
                    ? "bg-[#25483b] text-white"
                    : "bg-[#f8f5ed] text-[#302e27] border border-[#ded7c9]"
                }`}
              >

                <span
                  className={`self-start text-[10px] tracking-[0.18em] font-semibold rounded-full px-4 py-2 ${
                    plan.featured
                      ? "bg-white/15 text-[#e8c9a9]"
                      : "bg-[#e9dfd1] text-[#a87559]"
                  }`}
                >
                  {plan.label}
                </span>

                <div
                  className={`mt-8 w-12 h-12 rounded-full flex items-center justify-center ${
                    plan.featured
                      ? "bg-white/10 text-[#e8c9a9]"
                      : "bg-[#e9e5d9] text-[#a87559]"
                  }`}
                >
                  <Icon size={23} strokeWidth={1.5} />
                </div>

                <h3 className="font-heading text-2xl mt-6 min-h-[64px]">
                  {plan.title}
                </h3>

                <div className="mt-5">
                  <span className="text-4xl font-semibold tracking-tight">
                    {plan.price}
                  </span>

                  <p className={`text-sm mt-2 ${
                    plan.featured ? "text-white/60" : "text-[#898174]"
                  }`}>
                    {plan.period}
                  </p>
                </div>

                <p className={`text-sm leading-7 mt-6 min-h-[105px] ${
                  plan.featured ? "text-white/70" : "text-[#716c63]"
                }`}>
                  {plan.description}
                </p>

                <div className={`border-t my-6 ${
                  plan.featured ? "border-white/15" : "border-[#ded7c9]"
                }`} />

                <ul className="space-y-4 flex-1">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 items-start text-sm"
                    >
                      <Check
                        size={17}
                        className="text-[#a87559] shrink-0 mt-0.5"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-9 rounded-full py-4 px-4 flex items-center justify-center gap-2 text-sm font-semibold transition-all ${
                    plan.featured
                      ? "bg-[#d5b18f] text-[#25483b] hover:bg-white"
                      : "bg-[#25483b] text-white hover:bg-[#a87559]"
                  }`}
                >
                  {plan.button}
                  <ArrowUpRight size={17} />
                </a>

              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default PricingSection;
