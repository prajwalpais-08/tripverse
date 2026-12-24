
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Search,
  Star,
  CalendarDays,
} from "lucide-react";

import {
  sanityClient,
  destinationQuery,
  packageQuery,
} from "@/lib/sanity";

export const instant = false;

type Destination = {
  _id: string;
  name: string;
  country?: string;
  description?: string;
  image?: string;
  price?: number;
};

type TravelPackage = {
  _id: string;
  title: string;
  price?: number;
  duration?: string;
  description?: string;
  image?: string;
  destination?: string;
};

export default async function Home() {
  const [destinations, packages] = await Promise.all([
    sanityClient.fetch<Destination[]>(destinationQuery),
    sanityClient.fetch<TravelPackage[]>(packageQuery),
  ]);

  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-16 py-5 border-b">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          TripVerse.
        </Link>

        <div className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="/">Home</Link>
          <Link href="/destinations">Destinations</Link>
          <Link href="/packages">Packages</Link>
          <Link href="/dashboard">My Trips</Link>
        </div>

        <Link
          href="/login"
          className="rounded-full bg-blue-600 px-6 py-2.5 text-white text-sm"
        >
          Login
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative mx-4 md:mx-12 mt-8 rounded-3xl overflow-hidden min-h-[480px] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg,rgba(0,0,0,.75),rgba(0,0,0,.15)),url(https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600)",
          }}
        />

        <div className="relative z-10 max-w-2xl px-8 md:px-16 py-16 text-white">
          <p className="text-sm uppercase tracking-[3px] mb-5 text-blue-200">
            Discover the world with TripVerse
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Your next adventure starts here.
          </h1>

          <p className="mt-5 text-slate-200">
            Explore beautiful destinations and create unforgettable
            travel experiences.
          </p>

          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 mt-8 bg-blue-600 px-7 py-3 rounded-full font-semibold"
          >
            Explore destinations <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Search */}
      <section className="relative z-20 mx-auto max-w-5xl px-4 -mt-8">
        <div className="bg-white rounded-2xl shadow-xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <MapPin className="text-blue-600" />
            <div>
              <p className="text-xs text-slate-400">Location</p>
              <p className="font-semibold">Where to go?</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <CalendarDays className="text-blue-600" />
            <div>
              <p className="text-xs text-slate-400">Travel date</p>
              <p className="font-semibold">Choose your date</p>
            </div>
          </div>

          <Link
            href="/destinations"
            className="bg-blue-600 text-white rounded-xl flex items-center justify-center gap-2 py-3"
          >
            <Search size={18} /> Explore trips
          </Link>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="px-6 md:px-16 py-20">
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-blue-600 font-semibold text-sm">
              EXPLORE PLACES
            </p>
            <h2 className="text-3xl font-bold mt-2">
              Popular destinations
            </h2>
          </div>

          <Link href="/destinations" className="text-blue-600 text-sm">
            View all →
          </Link>
        </div>

        {destinations.length === 0 ? (
          <p className="text-slate-500">
            No destinations found. Add destinations in Sanity Studio.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {destinations.map((destination) => (
              <Link
                key={destination._id}
                href={`/book?destination=${encodeURIComponent(destination.name)}`}
                className="group block rounded-2xl overflow-hidden border hover:shadow-xl transition"
              >
                <div className="h-64 overflow-hidden">
                  {destination.image ? (
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="h-full w-full bg-slate-200 flex items-center justify-center text-slate-500">
                      No image available
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="text-xl font-bold group-hover:text-blue-600">
                        {destination.name}
                      </h3>

                      <p className="text-sm text-slate-500 mt-1">
                        {destination.country || "Explore destination"}
                      </p>
                    </div>

                    <Star className="text-yellow-500" />
                  </div>

                  <div className="mt-5 flex justify-between items-center">
                    <p className="text-sm text-slate-500">
                      Starting from{" "}
                      <span className="font-bold text-slate-900">
                        {destination.price != null
                          ? `₹${destination.price.toLocaleString("en-IN")}`
                          : "See packages"}
                      </span>
                    </p>

                    <ArrowRight className="text-blue-600" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Travel Packages */}
      <section className="bg-slate-50 px-6 md:px-16 py-20">
        <p className="text-sm font-semibold text-blue-600">
          HANDPICKED EXPERIENCES
        </p>

        <h2 className="text-3xl font-bold mt-2 mb-8">
          Explore our travel packages
        </h2>

        {packages.length === 0 ? (
          <p className="text-slate-500">
            No packages found. Add travel packages in Sanity Studio.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {packages.map((pkg) => (
              <div
                key={pkg._id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition"
              >
                <div className="h-56 bg-slate-200">
                  {pkg.image && (
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                <div className="p-6">
                  <p className="text-sm text-blue-600 font-semibold">
                    {pkg.destination || "Explore destination"}
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    {pkg.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {pkg.description ||
                      "Discover an unforgettable experience."}
                  </p>

                  <p className="mt-3 text-sm text-slate-500">
                    {pkg.duration || "Flexible duration"}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xl font-bold">
                      {pkg.price != null
                        ? `₹${pkg.price.toLocaleString("en-IN")}`
                        : "Contact us"}
                    </span>

                    <Link
                      href={`/book?destination=${encodeURIComponent(pkg.destination || "")}`}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
                    >
                      Book now <ArrowRight className="inline" size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white px-8 md:px-16 py-10">
        <h2 className="text-2xl font-bold text-blue-400">
          TripVerse.
        </h2>

        <p className="text-slate-400 mt-3">
          Explore more. Travel better. Create memories.
        </p>

        <p className="text-slate-500 text-sm mt-8">
          © 2026 TripVerse. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
