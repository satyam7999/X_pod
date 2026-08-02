"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MOCK_PRICING_PLANS } from "@/data/mockData";
import { Check, Sparkles, Zap } from "lucide-react";

export const PricingSection: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 md:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">
          Transparent Pricing
        </span>
        <h2 className="text-3xl md:text-5xl font-black text-[var(--text-primary)]">
          Simple Plans for Every Listener
        </h2>
        <p className="text-sm text-[var(--text-muted)]">
          Choose the tier that fits your audio habits. Upgrade or cancel anytime in 1 click.
        </p>

        {/* Monthly / Yearly Toggle */}
        <div className="pt-4 flex items-center justify-center gap-3">
          <span className={`text-xs font-semibold ${billingCycle === "monthly" ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]"}`}>
            Monthly Billing
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
            className="w-14 h-7 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] p-1 relative transition-colors"
          >
            <div
              className={`w-5 h-5 rounded-full bg-[#FFB100] shadow-md transition-transform ${
                billingCycle === "yearly" ? "translate-x-7" : "translate-x-0"
              }`}
            />
          </button>
          <span className={`text-xs font-semibold flex items-center gap-1.5 ${billingCycle === "yearly" ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]"}`}>
            Annual Billing <span className="px-2 py-0.5 rounded-full bg-[#25D366]/20 text-[#25D366] text-[10px] font-bold">Save 25%</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_PRICING_PLANS.map((plan) => {
          const price = billingCycle === "yearly" ? Math.round(plan.yearlyPrice / 12) : plan.monthlyPrice;

          return (
            <div
              key={plan.id}
              className={`bg-[var(--bg-secondary)] border rounded-3xl p-6 shadow-md flex flex-col justify-between relative ${
                plan.popular
                  ? "border-[#FFB100] ring-2 ring-[#FFB100]/20 shadow-2xl"
                  : "border-[var(--border-color)]"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#FFB100] text-[#111] text-[10px] font-black uppercase tracking-wider shadow">
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-extrabold text-[var(--text-primary)]">{plan.name}</h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1 min-h-[32px]">{plan.tagline}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-[var(--text-primary)]">${price}</span>
                  <span className="text-xs text-[var(--text-muted)]">/month</span>
                  {billingCycle === "yearly" && plan.yearlyPrice > 0 && (
                    <span className="text-[10px] text-[var(--text-muted)] block ml-1">
                      (${plan.yearlyPrice}/yr)
                    </span>
                  )}
                </div>

                <ul className="space-y-3 pt-4 border-t border-[var(--border-color)]">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
                      <Check className="w-4 h-4 text-[#FFB100] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  href="/membership"
                  className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center transition-all ${
                    plan.popular
                      ? "bg-[#FFB100] text-[#111111] hover:bg-[#ffbd1a] shadow-lg shadow-[#FFB100]/20"
                      : "bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[#FFB100]"
                  }`}
                >
                  {plan.ctaText}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
