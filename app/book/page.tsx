
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function BookingPage() {
  const router = useRouter();

  const [destination, setDestination] = useState("Bali");
  const [travelDate, setTravelDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    // Set today's date in the browser after the component loads.
    const today = new Date();
    const localDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    setMinDate(localDate);

    async function checkUser() {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.push("/login");
        return;
      }

      setUserId(data.user.id);
    }

    checkUser();
  }, [router]);

  async function handleBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!userId) {
      setMessage("Please log in before booking.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.from("bookings").insert({
        user_id: userId,
        package_title: `${destination} Travel Package`,
        destination: destination,
        travel_date: travelDate,
        status: "pending",
      });

      if (error) throw error;

      setMessage("Your booking was submitted successfully!");
      setTravelDate("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Booking failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-12">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-lg">

        <Link href="/" className="text-2xl font-bold text-blue-600">
          TripVerse.
        </Link>

        <h1 className="mt-8 text-3xl font-bold text-slate-900">
          Book Your Trip
        </h1>

        <p className="mt-2 text-slate-600">
          Choose your destination and plan your next adventure.
        </p>

        <form onSubmit={handleBooking} className="mt-8 space-y-6">

          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Select Destination
            </label>

            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full rounded-lg border border-slate-300 p-3"
            >
              <option value="Bali">Bali, Indonesia</option>
              <option value="Manali">Manali, India</option>
              <option value="Maldives">Maldives</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Travel Date
            </label>

            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              min={minDate || undefined}
              required
              className="w-full rounded-lg border border-slate-300 p-3"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !userId}
            className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Confirm Booking"}
          </button>

        </form>

        {message && (
          <p className="mt-5 rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
            {message}
          </p>
        )}

        <Link
          href="/dashboard"
          className="mt-6 inline-block font-semibold text-blue-600 hover:underline"
        >
          View My Bookings →
        </Link>

      </div>
    </main>
  );
}
