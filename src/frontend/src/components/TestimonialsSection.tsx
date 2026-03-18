import { Clock, Quote, TrendingUp, Users } from "lucide-react";
import { motion } from "motion/react";

const stats = [
  {
    icon: Clock,
    value: "80%",
    label: "Time Saved",
    description: "Reduction in manual response time",
    colorClass: "text-primary",
    bgClass: "bg-blue-50 border-blue-100",
    iconBg: "bg-blue-50",
  },
  {
    icon: TrendingUp,
    value: "3x",
    label: "More Engagement",
    description: "Increase in customer interactions",
    colorClass: "text-ebots-purple",
    bgClass: "bg-purple-50 border-purple-100",
    iconBg: "bg-purple-50",
  },
  {
    icon: Users,
    value: "24/7",
    label: "Always On",
    description: "Continuous support, no breaks",
    colorClass: "text-ebots-green",
    bgClass: "bg-green-50 border-green-100",
    iconBg: "bg-green-50",
  },
];

const testimonials = [
  {
    quote:
      "E-bots transformed how we handle patient inquiries. Our front desk staff can now focus on in-person care instead of answering the same questions repeatedly.",
    name: "Dr. Amina Siddiqui",
    title: "Hospital Director, City Medical Center",
    initials: "AS",
    avatarClass: "bg-purple-100 text-purple-700",
  },
  {
    quote:
      "Since deploying E-bots on our restaurant pages, reservation confirmations have tripled and we never miss a WhatsApp message. Absolutely worth it!",
    name: "Omar Farooq",
    title: "Owner, Spice Garden Restaurant",
    initials: "OF",
    avatarClass: "bg-orange-100 text-orange-700",
  },
  {
    quote:
      "Our e-commerce customers love chatting in Roman Urdu — it feels personal and familiar. E-bots made this possible without any extra setup from our side.",
    name: "Zara Khan",
    title: "CEO, TrendCart Online Store",
    initials: "ZK",
    avatarClass: "bg-blue-100 text-blue-700",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-ebots-light-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`${stat.bgClass} border rounded-2xl p-6 flex items-center gap-4 card-hover`}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${stat.iconBg} flex items-center justify-center`}
                >
                  <Icon size={24} className={stat.colorClass} />
                </div>
                <div>
                  <div
                    className={`text-3xl font-bold font-poppins ${stat.colorClass}`}
                  >
                    {stat.value}
                  </div>
                  <div className="font-semibold text-ebots-navy text-sm">
                    {stat.label}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.description}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-poppins text-ebots-navy">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-card card-hover border border-border flex flex-col"
              data-ocid="testimonials.card"
            >
              <Quote size={24} className="text-primary/30 mb-4" />
              <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${t.avatarClass} font-bold text-sm flex items-center justify-center flex-shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-sm text-ebots-navy">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{t.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
