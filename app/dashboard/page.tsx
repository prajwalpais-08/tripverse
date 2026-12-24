
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Booking = {
  id: string;
  package_title: string;
  destination: string;
  travel_date: string | null;
  status: string;
};

export default function DashboardPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        router.push("/login");
        return;
      }

      setEmail(userData.user.email ?? "");

      const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Booking fetch error:", error.message);
      } else {
        setBookings(data ?? []);
      }

      setLoading(false);
    }

    loadDashboard();
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  if (loading) {
    return <p className="p-10">Loading dashboard...</p>;
  }

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-2xl bg-white p-8 shadow">
          <h1 className="text-3xl font-bold text-slate-900">
            Welcome to TripVerse!
          </h1>

          <p className="mt-3 text-slate-600">
            Logged in as: {email}
          </p>

          <button
            onClick={handleLogout}
            className="mt-5 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white"
          >
            Logout
          </button>
        </div>

        <section className="mt-8">
          <h2 className="mb-4 text-2xl font-bold text-slate-900">
            My Bookings
          </h2>

          {bookings.length === 0 ? (
            <div className="rounded-xl bg-white p-6 shadow">
              <p className="text-slate-600">
                You haven't booked any trips yet.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="rounded-xl bg-white p-6 shadow"
                >
                  <h3 className="text-xl font-bold">
                    {booking.package_title}
                  </h3>

                  <p className="mt-2 text-slate-600">
                    Destination: {booking.destination}
                  </p>

                  <p className="mt-1 text-slate-600">
                    Travel Date: {booking.travel_date || "Not selected"}
                  </p>

                  <p className="mt-2 font-semibold text-blue-600">
                    Status: {booking.status}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
