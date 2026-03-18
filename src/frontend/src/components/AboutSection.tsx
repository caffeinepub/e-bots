import { Clock, Globe, Languages, Tag } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Globe,
    title: "Multi-Platform Sync",
    description:
      "Connect Facebook, Instagram, and WhatsApp in one unified dashboard.",
    colorClass: "text-primary bg-blue-50",
  },
  {
    icon: Tag,
    title: "Custom Bot Name",
    description: "Give your chatbot a name that reflects your brand identity.",
    colorClass: "text-ebots-purple bg-purple-50",
  },
  {
    icon: Languages,
    title: "Bilingual AI",
    description:
      "Trained in English and Roman Urdu to serve diverse customers.",
    colorClass: "text-ebots-cyan bg-cyan-50",
  },
  {
    icon: Clock,
    title: "Always Available",
    description: "24/7 instant responses — never miss a customer query again.",
    colorClass: "text-ebots-green bg-green-50",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-ebots-light-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <div className="w-8 h-px bg-primary" />
            About E-bots
            <div className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-poppins text-ebots-navy mb-5">
            Transform Your Operations
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            E-bots is built to help businesses manage customer queries across
            multiple Meta platforms with one intelligent assistant.
            Customizable, multilingual, and always available.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-card card-hover border border-border"
                data-ocid="about.card"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${feature.colorClass}`}
                >
                  <Icon size={22} />
                </div>
                <h3 className="font-semibold text-ebots-navy mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
