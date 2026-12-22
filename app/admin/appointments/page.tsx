"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface AppointmentRow {
  id: string;
  patient_name: string;
  phone: string;
  email: string | null;
  hospital: string;
  preferred_date: string;
  preferred_time: string;
  reason: string;
  message: string | null;
  status: "Pending" | "Confirmed" | "Cancelled";
  created_at: string;
}

export default function AdminAppointmentsPage() {
  const router = useRouter();
  const [rows, setRows] = useState<AppointmentRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/appointments")
      .then((res) => {
        if (res.status === 401) {
          router.push("/admin/login");
          return null;
        }
        return res.json();
      })
      .then((json) => {
        if (json?.data) setRows(json.data);
      })
      .finally(() => setLoading(false));
  }, [router]);

  async function updateStatus(id: string, status: AppointmentRow["status"]) {
    const res = await fetch("/api/appointments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setRows((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
    }
  }

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
          <span className="font-serif-display text-xl font-bold text-[#0a2240]">
            Admin Portal
          </span>
          <nav className="flex gap-4 text-sm font-medium">
            <Link href="/admin" className="text-slate-600 hover:text-[#0a2240]">
              Enquiries
            </Link>
            <Link
              href="/admin/appointments"
              className="text-[#0a2240] underline"
            >
              Appointments
            </Link>
            <Link
              href="/admin/feedback"
              className="text-slate-600 hover:text-[#0a2240]"
            >
              Feedback
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="font-serif-display text-3xl font-bold text-[#0a2240]">
          Appointment Requests
        </h1>

        {loading ? (
          <p className="mt-6 text-sm text-slate-500">Loading appointments...</p>
        ) : rows.length === 0 ? (
          <p className="mt-6 text-sm text-slate-600">
            No appointment requests found.
          </p>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-3">Patient</th>
                  <th className="px-4 py-3">Hospital</th>
                  <th className="px-4 py-3">Date &amp; Time</th>
                  <th className="px-4 py-3">Reason</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rows.map((r) => (
                  <tr key={r.id} className="align-top">
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#0a2240]">
                        {r.patient_name}
                      </p>
                      <p className="text-xs text-slate-500">{r.phone}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700">
                      {r.hospital}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700">
                      <div>{r.preferred_date}</div>
                      <div className="text-slate-500">{r.preferred_time}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700">
                      <p className="font-medium">{r.reason}</p>
                      {r.message && (
                        <p className="mt-1 text-slate-500">{r.message}</p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={r.status}
                        onChange={(e) =>
                          updateStatus(
                            r.id,
                            e.target.value as AppointmentRow["status"]
                          )
                        }
                        className="rounded border border-slate-300 px-2 py-1 text-xs"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
