import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Mail, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useSubmitDemoRequest,
  useSubscribeNewsletter,
} from "../hooks/useQueries";

const nextSteps = [
  "We review your request within 24 hours",
  "Our team schedules a personalized demo call",
  "You see E-bots live with your actual use case",
  "We handle setup — you start responding instantly",
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    color: "bg-blue-600",
    initial: "in",
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    color: "bg-blue-700",
    initial: "f",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    color: "bg-gradient-to-br from-purple-500 to-pink-500",
    initial: "ig",
  },
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    industry: "",
    message: "",
  });
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const submitMutation = useSubmitDemoRequest();
  const newsletterMutation = useSubscribeNewsletter();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.company || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await submitMutation.mutateAsync(form);
      toast.success(
        "Demo request submitted! We'll be in touch within 24 hours.",
      );
      setForm({ name: "", email: "", company: "", industry: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    try {
      await newsletterMutation.mutateAsync(newsletterEmail);
      toast.success("Subscribed! Stay tuned for E-bots updates.");
      setNewsletterEmail("");
    } catch {
      toast.error("Subscription failed. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-ebots-light-bg">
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
            Contact
            <div className="w-8 h-px bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-poppins text-ebots-navy mb-4">
            Book a Demo
          </h2>
          <p className="text-base text-muted-foreground max-w-md mx-auto">
            Ready to see E-bots in action? Fill in your details and we'll set up
            a personalized demo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Demo request form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-card border border-border">
              <h3 className="text-xl font-bold font-poppins text-ebots-navy mb-6">
                Request a Demo
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="name"
                      className="text-sm font-medium text-foreground"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Ahmad Ali"
                      required
                      data-ocid="contact.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="email"
                      className="text-sm font-medium text-foreground"
                    >
                      Email <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      required
                      data-ocid="contact.input"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="company"
                    className="text-sm font-medium text-foreground"
                  >
                    Company Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your business name"
                    required
                    data-ocid="contact.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="industry"
                    className="text-sm font-medium text-foreground"
                  >
                    Industry
                  </Label>
                  <Select
                    value={form.industry}
                    onValueChange={(val) =>
                      setForm((prev) => ({ ...prev, industry: val }))
                    }
                  >
                    <SelectTrigger id="industry" data-ocid="contact.select">
                      <SelectValue placeholder="Select your industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hospital">
                        Hospital / Healthcare
                      </SelectItem>
                      <SelectItem value="restaurant">
                        Restaurant / F&B
                      </SelectItem>
                      <SelectItem value="ecommerce">
                        E-commerce / Retail
                      </SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="message"
                    className="text-sm font-medium text-foreground"
                  >
                    Message <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your business and what you're looking for..."
                    rows={4}
                    required
                    data-ocid="contact.textarea"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full justify-center py-3"
                  disabled={submitMutation.isPending}
                  data-ocid="contact.submit_button"
                >
                  {submitMutation.isPending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send Demo Request
                    </>
                  )}
                </button>
                {submitMutation.isSuccess && (
                  <p
                    className="text-sm text-ebots-green text-center font-medium"
                    data-ocid="contact.success_state"
                  >
                    ✓ Request received! We'll contact you soon.
                  </p>
                )}
              </form>
            </div>
          </motion.div>

          {/* Newsletter + info */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-gradient-to-br from-primary/5 to-ebots-purple/5 border border-primary/10 rounded-2xl p-6">
              <h3 className="text-lg font-bold font-poppins text-ebots-navy mb-4">
                What Happens Next?
              </h3>
              <ol className="space-y-3">
                {nextSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm">
                    <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-foreground">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Newsletter */}
            <div className="bg-white rounded-2xl p-6 shadow-card border border-border">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Mail size={18} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-ebots-navy">Newsletter</h3>
                  <p className="text-xs text-muted-foreground">
                    Stay updated on E-bots news & features
                  </p>
                </div>
              </div>
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <Input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1"
                  required
                  data-ocid="contact.input"
                />
                <button
                  type="submit"
                  className="btn-primary px-4 py-2 text-xs"
                  disabled={newsletterMutation.isPending}
                  data-ocid="contact.submit_button"
                >
                  {newsletterMutation.isPending ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </form>
              {newsletterMutation.isSuccess && (
                <p
                  className="text-xs text-ebots-green mt-2 font-medium"
                  data-ocid="contact.success_state"
                >
                  ✓ You're subscribed!
                </p>
              )}
            </div>

            {/* Social links */}
            <div className="bg-white rounded-2xl p-6 shadow-card border border-border">
              <h3 className="font-bold text-ebots-navy mb-4">Follow E-bots</h3>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-xl ${social.color} flex items-center justify-center text-white text-xs font-bold hover:opacity-90 transition-opacity`}
                    aria-label={social.name}
                    data-ocid="contact.link"
                  >
                    {social.initial}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
