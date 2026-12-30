import { ArrowUpRight } from "lucide-react";

const services = [
    {
        title: "Pranayama",
        description: "Learn conscious breathing techniques that encourage relaxation, awareness, and better breath control.",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=85",
    },
    {
        title: "Face Yoga",
        description: "Gentle facial exercises and mindful techniques to support facial relaxation and awareness.",
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=85",
    },
    {
        title: "Stress Management Yoga",
        description: "Mindful movement and breathing practices designed to help you relax and manage everyday stress.",
        image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=800&q=85",
    },

    {
        title: "Back Pain Relief Yoga",
        description: "Gentle, mindful practices focused on mobility, flexibility, and supporting a healthier back.",
        image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=800&q=85",
    },

    {
        title: "Yoga Nidra",
        description: "Experience deep relaxation through guided yogic sleep and mindful awareness.",
        image: "https://cdn.prod.website-files.com/64363497a7f791b056bd62ab/68ba5976076ffbdeca9d0685_00257fb8.png",
    },
    {
        title: "Senior Citizen Yoga",
        description: "Accessible yoga practices designed to support flexibility, balance, mobility, and relaxation.",
        image: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=800&q=85",
    },
    {
        title: "Prenatal & Postnatal Yoga",
        description: "Supportive practices designed around the changing needs of women before and after childbirth.",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=85",
    },
    {
        title: "Chair Yoga for Seniors",
        description: "A gentle, chair-supported yoga practice encouraging flexibility, balance, mobility, relaxation, and mindful breathing.",
        image: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=800&q=85",
    },
    {
        title: "Kids Yoga",
        description: "Fun and engaging yoga practices designed to help children develop flexibility, balance, body awareness, concentration, and healthy relaxation habits.",
        image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=800&q=85",
    },
];

function ServicesSection() {
    return (
        <section
            id="services"
            className="bg-ivory px-6 md:px-16 py-24 md:py-32"
        >
            <div className="max-w-[1440px] mx-auto">

                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-sage text-xs tracking-[0.3em] uppercase">
                        Care for every journey
                    </span>

                    <h2 className="font-heading text-4xl md:text-6xl text-forest mt-5">
                        Wellness for
                        <span className="italic text-sage"> every you.</span>
                    </h2>

                    <p className="text-charcoal/60 mt-6 leading-8">
                        Discover mindful practices designed to support
                        different stages of life, individual needs,
                        and your personal wellness journey.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                    {services.map((service, index) => (
                        <article
                            key={service.title}
                            className="group bg-white rounded-2xl overflow-hidden border border-forest/5 hover:shadow-xl transition-all duration-500"
                        >
                            <div className="relative h-[260px] overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />

                                <span className="absolute top-4 left-4 bg-ivory/95 text-forest rounded-full px-4 py-2 text-xs">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                            </div>

                            <div className="p-7">
                                <h3 className="font-heading text-2xl text-forest">
                                    {service.title}
                                </h3>

                                <p className="text-charcoal/60 text-sm leading-7 mt-4 min-h-[84px]">
                                    {service.description}
                                </p>

                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-2 mt-5 text-forest text-sm font-semibold group-hover:text-sage transition-colors"
                                >
                                    Enquire now
                                    <ArrowUpRight size={17} />
                                </a>
                            </div>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default ServicesSection;