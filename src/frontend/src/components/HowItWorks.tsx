import { Link2, PenTool, Rocket } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    icon: Link2,
    title: "Connect Your Meta Pages",
    description:
      "Link your Facebook, Instagram, and WhatsApp Business accounts in minutes with our guided setup wizard.",
    gradient: "from-blue-400 to-blue-600",
  },
  {
    icon: PenTool,
    title: "Customize Your Chatbot",
    description:
      "Name your bot, set its personality, and configure responses to match your brand voice perfectly.",
    gradient: "from-purple-400 to-purple-600",
  },
  {
    icon: Rocket,
    title: "Start Responding Instantly",
    description:
      "Go live and let E-bots handle customer queries in English and Roman Urdu across all platforms simultaneously.",
    gradient: "from-emerald-400 to-emerald-600",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-ebots-light-bg">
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
            Process
            <div className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-poppins text-ebots-navy mb-4">
            How It Works
          </h2>
          <p className="text-base text-muted-foreground max-w-lg mx-auto">
            Get up and running in three simple steps. No technical expertise
            required.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-12 left-[16.67%] right-[16.67%] h-px bg-gradient-to-r from-primary/30 via-ebots-purple/30 to-ebots-green/30" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex flex-col items-center text-center"
                  data-ocid="how-it-works.card"
                >
                  <div className="relative mb-6">
                    <div
                      className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-md`}
                    >
                      <Icon size={28} className="text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-ebots-navy text-white text-[10px] font-bold flex items-center justify-center">
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold font-poppins text-ebots-navy mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                    {step.description}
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
