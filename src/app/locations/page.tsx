import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Locations",
  description: "Find Lockey luggage storage locations near you.",
};

const locations = [
  {
    id: 1,
    name: "City Centre — Main Square",
    address: "Main Square 1, Your City",
    hours: "Mon–Sun: 8:00 – 22:00",
    lockers: "40 lockers available",
    tags: ["Central", "Near Metro"],
    mapUrl: "#",
  },
  {
    id: 2,
    name: "Train Station",
    address: "Station Square 5, Your City",
    hours: "Mon–Sun: 7:00 – 23:00",
    lockers: "60 lockers available",
    tags: ["Train Station", "24/7 Access"],
    mapUrl: "#",
  },
  {
    id: 3,
    name: "Old Town",
    address: "Heritage Street 12, Your City",
    hours: "Mon–Sun: 9:00 – 21:00",
    lockers: "25 lockers available",
    tags: ["Historic District", "Near Attractions"],
    mapUrl: "#",
  },
];

export default function LocationsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="inline-block px-3 py-1 bg-orange-500/10 text-orange-400 text-xs font-semibold rounded-full border border-orange-500/20 mb-4">
          Find Us
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
          Our Locations
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Strategically located near the city's top attractions, transport hubs, and city centre.
        </p>
      </div>

      {/* Map placeholder */}
      <div className="bg-[#111111] border border-white/10 rounded-2xl overflow-hidden mb-12">
        <div className="h-48 md:h-64 bg-gradient-to-br from-[#1a1a1a] to-[#111111] flex items-center justify-center">
          <div className="text-center text-gray-500">
            <div className="text-4xl mb-3">🗺️</div>
            <p className="text-sm">Interactive map coming soon</p>
            <p className="text-xs mt-1">Locations marked on Your City map</p>
          </div>
        </div>
      </div>

      {/* Location cards */}
      <div className="space-y-4 mb-16">
        {locations.map((loc) => (
          <div
            key={loc.id}
            className="bg-[#111111] border border-white/10 rounded-2xl p-6 hover:border-orange-500/30 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">📍</span>
                  <h2 className="text-white font-bold text-lg">{loc.name}</h2>
                </div>
                <p className="text-gray-400 text-sm mb-3 pl-7">{loc.address}</p>
                <div className="pl-7 space-y-1">
                  <p className="text-gray-400 text-sm flex items-center gap-2">
                    <span className="text-orange-500">⏰</span> {loc.hours}
                  </p>
                  <p className="text-gray-400 text-sm flex items-center gap-2">
                    <span className="text-orange-500">🗄️</span> {loc.lockers}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-4 pl-7">
                  {loc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-orange-500/10 text-orange-400 text-xs rounded-md border border-orange-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex sm:flex-col gap-2 sm:items-end">
                <Link
                  href={loc.mapUrl}
                  className="flex-1 sm:flex-none text-center px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-lg border border-white/10 transition-colors"
                >
                  View Map
                </Link>
                <Link
                  href="/pricing"
                  className="flex-1 sm:flex-none text-center px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  Book Here
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Coming soon */}
      <div className="bg-[#111111] border border-white/10 rounded-2xl p-8 text-center mb-12">
        <div className="text-3xl mb-3">🏗️</div>
        <h2 className="text-white font-bold text-xl mb-2">More Locations Coming Soon</h2>
        <p className="text-gray-400 text-sm max-w-sm mx-auto">
          We're expanding! Sign up to be notified when a new Lockey location opens near you.
        </p>
        <Link
          href="/contact"
          className="inline-block mt-5 px-6 py-2 bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 text-sm font-semibold rounded-lg border border-orange-500/20 transition-colors"
        >
          Get Notified
        </Link>
      </div>
    </div>
  );
}
