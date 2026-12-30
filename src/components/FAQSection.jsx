
import { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "How can I book a yoga session?",
    answer:
      "You can book your session through our website or contact us directly through WhatsApp. Our team will help you choose a suitable yoga practice.",
  },
  {
    question: "Do you offer a free trial class?",
    answer:
      "Yes! Dhyanam Yoga Studio offers a free trial class. Experience our teaching approach and discover the practice that works best for you.",
  },
  {
    question: "What are the class timings?",
    answer:
      "Our regular morning batch runs Monday to Friday, from 5:30 AM to 6:50 AM. Saturday features special workshops, while Sunday is a weekly holiday. Evening sessions are coming soon.",
  },
  {
    question: "Which yoga practices do you offer?",
    answer:
      "We offer Hatha Yoga, Vinyasa Yoga, Ashtanga Yoga, Meditation, Pranayama, Face Yoga, Yoga Nidra, and several specialized wellness practices.",
  },
  {
    question: "Can beginners join Dhyanam Yoga Studio?",
    answer:
      "Absolutely! Our yoga practices welcome beginners as well as experienced practitioners. We focus on personalized guidance and a supportive learning environment.",
  },
  {
    question: "Do you offer personal yoga sessions?",
    answer:
      "Yes. Personal yoga sessions are available for individuals looking for dedicated guidance and a practice tailored to their personal goals.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept UPI, Google Pay, PhonePe, bank transfers, and cash payments.",
  },
];

function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="bg-[#faf8f2] px-6 md:px-16 py-24 md:py-32"
    >
      <div className="max-w-[1100px] mx-auto">

        <div className="text-center mb-16">
          <span className="text-[#a87559] text-xs tracking-[0.3em] uppercase font-semibold">
            We're here to help
          </span>

          <h2 className="font-heading text-4xl md:text-6xl text-[#25483b] mt-5">
            Frequently Asked
            <span className="italic text-[#a87559]"> Questions.</span>
          </h2>

          <p className="text-[#716c63] mt-5 leading-8 max-w-xl mx-auto">
            Everything you need to know before beginning
            your journey towards a healthier and more mindful life.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? "bg-white border-[#a87559]/40 shadow-md"
                    : "bg-[#f3f0e7] border-[#e5dfd3] hover:border-[#a87559]/40"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between gap-5 text-left px-6 md:px-8 py-6"
                  aria-expanded={isOpen}
                >
                  <span className={`font-medium text-base md:text-lg ${
                    isOpen ? "text-[#25483b]" : "text-[#39372f]"
                  }`}>
                    {faq.question}
                  </span>

                  <span className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                    isOpen
                      ? "bg-[#25483b] text-white"
                      : "bg-white text-[#a87559]"
                  }`}>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 md:px-8 pb-7 text-sm md:text-base text-[#716c63] leading-8">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-[#25483b] rounded-3xl p-8 md:p-12 text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-white/10 text-[#e8c9a9] flex items-center justify-center">
            <MessageCircle size={25} />
          </div>

          <h3 className="font-heading text-3xl md:text-4xl text-white mt-6">
            Still have questions?
          </h3>

          <p className="text-white/65 mt-4 leading-7">
            We're happy to help you take your first step
            towards a more mindful life.
          </p>

          <a
            href="#contact"
            className="inline-flex mt-8 bg-[#d5b18f] text-[#25483b] rounded-full px-8 py-4 text-sm font-semibold hover:bg-white transition-colors"
          >
            Get in Touch
          </a>
        </div>

      </div>
    </section>
  );
}

export default FAQSection;
