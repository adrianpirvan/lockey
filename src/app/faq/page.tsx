"use client";

import { useState } from "react";

const faqs = [
  {
    category: "Booking",
    items: [
      {
        q: "How do I book a locker?",
        a: "You can book a locker directly on our website. Choose your location, locker size, and duration, then pay securely online. You'll receive a confirmation email with your unique access code.",
      },
      {
        q: "Can I book on the same day?",
        a: "Yes! Same-day bookings are available, subject to locker availability. We recommend booking in advance to guarantee your preferred size.",
      },
      {
        q: "Can I modify or cancel my booking?",
        a: "You can cancel or modify your booking up to 1 hour before your scheduled start time for a full refund. Contact us directly for any changes.",
      },
      {
        q: "Do I need to print anything?",
        a: "No printing needed. Simply show your access code on your phone or remember the code to access your locker.",
      },
    ],
  },
  {
    category: "Storage",
    items: [
      {
        q: "What can I store in a locker?",
        a: "You can store luggage, bags, backpacks, sports equipment, and similar personal belongings. We do not allow storage of valuables, perishables, illegal items, or hazardous materials.",
      },
      {
        q: "What locker sizes do you offer?",
        a: "We offer Small (fits backpacks and handbags), Medium (cabin luggage and medium suitcases), and Large (full-size suitcases and oversized bags).",
      },
      {
        q: "Is there a weight limit?",
        a: "Small lockers: up to 10 kg. Medium lockers: up to 20 kg. Large lockers: up to 32 kg.",
      },
      {
        q: "Can I store multiple bags in one locker?",
        a: "Yes, as long as all items fit comfortably in the locker and do not exceed the weight limit for that size.",
      },
    ],
  },
  {
    category: "Security & Insurance",
    items: [
      {
        q: "Is my luggage safe?",
        a: "Yes. All our locations are monitored by CCTV cameras. Lockers use secure electronic locks that can only be opened with your unique access code.",
      },
      {
        q: "Is my luggage insured?",
        a: "Yes. All stored items are covered by our insurance policy. Coverage details and limits are available in our Terms & Conditions.",
      },
      {
        q: "What happens if I lose my access code?",
        a: "Contact us immediately. We'll verify your identity and provide assistance to access your locker.",
      },
    ],
  },
  {
    category: "Payment",
    items: [
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit and debit cards (Visa, Mastercard, Amex), as well as Apple Pay and Google Pay.",
      },
      {
        q: "Are there any hidden fees?",
        a: "No hidden fees. The price you see is the price you pay. VAT is included in all displayed prices.",
      },
      {
        q: "Can I get a receipt?",
        a: "Yes, a receipt is automatically sent to your email address upon successful payment.",
      },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left gap-4"
      >
        <span className={`text-sm font-medium ${open ? "text-orange-400" : "text-white"}`}>{q}</span>
        <span className={`flex-shrink-0 w-5 h-5 rounded-full border flex items-center justify-center text-xs transition-colors ${open ? "border-orange-500 text-orange-500" : "border-white/20 text-gray-400"}`}>
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <p className="pb-4 text-gray-400 text-sm leading-relaxed pr-9">{a}</p>
      )}
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 md:py-24">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="inline-block px-3 py-1 bg-orange-500/10 text-orange-400 text-xs font-semibold rounded-full border border-orange-500/20 mb-4">
          FAQ
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-gray-400 text-lg max-w-lg mx-auto">
          Everything you need to know about using Lockey luggage storage.
        </p>
      </div>

      {/* FAQ sections */}
      <div className="space-y-8 mb-16">
        {faqs.map((section) => (
          <div key={section.category} className="bg-[#111111] border border-white/10 rounded-2xl p-6">
            <h2 className="text-orange-500 font-bold text-sm uppercase tracking-wider mb-4">
              {section.category}
            </h2>
            <div>
              {section.items.map((item) => (
                <FAQItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Still have questions */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 rounded-3xl p-8 text-center">
        <div className="text-3xl mb-3">💬</div>
        <h2 className="text-2xl font-bold text-white mb-3">Still Have Questions?</h2>
        <p className="text-orange-100 mb-6">Our support team is here to help you.</p>
        <a
          href="/contact"
          className="inline-block px-8 py-3 bg-white text-orange-600 font-bold rounded-xl hover:bg-orange-50 transition-colors"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
}
