import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Affordable luggage storage rates. Hourly and daily options available.",
};

const plans = [
  {
    size: "Small",
    icon: "👜",
    desc: "Backpacks, handbags, small day bags",
    hourly: "2",
    daily: "8",
    features: ["Up to 10 kg", "Backpacks & handbags", "Carry-on friendly"],
    highlight: false,
  },
  {
    size: "Medium",
    icon: "🧳",
    desc: "Cabin luggage, medium suitcases",
    hourly: "3",
    daily: "12",
    features: ["Up to 20 kg", "Cabin luggage", "Medium suitcases"],
    highlight: true,
  },
  {
    size: "Large",
    icon: "🗃️",
    desc: "Full-size suitcases, oversized bags",
    hourly: "4",
    daily: "15",
    features: ["Up to 32 kg", "Full-size suitcases", "Oversized items"],
    highlight: false,
  },
];

const extras = [
  { label: "Extra hour", price: "Same hourly rate" },
  { label: "Overnight storage", price: "1.5× daily rate" },
  { label: "Multi-day discount", price: "10% off per extra day" },
];

export default function PricingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="inline-block px-3 py-1 bg-orange-500/10 text-orange-400 text-xs font-semibold rounded-full border border-orange-500/20 mb-4">
          Transparent Pricing
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
          Simple, Affordable Rates
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          No hidden fees. Pay only for the time you need. All prices in EUR.
        </p>
      </div>

      {/* Pricing cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {plans.map((plan) => (
          <div
            key={plan.size}
            className={`relative rounded-2xl border p-6 flex flex-col ${
              plan.highlight
                ? "bg-orange-500/10 border-orange-500 ring-1 ring-orange-500/50"
                : "bg-[#111111] border-white/10 hover:border-orange-500/30"
            } transition-colors`}
          >
            {plan.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                Most Popular
              </span>
            )}
            <div className="text-4xl mb-3">{plan.icon}</div>
            <h2 className="text-white font-bold text-xl mb-1">{plan.size}</h2>
            <p className="text-gray-400 text-sm mb-5">{plan.desc}</p>

            <div className="flex items-end gap-1 mb-1">
              <span className="text-3xl font-extrabold text-white">€{plan.hourly}</span>
              <span className="text-gray-400 text-sm mb-1">/hour</span>
            </div>
            <div className="text-orange-400 font-semibold text-lg mb-5">
              €{plan.daily} <span className="text-gray-400 font-normal text-sm">/day</span>
            </div>

            <ul className="space-y-2 mb-6 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                  <span className="text-orange-500">✓</span> {f}
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className={`block text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                plan.highlight
                  ? "bg-orange-500 hover:bg-orange-600 text-white"
                  : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
              }`}
            >
              Book This Size
            </Link>
          </div>
        ))}
      </div>

      {/* Extras */}
      <div className="bg-[#111111] border border-white/10 rounded-2xl p-6 mb-16">
        <h2 className="text-white font-bold text-xl mb-5">Additional Options</h2>
        <div className="space-y-3">
          {extras.map((e) => (
            <div key={e.label} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
              <span className="text-gray-300 text-sm">{e.label}</span>
              <span className="text-orange-400 font-medium text-sm">{e.price}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Guarantee */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16 text-center">
        {[
          { icon: "🔒", label: "Insured Storage" },
          { icon: "🚫", label: "No Hidden Fees" },
          { icon: "💳", label: "Secure Payment" },
        ].map((g) => (
          <div key={g.label} className="bg-[#111111] border border-white/10 rounded-xl p-5">
            <div className="text-2xl mb-2">{g.icon}</div>
            <span className="text-white text-sm font-medium">{g.label}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 rounded-3xl p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-3">Any Questions About Pricing?</h2>
        <p className="text-orange-100 mb-6">Our team is happy to help you choose the right option.</p>
        <Link
          href="/contact"
          className="inline-block px-8 py-3 bg-white text-orange-600 font-bold rounded-xl hover:bg-orange-50 transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
