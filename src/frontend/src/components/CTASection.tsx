import { ArrowRight, Calendar } from "lucide-react";
import { motion } from "motion/react";

export default function CTASection() {
  const handleScrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="cta" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ebots-navy via-blue-900 to-purple-900 p-10 md:p-16 text-center"
        >
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-primary/10" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 rounded-full bg-ebots-purple/10" />
          </div>

          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-medium rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-ebots-green animate-pulse" />
              Limited early access slots available
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-poppins text-white mb-5 leading-tight">
              Ready to transform customer
              <br className="hidden sm:block" /> engagement with E-bots?
            </h2>
            <p className="text-blue-100 text-base leading-relaxed max-w-xl mx-auto mb-10">
              Join businesses already using E-bots to delight customers across
              Meta platforms — in English and Roman Urdu.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => handleScrollTo("#contact")}
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold rounded-full px-8 py-3.5 text-sm hover:bg-ebots-blue transition-all hover:shadow-blue-glow"
                data-ocid="cta.primary_button"
              >
                Join Pilot Program
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => handleScrollTo("#contact")}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full px-8 py-3.5 text-sm transition-all border border-white/20"
                data-ocid="cta.secondary_button"
              >
                <Calendar size={15} />
                Schedule a Consultation
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
