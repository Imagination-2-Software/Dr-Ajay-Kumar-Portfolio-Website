"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import AdminShell from "@/components/admin/AdminShell";
import { ArrowRight } from "lucide-react";

interface DashboardStats {
  totalEnquiries: number;
  newEnquiries: number;
  totalAppointments: number;
  pendingAppointments: number;
  totalFeedback: number;
  totalContacts: number;
}

interface RecentEnquiry {
  id: string;
  name: string;
  phone: string;
  subject: string;
  status: string;
  created_at: string;
}

interface RecentAppointment {
  id: string;
  patient_name: string;
  hospital: string;
  preferred_date: string;
  status: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentEnquiries, setRecentEnquiries] = useState<RecentEnquiry[]>([]);
  const [recentAppointments, setRecentAppointments] = useState<RecentAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async (accessToken?: string) => {
    try {
      const authHeaders: HeadersInit = accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {};
      const [statsRes, enqRes, apptRes] = await Promise.all([
        fetch("/api/admin/stats", { headers: authHeaders }),
        fetch("/api/enquiries", { headers: authHeaders }),
        fetch("/api/appointments", { headers: authHeaders }),
      ]);

      if (statsRes.status === 401 || enqRes.status === 401) {
        setError(
          "Signed in, but your account is not authorized in public.admin_users yet."
        );
        return;
      }

      const [statsJson, enqJson, apptJson] = await Promise.all([
        statsRes.json(),
        enqRes.json(),
        apptRes.json(),
      ]);

      if (statsRes.ok) setStats(statsJson);
      if (enqJson?.data) setRecentEnquiries(enqJson.data.slice(0, 5));
      if (apptJson?.data) setRecentAppointments(apptJson.data.slice(0, 5));
    } catch {
      setError("Unable to load dashboard statistics.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    const supabase = createClient();
    let channel: ReturnType<typeof supabase.channel> | null = null;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace("/admin/login");
        return;
      }

      loadDashboard(session.access_token);

      channel = supabase
        .channel(`admin-dashboard-realtime-${Date.now()}`)
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "enquiries" },
          () => loadDashboard()
        )
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "appointments" },
          () => loadDashboard()
        )
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "feedback" },
          () => loadDashboard()
        )
        .subscribe();
    });

    return () => {
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [loadDashboard, router]);

  const statItems = [
    {
      label: "Total Enquiries",
      value: stats?.totalEnquiries ?? 0,
      href: "/admin/enquiries",
    },
    {
      label: "New Enquiries",
      value: stats?.newEnquiries ?? 0,
      href: "/admin/enquiries",
      highlight: true,
    },
    {
      label: "Total Appointments",
      value: stats?.totalAppointments ?? 0,
      href: "/admin/appointments",
    },
    {
      label: "Pending Requests",
      value: stats?.pendingAppointments ?? 0,
      href: "/admin/appointments",
      highlight: true,
    },
    {
      label: "Patient Reviews",
      value: stats?.totalFeedback ?? 0,
      href: "/admin/feedback",
    },
    {
      label: "Contact Submissions",
      value: stats?.totalContacts ?? 0,
      href: "/admin/contacts",
    },
  ];

  return (
    <AdminShell
      title="Dashboard Overview"
      subtitle="Real-time clinical enquiries, appointments, and patient feedback"
    >
      {error && (
        <p className="mb-6 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Statistics Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {statItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="border border-slate-200 bg-white p-4 transition-colors hover:border-[#14468c]"
          >
            <p className="text-xs font-medium text-slate-500">{item.label}</p>
            <p
              className={`mt-2 text-2xl font-bold ${
                item.highlight ? "text-[#0d7a72]" : "text-[#0a2240]"
              }`}
            >
              {loading ? "—" : item.value}
            </p>
          </Link>
        ))}
      </div>

      {/* Recent Tables */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Recent Enquiries */}
        <section className="border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-bold text-[#0a2240]">
              Recent Enquiries
            </h2>
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#14468c] hover:underline"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-2.5">Patient</th>
                  <th className="px-4 py-2.5">Subject</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentEnquiries.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-4 py-6 text-center text-xs text-slate-500">
                      {loading ? "Loading..." : "No enquiries yet."}
                    </td>
                  </tr>
                ) : (
                  recentEnquiries.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-[#0a2240]">{item.name}</p>
                        <p className="text-xs text-slate-500">{item.phone}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700">
                        {item.subject}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 capitalize">
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recent Appointments */}
        <section className="border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
            <h2 className="text-sm font-bold text-[#0a2240]">
              Recent Appointment Requests
            </h2>
            <Link
              href="/admin/appointments"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#14468c] hover:underline"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-2.5">Patient</th>
                  <th className="px-4 py-2.5">Date</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentAppointments.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-4 py-6 text-center text-xs text-slate-500">
                      {loading ? "Loading..." : "No appointment requests yet."}
                    </td>
                  </tr>
                ) : (
                  recentAppointments.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-[#0a2240]">
                          {item.patient_name}
                        </p>
                        <p className="truncate text-xs text-slate-500 max-w-[180px]">
                          {item.hospital}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700">
                        {item.preferred_date}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
