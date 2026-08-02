import { PricingSection } from "@/components/home/PricingSection";
import { MOCK_FAQS } from "@/data/mockData";

export default function PricingPage() {
  return (
    <div className="py-12 space-y-16">
      <PricingSection />

      {/* FAQ Accordion Section */}
      <div className="max-w-4xl mx-auto px-4 md:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFB100]">Support & Clarity</span>
          <h2 className="text-3xl font-black text-[var(--text-primary)]">Pricing FAQ</h2>
        </div>

        <div className="space-y-4">
          {MOCK_FAQS.map((faq, i) => (
            <div key={i} className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-2xl p-6 space-y-2">
              <h3 className="text-base font-bold text-[var(--text-primary)]">{faq.question}</h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
