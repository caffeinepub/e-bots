import { ArrowRight, MessageCircle, Play } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const chatMessages = [
  {
    id: 1,
    text: "Hello! How can I help you today? 👋",
    type: "bot",
    delay: 0.2,
  },
  { id: 2, text: "I need to know your menu options", type: "user", delay: 1.2 },
  {
    id: 3,
    text: "Aap ka order ready hai! 🎉 Order #1042",
    type: "bot",
    delay: 2.2,
  },
  { id: 4, text: "Mujhe delivery status chahiye", type: "user", delay: 3.2 },
  {
    id: 5,
    text: "Your delivery is arriving in 15 minutes! 🚀",
    type: "bot",
    delay: 4.2,
  },
];

function ChatBubble({
  text,
  type,
  delay,
}: { text: string; type: string; delay: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay * 1000);
    return () => clearTimeout(timer);
  }, [delay]);

  if (!visible) return null;

  const isBot = type === "bot";
  return (
    <motion.div
      initial={{ opacity: 0, x: isBot ? -12 : 12, y: 8 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
      className={`flex items-end gap-2 ${isBot ? "justify-start" : "justify-end"}`}
    >
      {isBot && (
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
          <MessageCircle size={14} className="text-white" />
        </div>
      )}
      <div
        className={`max-w-[80%] px-3.5 py-2 rounded-2xl text-sm leading-relaxed ${
          isBot
            ? "bg-white text-ebots-navy rounded-bl-sm shadow-card"
            : "bg-primary text-white rounded-br-sm"
        }`}
      >
        {text}
      </div>
    </motion.div>
  );
}

export default function HeroSection() {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setCycle((k) => k + 1), 7000);
    return () => clearInterval(interval);
  }, []);

  const handleScrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-blue-50 -z-10" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-50/40 to-transparent -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/8 text-primary border border-primary/20 rounded-full px-4 py-1.5 text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-ebots-green animate-pulse-soft" />
              Now available for early access
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold font-poppins text-ebots-navy leading-tight mb-6">
              E-bots: <span className="gradient-text">Your AI Chatbot,</span>
              <br />
              Your Name
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
              Engage customers instantly across{" "}
              <span className="font-semibold text-foreground">
                Facebook, Instagram,
              </span>{" "}
              and{" "}
              <span className="font-semibold text-foreground">WhatsApp</span> —
              in{" "}
              <span className="font-semibold text-foreground">
                English and Roman Urdu
              </span>
              .
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleScrollTo("#contact")}
                className="btn-primary text-sm px-6 py-3"
                data-ocid="hero.primary_button"
              >
                Book a Demo
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => handleScrollTo("#demo")}
                className="btn-outline text-sm px-6 py-3"
                data-ocid="hero.secondary_button"
              >
                <Play size={14} />
                Get Early Access
              </button>
            </div>

            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <span className="text-ebots-green font-semibold text-base">
                  3
                </span>
                <span>Platforms</span>
              </div>
              <div className="w-px h-4 bg-border" />
              <div className="flex items-center gap-1.5">
                <span className="text-primary font-semibold text-base">2</span>
                <span>Languages</span>
              </div>
              <div className="w-px h-4 bg-border" />
              <div className="flex items-center gap-1.5">
                <span className="text-ebots-purple font-semibold text-base">
                  24/7
                </span>
                <span>Available</span>
              </div>
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="hero-gradient-panel rounded-3xl p-6 relative overflow-hidden min-h-[400px]">
              <div className="flex items-center gap-2 mb-5">
                <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium shadow-sm">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  Facebook
                </div>
                <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium shadow-sm">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                  Instagram
                </div>
                <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium shadow-sm">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  WhatsApp
                </div>
              </div>

              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-card">
                <div className="flex items-center gap-2 pb-3 mb-3 border-b border-border">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <MessageCircle size={14} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-ebots-navy">
                      E-bots Assistant
                    </div>
                    <div className="text-[10px] text-ebots-green font-medium">
                      ● Online
                    </div>
                  </div>
                  <div className="ml-auto text-[10px] text-muted-foreground">
                    Meta Business
                  </div>
                </div>

                {/* Force remount chat bubbles each cycle via key */}
                <div key={cycle} className="flex flex-col gap-3">
                  {chatMessages.map((msg) => (
                    <ChatBubble
                      key={msg.id}
                      text={msg.text}
                      type={msg.type}
                      delay={msg.delay}
                    />
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 5.5 }}
                  className="flex items-center gap-2 mt-3"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <MessageCircle size={14} className="text-white" />
                  </div>
                  <div className="bg-white rounded-2xl rounded-bl-sm px-3.5 py-2.5 shadow-sm flex items-center gap-1">
                    <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                    <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                    <span className="typing-dot w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                  </div>
                </motion.div>
              </div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="absolute top-4 right-4 bg-gradient-to-br from-ebots-purple to-primary text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-blue-glow"
              >
                AI Powered
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
