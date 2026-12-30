
import { useState } from "react";
import {
  ArrowUpRight,
  Phone,
  MessageCircle,
  Clock3,
  Languages,
  CreditCard,
  Sparkles,
} from "lucide-react";

const PHONE = "919964258444";

function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    interest: "Free Trial Class",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
Hello Dhyanam Yoga Studio!

I would like to enquire about your yoga classes.

Name: ${form.name}
Phone: ${form.phone}
Interested In: ${form.interest}
Message: ${form.message || "I would like to know more about your classes."}

Please contact me with more details. Thank you!
    `;

    const whatsappURL = `https://wa.me/${PHONE}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const details = [
    {
      icon: <Phone size={20} />,
      label: "Call us",
      value: "+91 99642 58444",
      href: "tel:+919964258444",
    },
    {
      icon: <Clock3 size={20} />,
      label: "Morning Batch",
      value: "Monday – Friday, 5:30 AM – 6:50 AM",
    },
    {
      icon: <Languages size={20} />,
      label: "Languages",
      value: "English, Kannada & Hindi",
    },
    {
      icon: <CreditCard size={20} />,
      label: "Payment Methods",
      value: "UPI, Google Pay, PhonePe, Bank Transfer & Cash",
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#f8f6ef] px-5 py-24 md:px-12 lg:py-32"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#a8795d]/10" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-[#a8795d]/10" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a8795d]">
            We're here to help
          </span>

          <h2 className="mt-5 font-heading text-4xl leading-tight text-[#24483b] md:text-6xl">
            Begin Your Journey
            <span className="block italic text-[#a8795d]">
              Towards Inner Peace.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#77736a] md:text-base">
            Have questions about our yoga practices, classes or pricing?
            We'd love to hear from you. Take the first step towards a
            healthier, happier and more mindful life.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">

          {/* Contact Information */}
          <div className="rounded-[2rem] bg-[#24483b] p-8 text-[#f8f6ef] md:p-10">
            <span className="text-xs uppercase tracking-[0.25em] text-[#d3aa89]">
              Get in touch
            </span>

            <h3 className="mt-5 font-heading text-3xl leading-snug md:text-4xl">
              Let's make time for your well-being.
            </h3>

            <p className="mt-5 text-sm leading-7 text-white/65">
              Whether you're a beginner or an experienced practitioner,
              Dhyanam welcomes you to discover the benefits of yoga.
            </p>

            <div className="mt-10 space-y-7">
              {details.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#d3aa89]">
                    {item.icon}
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/50">
                      {item.label}
                    </p>

                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 inline-block text-sm transition-colors hover:text-[#d3aa89]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm leading-6 text-white/85">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp */}
            <div className="mt-10 border-t border-white/15 pt-7">
              <p className="text-sm text-white/60">
                Prefer chatting directly?
              </p>

              <a
                href={`https://wa.me/${PHONE}?text=${encodeURIComponent(
                  "Hello Dhyanam Yoga Studio! I would like to know more about your yoga classes."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-3 rounded-full bg-[#77bd7b] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#65a96a]"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="rounded-[2rem] border border-[#e7e2d6] bg-[#f0ede3] p-8 md:p-10">
            <div className="mb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#a8795d]">
                <Sparkles size={22} />
              </div>

              <h3 className="mt-5 font-heading text-3xl text-[#24483b]">
                Start with a conversation.
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#77736a]">
                Share a few details and our team will connect with you
                through WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#373a32]">
                  Your Name *
                </label>

                <input
                  required
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#ded9cb] bg-white px-4 py-4 text-sm outline-none transition focus:border-[#a8795d]"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#373a32]">
                  Phone Number *
                </label>

                <input
                  required
                  type="tel"
                  name="phone"
                  pattern="[0-9+\-\s()]{7,18}"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full rounded-xl border border-[#ded9cb] bg-white px-4 py-4 text-sm outline-none transition focus:border-[#a8795d]"
                />
              </div>

              {/* Interest */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#373a32]">
                  I'm interested in *
                </label>

                <select
                  required
                  name="interest"
                  value={form.interest}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#ded9cb] bg-white px-4 py-4 text-sm outline-none focus:border-[#a8795d]"
                >
                  <option>Free Trial Class</option>
                  <option>Monthly Group Classes</option>
                  <option>Personal Yoga Sessions</option>
                  <option>Weekend Workshops</option>
                  <option>Meditation & Wellness</option>
                  <option>Other Yoga Programs</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#373a32]">
                  Your Message
                </label>

                <textarea
                  rows={4}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  className="w-full resize-none rounded-xl border border-[#ded9cb] bg-white px-4 py-4 text-sm outline-none focus:border-[#a8795d]"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#24483b] px-6 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#365e4d]"
              >
                Send Enquiry on WhatsApp
                <ArrowUpRight size={18} />
              </button>

              <p className="text-center text-xs text-[#8b877d]">
                Your enquiry will open directly in WhatsApp.
              </p>
            </form>
          </div>
        </div>

        {/* Instagram Link */}
        <div className="mt-12 text-center">
          <a
            href="https://www.instagram.com/dhyanam.yoga.studio/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[#24483b] transition hover:text-[#a8795d]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#a8795d]/30 font-semibold">
              @
            </span>
            Follow Dhyanam on Instagram
            <ArrowUpRight size={15} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default ContactSection;
