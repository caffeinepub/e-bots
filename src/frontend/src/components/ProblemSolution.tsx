import { AlertTriangle, CheckCircle, XCircle, Zap } from "lucide-react";
import { motion } from "motion/react";

const problems = [
  "Switching between Facebook, Instagram & WhatsApp tabs constantly",
  "Missing customer messages during peak hours",
  "Inconsistent response quality across platforms",
  "Language barriers with local customers",
];

const solutions = [
  "Unified inbox — all platforms in one intelligent view",
  "Instant automated responses, 24/7 without delays",
  "Consistent, brand-aligned AI responses every time",
  "Bilingual support in English and Roman Urdu",
];

export default function ProblemSolution() {
  return (
    <section id="problem" className="py-20 md:py-28 bg-white">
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
            Why E-bots
            <div className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-poppins text-ebots-navy">
            The Problem &amp; The Solution
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-red-50 border border-red-100 rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                <AlertTriangle size={20} className="text-red-500" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-ebots-navy">
                  The Problem
                </h3>
                <p className="text-sm text-muted-foreground">
                  Manual query management
                </p>
              </div>
            </div>
            <ul className="space-y-3">
              {problems.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <XCircle
                    size={18}
                    className="text-red-400 mt-0.5 flex-shrink-0"
                  />
                  <span className="text-sm text-foreground">{p}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100 rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Zap size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-ebots-navy">
                  The E-bots Solution
                </h3>
                <p className="text-sm text-muted-foreground">
                  Automated &amp; intelligent
                </p>
              </div>
            </div>
            <ul className="space-y-3">
              {solutions.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <CheckCircle
                    size={18}
                    className="text-ebots-green mt-0.5 flex-shrink-0"
                  />
                  <span className="text-sm text-foreground">{s}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
