import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Lockey team.",
};

const contactInfo = [
  {
    icon: "📍",
    label: "Address",
    value: "Main Square 1, Your City",
  },
  {
    icon: "📞",
    label: "Phone",
    value: "+00 000 000 000",
  },
  {
    icon: "✉️",
    label: "Email",
    value: "hello@lockey.com",
  },
  {
    icon: "⏰",
    label: "Support Hours",
    value: "Monday – Sunday, 8:00 – 22:00",
  },
];

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="inline-block px-3 py-1 bg-orange-500/10 text-orange-400 text-xs font-semibold rounded-full border border-orange-500/20 mb-4">
          Get In Touch
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
          Contact Us
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Have a question or need help? We're here for you. Reach out and we'll get back to you as soon as possible.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact form */}
        <div className="bg-[#111111] border border-white/10 rounded-2xl p-6 md:p-8">
          <h2 className="text-white font-bold text-xl mb-6">Send Us a Message</h2>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-orange-500 focus:bg-white/8 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1.5">
                Subject
              </label>
              <select
                id="subject"
                name="subject"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-gray-300 text-sm focus:outline-none focus:border-orange-500 transition-colors"
              >
                <option value="" className="bg-[#111111]">Select a topic</option>
                <option value="booking" className="bg-[#111111]">Booking inquiry</option>
                <option value="support" className="bg-[#111111]">Technical support</option>
                <option value="payment" className="bg-[#111111]">Payment issue</option>
                <option value="feedback" className="bg-[#111111]">Feedback</option>
                <option value="other" className="bg-[#111111]">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell us how we can help..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-orange-500 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl text-sm transition-colors active:scale-95"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact info + map */}
        <div className="flex flex-col gap-6">
          <div className="bg-[#111111] border border-white/10 rounded-2xl p-6">
            <h2 className="text-white font-bold text-xl mb-5">Contact Information</h2>
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{info.icon}</span>
                  <div>
                    <p className="text-gray-500 text-xs font-medium uppercase tracking-wide mb-0.5">
                      {info.label}
                    </p>
                    <p className="text-white text-sm">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="bg-[#111111] border border-white/10 rounded-2xl overflow-hidden flex-1">
            <div className="h-40 bg-gradient-to-br from-[#1a1a1a] to-[#111111] flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-3xl mb-2">🗺️</div>
                <p className="text-xs">Map coming soon</p>
              </div>
            </div>
            <div className="p-4">
              <p className="text-gray-400 text-sm">
                📍 Main Square 1, Your City
              </p>
              <a
                href="#"
                className="inline-flex items-center mt-3 text-orange-400 hover:text-orange-300 text-sm font-medium transition-colors"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>

          {/* Social */}
          <div className="bg-[#111111] border border-white/10 rounded-2xl p-6">
            <h3 className="text-white font-semibold text-sm mb-4">Follow Us</h3>
            <div className="flex gap-3">
              {["Instagram", "Facebook", "TikTok"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="flex-1 text-center py-2 bg-white/5 hover:bg-orange-500/10 hover:text-orange-400 text-gray-400 text-xs font-medium rounded-lg border border-white/10 hover:border-orange-500/30 transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
