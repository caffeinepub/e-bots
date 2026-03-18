import {
  Palette,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";
import { motion } from "motion/react";

const botExamples = [
  {
    name: "MediAssist",
    industry: "Hospital",
    icon: Stethoscope,
    color: "from-purple-500 to-pink-500",
    bg: "bg-purple-50 border-purple-100",
    text: "text-purple-700",
    message: "Hello! I'm MediAssist. How can I help you today?",
  },
  {
    name: "TableBot",
    industry: "Restaurant",
    icon: UtensilsCrossed,
    color: "from-orange-500 to-amber-500",
    bg: "bg-orange-50 border-orange-100",
    text: "text-orange-700",
    message: "Welcome to La Bella! I'm TableBot — reserve your table now! 🍽️",
  },
  {
    name: "ShopHelper",
    industry: "E-commerce",
    icon: ShoppingBag,
    color: "from-blue-500 to-cyan-500",
    bg: "bg-blue-50 border-blue-100",
    text: "text-blue-700",
    message:
      "Hi! I'm ShopHelper. Track orders or find products — ask me anything!",
  },
];

export default function CustomizationSection() {
  return (
    <section id="customization" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-ebots-purple text-xs font-semibold uppercase tracking-wider mb-4">
              <Palette size={14} />
              Customization
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-poppins text-ebots-navy mb-5">
              Name Your Bot,
              <br />
              <span className="gradient-text">Make It Yours</span>
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-6">
              Every business is unique. That's why E-bots lets you give your
              chatbot a name that fits your brand — from friendly to
              professional. Your customers will interact with <em>your</em> bot,
              not a generic AI.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Sparkles size={15} className="text-primary" />
                </div>
                <span className="text-sm text-foreground font-medium">
                  Custom name for your chatbot persona
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-ebots-purple/10 flex items-center justify-center">
                  <Sparkles size={15} className="text-ebots-purple" />
                </div>
                <span className="text-sm text-foreground font-medium">
                  Brand-aligned tone & personality
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-ebots-green/10 flex items-center justify-center">
                  <Sparkles size={15} className="text-ebots-green" />
                </div>
                <span className="text-sm text-foreground font-medium">
                  Consistent identity across all Meta platforms
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: bot name cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            {botExamples.map((bot, i) => {
              const Icon = bot.icon;
              return (
                <motion.div
                  key={bot.name}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className={`${bot.bg} border rounded-2xl p-4 flex items-start gap-4`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${bot.color} flex items-center justify-center flex-shrink-0 shadow-sm`}
                  >
                    <Icon size={20} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`font-bold text-sm font-poppins ${bot.text}`}
                      >
                        {bot.name}
                      </span>
                      <span className="text-xs text-muted-foreground bg-white/60 rounded-full px-2 py-0.5">
                        {bot.industry}
                      </span>
                    </div>
                    <p className="text-xs text-foreground bg-white/70 rounded-xl px-3 py-2 leading-relaxed">
                      {bot.message}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
