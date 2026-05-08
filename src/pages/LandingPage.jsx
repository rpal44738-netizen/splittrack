import { useState } from "react";
import { Link } from "react-router-dom";

import { motion } from "framer-motion";
import { ChevronDown, CodeXml, MessageCircle, Briefcase, Mail } from "lucide-react";
import { Navbar } from "../components/landing/Navbar";
import { Hero } from "../components/landing/Hero";
import { Features } from "../components/landing/Features";
import { Pricing } from "../components/landing/Pricing";
import { APP_NAME } from "../constants/app";

const faqs = [
  {
    q: "How does the AI recurring detection work?",
    a: "Our system analyzes your transaction descriptions and frequencies over time. If it spots a pattern (e.g., a monthly subscription like Netflix or a weekly gym fee), it flags it and offers to automate future tracking and splitting for you.",
  },
  {
    q: "Can I use SplitTrack without connecting a bank account?",
    a: "Absolutely. Manual entry is fast and supported as a first-class feature. Bank sync via Plaid is an optional convenience for Pro users.",
  },
  {
    q: "How secure is my financial data?",
    a: "We use bank-grade AES-256 encryption for data at rest and TLS for data in transit. Your credentials are never stored directly on our servers, and we never sell your data to third parties.",
  },
  {
    q: "Does everyone in my group need an account to split a bill?",
    a: "No! You can add people to a group via their phone number or email. They'll receive a secure link to view the balance and settle, without needing to sign up for an account.",
  },
  {
    q: "Can I export my data?",
    a: "Yes, you own your data. You can export your expenses, groups, and reports to CSV, PDF, or Excel formats at any time from the settings menu.",
  }
];

const FAQItem = ({ q, a }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="surface mb-4 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center justify-between text-left hover:bg-[rgb(var(--bg-muted))/0.3] transition-colors"
      >
        <span className="font-semibold text-[rgb(var(--text))]">{q}</span>
        <ChevronDown className={`h-5 w-5 text-[rgb(var(--text-muted))] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="p-6 pt-0 text-[rgb(var(--text-muted))] leading-relaxed">
          {a}
        </div>
      </motion.div>
    </div>
  );
};

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--text))]">
      <Navbar />
      
      <main>
        <div id="home">
          <Hero />
        </div>

        <section id="how-it-works" className="py-24 border-y border-[rgb(var(--border))]">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-[rgb(var(--primary))] mb-4">How it works</h2>
              <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">Track. Split. Settle.</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
              {[
                { step: "01", title: "Add Expenses", desc: "Snap a photo of your receipt or type it in. We'll handle the categorization." },
                { step: "02", title: "Split Bills", desc: "Choose who shared the expense. Split by percentage, exact amount, or equally." },
                { step: "03", title: "Settle Up", desc: "See exactly who owes what. Settle with one tap via your favorite payment app." }
              ].map((s, i) => (
                <div key={i} className="relative">
                  <div className="text-6xl font-bold text-[rgb(var(--primary))/0.1] absolute -top-10 -left-4 font-mono">{s.step}</div>
                  <h4 className="text-xl font-bold mb-4 relative z-10">{s.title}</h4>
                  <p className="text-[rgb(var(--text-muted))] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Features />

        <section id="insights" className="py-24 bg-[rgb(var(--bg-elevated))] overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-[rgb(var(--primary))] mb-4">Insights</h2>
                <h3 className="text-4xl font-bold tracking-tight mb-6 sm:text-5xl">The numbers you avoid, made easy.</h3>
                <p className="text-lg text-[rgb(var(--text-muted))] mb-8 leading-relaxed">
                  Track spending trends, savings rate, and budget utilization across months. Compare any two periods. Get a Sunday-night summary you'll actually read.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { val: "24%", label: "avg savings rate" },
                    { val: "12mo", label: "historical trends" },
                    { val: "< 30s", label: "monthly review" },
                    { val: "8 cats", label: "category insights" }
                  ].map((stat, i) => (
                    <div key={i} className="surface p-4">
                      <p className="text-2xl font-bold font-mono">{stat.val}</p>
                      <p className="text-xs text-[rgb(var(--text-muted))] uppercase tracking-wider">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="surface p-2 rounded-2xl shadow-2xl rotate-3">
                  <div className="bg-[rgb(var(--bg))] rounded-xl p-6 h-[400px] flex flex-col">
                    <p className="font-bold mb-4">Monthly Spending</p>
                    <div className="flex-1 flex items-end gap-2">
                       {[40, 60, 45, 80, 55, 90, 70].map((h, i) => (
                          <div key={i} className="flex-1 bg-[rgb(var(--primary))] rounded-t-sm" style={{ height: `${h}%`, opacity: 0.3 + (i * 0.1) }} />
                       ))}
                    </div>
                  </div>
                </div>
                <div className="absolute -top-10 -right-10 surface p-4 shadow-xl -rotate-6 w-48">
                   <p className="text-xs text-[rgb(var(--text-muted))] mb-1">Top Category</p>
                   <p className="font-bold">Dining Out</p>
                   <p className="text-xs text-[rgb(var(--danger))] mt-1 font-mono">₹4,200 (↑ 12%)</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Pricing />

        <section id="faq" className="py-24 bg-[rgb(var(--bg-muted))/0.3]">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-[rgb(var(--primary))] mb-4">FAQ</h2>
              <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">Common questions</h3>
            </div>
            
            <div>
              {faqs.map((faq, i) => (
                <FAQItem key={i} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-16 border-t border-[rgb(var(--border))]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="h-8 w-8 rounded-lg bg-[rgb(var(--primary))] flex items-center justify-center font-bold text-[rgb(var(--primary-contrast))]">S</div>
                <span className="font-bold text-xl tracking-tight">{APP_NAME}</span>
              </Link>
              <p className="text-[rgb(var(--text-muted))] max-w-sm leading-relaxed mb-6">
                Personal and group expense tracking that respects your time and your privacy. Built for teams, roommates, and individuals who care about their money.
              </p>
              <div className="flex gap-4">
                <MessageCircle className="h-5 w-5 text-[rgb(var(--text-muted))] hover:text-[rgb(var(--primary))] cursor-pointer transition-colors" />
                <CodeXml className="h-5 w-5 text-[rgb(var(--text-muted))] hover:text-[rgb(var(--primary))] cursor-pointer transition-colors" />
                <Briefcase className="h-5 w-5 text-[rgb(var(--text-muted))] hover:text-[rgb(var(--primary))] cursor-pointer transition-colors" />
                <Mail className="h-5 w-5 text-[rgb(var(--text-muted))] hover:text-[rgb(var(--primary))] cursor-pointer transition-colors" />
              </div>
            </div>
            
            <div>
              <h5 className="font-bold mb-6">Product</h5>
              <ul className="space-y-4 text-sm text-[rgb(var(--text-muted))]">
                <li className="hover:text-[rgb(var(--text))] cursor-pointer">Features</li>
                <li className="hover:text-[rgb(var(--text))] cursor-pointer">Pricing</li>
                <li className="hover:text-[rgb(var(--text))] cursor-pointer">Changelog</li>
                <li className="hover:text-[rgb(var(--text))] cursor-pointer">Roadmap</li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold mb-6">Company</h5>
              <ul className="space-y-4 text-sm text-[rgb(var(--text-muted))]">
                <li className="hover:text-[rgb(var(--text))] cursor-pointer">About</li>
                <li className="hover:text-[rgb(var(--text))] cursor-pointer">Blog</li>
                <li className="hover:text-[rgb(var(--text))] cursor-pointer">Careers</li>
                <li className="hover:text-[rgb(var(--text))] cursor-pointer">Privacy</li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold mb-6">Resources</h5>
              <ul className="space-y-4 text-sm text-[rgb(var(--text-muted))]">
                <li className="hover:text-[rgb(var(--text))] cursor-pointer">Help Center</li>
                <li className="hover:text-[rgb(var(--text))] cursor-pointer">API Docs</li>
                <li className="hover:text-[rgb(var(--text))] cursor-pointer">Community</li>
                <li className="hover:text-[rgb(var(--text))] cursor-pointer">Status</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-[rgb(var(--border))] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[rgb(var(--text-muted))] font-mono">
            <span>© 2026 SplitTrack, Inc. All rights reserved.</span>
            <div className="flex gap-6">
               <span className="hover:text-[rgb(var(--text))] cursor-pointer">Privacy Policy</span>
               <span className="hover:text-[rgb(var(--text))] cursor-pointer">Terms of Service</span>
               <span className="hover:text-[rgb(var(--text))] cursor-pointer">Cookies</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
