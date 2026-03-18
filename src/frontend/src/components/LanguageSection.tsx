import { Languages, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const conversationPairs = [
  [
    {
      text: "Hello! Can you help me with my order?",
      lang: "English",
      type: "user",
    },
    {
      text: "Of course! Please share your order ID and I'll look it up right away.",
      lang: "English",
      type: "bot",
    },
  ],
  [
    {
      text: "Mera order kab aayega? Order #1023",
      lang: "Roman Urdu",
      type: "user",
    },
    {
      text: "Aap ka order #1023 kal subah 10 baje tak deliver ho jayega! 🚚",
      lang: "Roman Urdu",
      type: "bot",
    },
  ],
  [
    { text: "What are today's lunch specials?", lang: "English", type: "user" },
    {
      text: "Today we have Chicken Karahi and Biryani — both freshly prepared! 🍛",
      lang: "English",
      type: "bot",
    },
  ],
  [
    {
      text: "Doctor ki appointment kab milegi?",
      lang: "Roman Urdu",
      type: "user",
    },
    {
      text: "Dr. Ahmed kal 3 PM pe available hain. Kya aap confirm karna chahenge?",
      lang: "Roman Urdu",
      type: "bot",
    },
  ],
];

function LanguageBubble({
  msg,
  delay,
}: {
  msg: { text: string; lang: string; type: string };
  delay: number;
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay * 1000);
    return () => clearTimeout(t);
  }, [delay]);

  if (!visible) return null;
  const isBot = msg.type === "bot";
  const isUrdu = msg.lang === "Roman Urdu";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`flex items-end gap-2 ${isBot ? "justify-start" : "justify-end"}`}
    >
      {isBot && (
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
          <MessageCircle size={12} className="text-white" />
        </div>
      )}
      <div className="flex flex-col gap-0.5">
        <div
          className={`max-w-[90%] px-3 py-2 rounded-2xl text-xs leading-relaxed ${
            isBot
              ? "bg-white text-ebots-navy rounded-bl-sm shadow-xs"
              : `${isUrdu ? "bg-ebots-purple" : "bg-primary"} text-white rounded-br-sm`
          }`}
        >
          {msg.text}
        </div>
        <span
          className={`text-[10px] text-muted-foreground ${isBot ? "" : "text-right"}`}
        >
          {msg.lang}
        </span>
      </div>
    </motion.div>
  );
}

export default function LanguageSection() {
  const [pairIndex, setPairIndex] = useState(0);
  const [chatKey, setChatKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPairIndex((i) => (i + 1) % conversationPairs.length);
      setChatKey((k) => k + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentPair = conversationPairs[pairIndex];
  const isUrduPair = currentPair[0].lang === "Roman Urdu";

  return (
    <section id="language" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Chat demo */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all duration-300 ${
                    !isUrduPair
                      ? "bg-primary text-white"
                      : "bg-white/60 text-muted-foreground"
                  }`}
                >
                  EN English
                </div>
                <div
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all duration-300 ${
                    isUrduPair
                      ? "bg-ebots-purple text-white"
                      : "bg-white/60 text-muted-foreground"
                  }`}
                >
                  UR Roman Urdu
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-card min-h-[160px] flex flex-col gap-3">
                <div key={chatKey} className="flex flex-col gap-3">
                  {currentPair.map((msg, i) => (
                    <LanguageBubble
                      key={`${chatKey}-${msg.type}-${i}`}
                      msg={msg}
                      delay={i * 1.5}
                    />
                  ))}
                </div>
              </div>

              {/* Pagination dots */}
              <div className="flex justify-center gap-1.5 mt-4">
                {conversationPairs.map((pair, i) => (
                  <button
                    type="button"
                    key={pair[0].text.slice(0, 10)}
                    onClick={() => {
                      setPairIndex(i);
                      setChatKey((k) => k + 1);
                    }}
                    className={`h-1.5 rounded-full transition-all ${
                      i === pairIndex ? "bg-primary w-4" : "bg-border w-1.5"
                    }`}
                    aria-label={`Show conversation ${i + 1}`}
                    data-ocid="language.toggle"
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 text-ebots-purple text-xs font-semibold uppercase tracking-wider mb-4">
              <Languages size={14} />
              Language Support
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-poppins text-ebots-navy mb-5">
              Trained in English
              <br />
              <span className="gradient-text">and Roman Urdu</span>
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-6">
              Your customers can chat in the language they're most comfortable
              with. E-bots seamlessly switches between English and Roman Urdu,
              ensuring no customer is left without a clear, helpful response.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                <div className="text-2xl font-bold text-primary mb-1">EN</div>
                <div className="text-xs text-muted-foreground">
                  Full English support with natural conversation flow
                </div>
              </div>
              <div className="bg-purple-50 border border-purple-100 rounded-xl p-4">
                <div className="text-2xl font-bold text-ebots-purple mb-1">
                  UR
                </div>
                <div className="text-xs text-muted-foreground">
                  Roman Urdu for local customer comfort
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
