import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works",
  description: "Learn how to store your luggage with Lockey in 4 easy steps.",
};

const steps = [
  {
    number: "01",
    title: "Book Your Locker Online",
    desc: "Visit our website or use the app to select your preferred location, locker size (small, medium, or large), and your storage duration. Pay securely online and receive an instant confirmation with your access code.",
    icon: "📱",
  },
  {
    number: "02",
    title: "Arrive & Drop Off Your Bags",
    desc: "Head to our location with your confirmation. Use your unique access code to open your locker, place your bags inside, and lock up. The whole process takes less than 2 minutes.",
    icon: "🗄️",
  },
  {
    number: "03",
    title: "Explore the City Freely",
    desc: "Now you're free to explore! Visit attractions, shop, dine, and move around the city without carrying heavy luggage. Enjoy your day completely hands-free.",
    icon: "🗺️",
  },
  {
    number: "04",
    title: "Return & Collect Anytime",
    desc: "Come back whenever you're ready. Use your access code to retrieve your bags. Our lockers are accessible during opening hours and you can extend your booking if needed.",
    icon: "🎒",
  },
];

const faqs = [
  {
    q: "What locker sizes are available?",
    a: "We offer small (carry-on bags), medium (cabin luggage), and large (full-size suitcases) lockers.",
  },
  {
    q: "Can I extend my booking?",
    a: "Yes! You can extend your storage time online or by contacting us directly before your booking expires.",
  },
  {
    q: "Is my luggage insured?",
    a: "Yes, all stored items are covered by our insurance policy up to a specified value per locker.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="inline-block px-3 py-1 bg-orange-500/10 text-orange-400 text-xs font-semibold rounded-full border border-orange-500/20 mb-4">
          Simple Process
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
          How It Works
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Storing your luggage with Lockey is quick, easy, and secure. Follow these 4 simple steps.
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-6 mb-20">
        {steps.map((step, i) => (
          <div key={step.number} className="flex gap-6 bg-[#111111] border border-white/10 rounded-2xl p-6 md:p-8 hover:border-orange-500/30 transition-colors">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                {step.number}
              </div>
              {i < steps.length - 1 && (
                <div className="mx-auto w-px h-6 bg-orange-500/20 mt-2 ml-[23px]" />
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{step.icon}</span>
                <h2 className="text-white font-bold text-xl">{step.title}</h2>
              </div>
              <p className="text-gray-400 leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Mini FAQ */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Common Questions</h2>
        <div className="space-y-4">
          {faqs.map((f) => (
            <div key={f.q} className="bg-[#111111] border border-white/10 rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{f.q}</h3>
              <p className="text-gray-400 text-sm">{f.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 rounded-3xl p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-3">Ready to Get Started?</h2>
        <p className="text-orange-100 mb-6">Book your locker now — it only takes a minute.</p>
        <Link
          href="/pricing"
          className="inline-block px-8 py-3 bg-white text-orange-600 font-bold rounded-xl hover:bg-orange-50 transition-colors"
        >
          View Pricing & Book
        </Link>
      </div>
    </div>
  );
}
