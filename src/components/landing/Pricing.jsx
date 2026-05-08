import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "../ui/Button";

const plans = [
  {
    name: "Starter",
    price: "0",
    description: "For individuals tracking personal finance.",
    features: [
      "Up to 3 groups",
      "50 expenses/month",
      "Basic analytics",
      "CSV export",
      "1 user"
    ]
  },
  {
    name: "Pro",
    price: "499",
    popular: true,
    description: "For households and frequent splitters.",
    features: [
      "Unlimited groups & expenses",
      "Advanced analytics & reports",
      "Bank import (Plaid)",
      "PDF + Excel exports",
      "Recurring detection",
      "Multi-currency",
      "Priority support"
    ]
  },
  {
    name: "Business",
    price: "Custom",
    description: "For organizations and large teams.",
    features: [
      "Everything in Pro",
      "Custom user roles",
      "Team-wide budgets",
      "SAML / SSO support",
      "Dedicated account manager",
      "API access"
    ]
  }
];

export const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-[rgb(var(--primary))] mb-4">Pricing</h2>
          <h3 className="text-4xl font-bold tracking-tight text-[rgb(var(--text))] sm:text-5xl">
            Free for life. <br />
            <span className="text-[rgb(var(--text-muted))]">Pro when you need it.</span>
          </h3>

          <div className="mt-10 flex items-center justify-center gap-4">
            <span className={`text-sm ${!isAnnual ? 'text-[rgb(var(--text))] font-bold' : 'text-[rgb(var(--text-muted))]'}`}>Monthly</span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative h-6 w-12 rounded-full bg-[rgb(var(--border))] transition-colors focus:outline-none"
            >
              <motion.div 
                animate={{ x: isAnnual ? 24 : 4 }}
                className="h-4 w-4 rounded-full bg-[rgb(var(--primary))]"
              />
            </button>
            <span className={`text-sm ${isAnnual ? 'text-[rgb(var(--text))] font-bold' : 'text-[rgb(var(--text-muted))]'}`}>Yearly <span className="text-[rgb(var(--success))] text-xs font-mono ml-1">SAVE 20%</span></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <div 
              key={i}
              className={`surface relative p-8 flex flex-col ${plan.popular ? 'ring-2 ring-[rgb(var(--primary))] shadow-xl scale-105 z-10' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[rgb(var(--primary))] text-[rgb(var(--primary-contrast))] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h4 className="text-xl font-bold mb-2">{plan.name}</h4>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">₹{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-[rgb(var(--text-muted))] text-sm">/month</span>}
                </div>
                <p className="text-sm text-[rgb(var(--text-muted))] mt-4 leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <div className="flex-1">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-[rgb(var(--text-muted))]">
                      <Check className="h-5 w-5 text-[rgb(var(--success))] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Button 
                variant={plan.popular ? 'primary' : 'secondary'} 
                className={`w-full py-6 font-bold ${plan.popular ? 'btn-premium' : ''}`}
              >
                {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
