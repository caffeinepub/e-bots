import { ArrowRight, MessageCircle, Star } from "lucide-react";
import { motion } from "motion/react";

const whatsappMessages = [
  { text: "Hi! I need to know your menu.", type: "user" },
  {
    text: "Sure, Here is our latest menu 😊\n🍛 Chicken Biryani\n🥘 Mutton Karahi\n🍔 Crispy Burger\n🥗 Fresh Salad\n☕ Desi Chai",
    type: "bot",
  },
  { text: "What time do you open?", type: "user" },
  { text: "We're open 9 AM – 10 PM daily! Happy to help. 🙌", type: "bot" },
];

export default function DemoSection() {
  const handleScrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="demo" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 rounded-3xl p-8 md:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/10 text-white text-xs font-semibold rounded-full px-4 py-1.5 mb-6">
                <Star size={12} fill="currentColor" />
                Live Demo
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-poppins text-white mb-5 leading-tight">
                See E-bots
                <br />
                in Action
              </h2>
              <p className="text-blue-100 leading-relaxed mb-8">
                Watch how E-bots handles real customer conversations across
                WhatsApp, Facebook, and Instagram — in real-time, in both
                languages.
              </p>
              <button
                type="button"
                onClick={() => handleScrollTo("#contact")}
                className="inline-flex items-center gap-2 bg-white text-primary font-semibold rounded-full px-6 py-3 text-sm hover:bg-blue-50 transition-all hover:shadow-lg"
                data-ocid="demo.primary_button"
              >
                Schedule a Live Demo
                <ArrowRight size={16} />
              </button>
            </motion.div>

            {/* Right: phone mockup */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative w-64">
                <div className="bg-gray-900 rounded-[2.5rem] p-2 shadow-2xl">
                  <div className="bg-white rounded-[2rem] overflow-hidden">
                    {/* WhatsApp header */}
                    <div className="bg-[#075e54] px-4 py-3 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center">
                        <MessageCircle size={14} className="text-white" />
                      </div>
                      <div>
                        <div className="text-white text-xs font-semibold">
                          E-bots Assistant
                        </div>
                        <div className="text-green-300 text-[10px]">Online</div>
                      </div>
                    </div>
                    {/* Chat area */}
                    <div className="bg-[#ece5dd] p-3 min-h-[240px] flex flex-col gap-2">
                      {whatsappMessages.map((msg) => (
                        <motion.div
                          key={msg.text}
                          initial={{ opacity: 0, y: 6 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 }}
                          className={`flex ${
                            msg.type === "user"
                              ? "justify-end"
                              : "justify-start"
                          }`}
                        >
                          <div
                            className={`px-3 py-2 rounded-xl text-[11px] max-w-[80%] leading-relaxed whitespace-pre-line ${
                              msg.type === "user"
                                ? "bg-[#dcf8c6] text-gray-800 rounded-br-sm"
                                : "bg-white text-gray-800 rounded-bl-sm shadow-xs"
                            }`}
                          >
                            {msg.text}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    {/* Input bar */}
                    <div className="bg-[#f0f0f0] px-3 py-2 flex items-center gap-2">
                      <div className="flex-1 bg-white rounded-full px-3 py-1.5 text-[10px] text-gray-400">
                        Type a message...
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-16 h-1 bg-gray-700 rounded-full" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
