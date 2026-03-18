import {
  ArrowRight,
  ShoppingBag,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";
import { motion } from "motion/react";

const industries = [
  {
    icon: ShoppingBag,
    name: "E-commerce",
    tagline: "Boost sales with instant support",
    description:
      "Handle order tracking, product questions, return requests, and shipping updates automatically — 24/7.",
    features: [
      "Order tracking",
      "Product Q&A",
      "Return assistance",
      "Shipping updates",
    ],
    gradient: "from-blue-500 to-cyan-500",
    text: "text-blue-600",
  },
  {
    icon: Stethoscope,
    name: "Healthcare",
    tagline: "Compassionate patient engagement",
    description:
      "Help patients book appointments, get answers to common health FAQs, and find clinic information effortlessly.",
    features: [
      "Appointment booking",
      "Health FAQs",
      "Clinic hours",
      "Doctor availability",
    ],
    gradient: "from-purple-500 to-pink-500",
    text: "text-purple-600",
  },
  {
    icon: UtensilsCrossed,
    name: "Restaurants",
    tagline: "Delight guests before they arrive",
    description:
      "Let customers explore menus, make reservations, ask about ingredients, and get real-time order status.",
    features: [
      "Menu inquiries",
      "Table reservations",
      "Order status",
      "Daily specials",
    ],
    gradient: "from-orange-500 to-amber-500",
    text: "text-orange-600",
  },
];

export default function IndustriesSection() {
  const handleScrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="industries" className="py-20 md:py-28 bg-ebots-light-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <div className="w-8 h-px bg-primary" />
            Industries
            <div className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-poppins text-ebots-navy mb-4">
            Industries We Serve
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            E-bots is purpose-built for businesses that rely on instant,
            high-volume customer communication.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {industries.map((industry, i) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="bg-white rounded-2xl p-7 shadow-card card-hover border border-border flex flex-col"
                data-ocid="industries.card"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${industry.gradient} flex items-center justify-center mb-5 shadow-sm`}
                >
                  <Icon size={26} className="text-white" />
                </div>
                <div className="mb-1">
                  <span
                    className={`text-xs font-semibold uppercase tracking-wider ${industry.text}`}
                  >
                    {industry.tagline}
                  </span>
                </div>
                <h3 className="text-xl font-bold font-poppins text-ebots-navy mb-3">
                  {industry.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                  {industry.description}
                </p>
                <ul className="space-y-1.5 mb-5">
                  {industry.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-foreground"
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${industry.gradient}`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => handleScrollTo("#contact")}
                  className={`flex items-center gap-1.5 text-sm font-medium ${industry.text} hover:gap-2.5 transition-all`}
                  data-ocid="industries.link"
                >
                  Learn More <ArrowRight size={15} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
