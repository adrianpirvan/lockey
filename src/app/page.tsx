import Link from "next/link";

const features = [
  {
    icon: "🔒",
    title: "Safe & Secure",
    desc: "24/7 monitored lockers with secure locks and insurance coverage.",
  },
  {
    icon: "⚡",
    title: "Quick & Easy",
    desc: "Book online in seconds. Drop off your bags in under 2 minutes.",
  },
  {
    icon: "📍",
    title: "Central Locations",
    desc: "Conveniently located near top tourist attractions and transport hubs.",
  },
  {
    icon: "💳",
    title: "Flexible Pricing",
    desc: "Hourly or daily rates. Pay only for the time you need.",
  },
];

const steps = [
  { number: "01", title: "Book Online", desc: "Choose your locker size and duration." },
  { number: "02", title: "Drop Your Bags", desc: "Arrive at the location and store your luggage." },
  { number: "03", title: "Explore Freely", desc: "Discover the city hands-free and stress-free." },
  { number: "04", title: "Pick Up Anytime", desc: "Return and collect your bags at any time." },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-b from-[#111111] to-[#0a0a0a] px-4 py-20 md:py-32 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(249,115,22,0.15),_transparent_60%)] pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block px-3 py-1 bg-orange-500/10 text-orange-400 text-xs font-semibold rounded-full border border-orange-500/20 mb-6">
            Luggage Storage Made Simple
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            Store Your Bags,{" "}
            <span className="text-orange-500">Explore Freely</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto mb-10">
            Secure luggage lockers in the heart of the city. Book online, drop off your bags, and enjoy your day without the weight.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/pricing"
              className="w-full sm:w-auto px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl text-lg transition-all active:scale-95"
            >
              Book a Locker
            </Link>
            <Link
              href="/how-it-works"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl text-lg border border-white/10 transition-all"
            >
              How It Works
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <span>✅ Insured luggage</span>
            <span>✅ Open 7 days a week</span>
            <span>✅ No hidden fees</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-16 md:py-24 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-3">
            Why Choose Lockey?
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            We make luggage storage simple, safe, and affordable for every traveller.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-[#111111] border border-white/10 rounded-2xl p-6 hover:border-orange-500/30 transition-colors group"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works (mini) */}
      <section className="px-4 py-16 md:py-24 bg-[#111111]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-3">
              Ready in 4 Simple Steps
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.number} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-5 left-1/2 w-full h-px bg-orange-500/30" />
                )}
                <div className="relative inline-flex items-center justify-center w-10 h-10 bg-orange-500 text-white font-bold rounded-full text-sm mb-4">
                  {s.number}
                </div>
                <h3 className="text-white font-semibold mb-2">{s.title}</h3>
                <p className="text-gray-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/how-it-works"
              className="inline-flex items-center text-orange-400 hover:text-orange-300 font-medium text-sm transition-colors"
            >
              Learn more about how it works →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-4 py-16 md:py-24 max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-orange-600 to-orange-500 rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
            Ready to Explore Hands-Free?
          </h2>
          <p className="text-orange-100 mb-8 max-w-md mx-auto">
            Book your locker now and discover the city without the burden of heavy bags.
          </p>
          <Link
            href="/pricing"
            className="inline-block px-8 py-4 bg-white text-orange-600 font-bold rounded-xl text-lg hover:bg-orange-50 transition-colors active:scale-95"
          >
            See Prices & Book
          </Link>
        </div>
      </section>
    </div>
  );
}
