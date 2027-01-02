"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import AdminShell from "@/components/admin/AdminShell";
import { Loader2, Search } from "lucide-react";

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
  status: "pending" | "confirmed" | "cancelled";
  created_at: string;
}

export default function AdminAppointmentsPage() {
  const router = useRouter();
  const [rows, setRows] = useState<AppointmentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [updatingIds, setUpdatingIds] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const loadAppointments = useCallback(async (token: string) => {
    try {
      const res = await fetch("/api/appointments", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        setError(
          "Signed in, but your account is not authorized in public.admin_users yet."
        );
        return;
      }
      const json = await res.json();
      if (json?.data) setRows(json.data);
      else if (json?.error) setError(json.error);
    } catch {
      setError("Unable to load appointments.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace("/admin/login");
        return;
      }
      setAccessToken(session.access_token);
      loadAppointments(session.access_token);
    });
  }, [loadAppointments, router]);

  async function updateStatus(id: string, newStatus: AppointmentRow["status"]) {
    if (updatingIds.has(id)) return;

    setUpdatingIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });

    try {
      const headers: HeadersInit = {
        "Content-Type": "application/json",
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      };
      const res = await fetch("/api/appointments", {
        method: "PATCH",
        headers,
        cache: "no-store",
        body: JSON.stringify({ id, status: newStatus }),
      });

      const json = await res.json().catch(() => null);

      if (!res.ok || !json?.success) {
        setToast({
          type: "error",
          message: json?.error || "Failed to update appointment status.",
        });
        return;
      }

      const savedStatus = (json.appointment?.status ?? newStatus) as AppointmentRow["status"];
      setRows((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: savedStatus } : r))
      );

      const successMessage =
        savedStatus === "confirmed"
          ? "Appointment confirmed successfully."
          : savedStatus === "cancelled"
            ? "Appointment cancelled successfully."
            : "Appointment status updated to Pending.";

      setToast({ type: "success", message: successMessage });
    } catch {
      setToast({
        type: "error",
        message: "Network error while updating appointment status.",
      });
    } finally {
      setUpdatingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesSearch =
        !q ||
        r.patient_name.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        r.hospital.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "All" ||
        r.status.toLowerCase() === statusFilter.toLowerCase();
      return matchesSearch && matchesStatus;
    });
  }, [rows, search, statusFilter]);

  return (
    <AdminShell
      title="Appointments"
      subtitle="Manage patient appointment requests from Supabase"
    >
      {toast && (
        <div
          role="status"
          className={`mb-4 rounded border px-4 py-3 text-sm font-medium ${
            toast.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {toast.message}
        </div>
      )}

      {error && (
        <p className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="mb-5 flex flex-col gap-3 border border-slate-200 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by patient name, phone, or hospital..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded border border-slate-300 py-2 pr-3 pl-9 text-sm focus:border-[#14468c] focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded border border-slate-300 px-3 py-2 text-sm focus:border-[#14468c] focus:outline-none"
        >
          <option value="All">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
              <tr>
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Hospital</th>
                <th className="px-4 py-3">Date &amp; Time</th>
                <th className="px-4 py-3">Reason</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    Loading appointments...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    No appointments found.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#0a2240]">
                        {item.patient_name}
                      </p>
                      <p className="text-xs text-slate-500">{item.phone}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700">
                      {item.hospital}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700">
                      <div>{item.preferred_date}</div>
                      <div className="text-slate-400">{item.preferred_time}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700">
                      {item.reason}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <select
                          value={item.status.toLowerCase()}
                          disabled={updatingIds.has(item.id)}
                          onChange={(e) =>
                            updateStatus(
                              item.id,
                              e.target.value as AppointmentRow["status"]
                            )
                          }
                          className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        {updatingIds.has(item.id) && (
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#14468c]" />
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
