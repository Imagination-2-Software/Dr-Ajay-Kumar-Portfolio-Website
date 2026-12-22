"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: "new" | "reviewed" | "resolved";
  created_at: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/enquiries")
      .then((res) => {
        if (res.status === 401) {
          router.push("/admin/login");
          return null;
        }
        return res.json();
      })
      .then((json) => {
        if (json?.data) setEnquiries(json.data);
        else if (json?.error) setError(json.error);
      })
      .catch(() => setError("Unable to load enquiries."))
      .finally(() => setLoading(false));
  }, [router]);

  async function updateStatus(id: string, status: Enquiry["status"]) {
    const res = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    }
  }

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="font-serif-display text-xl font-bold text-[#0a2240]">
              Admin Portal
            </span>
            <nav className="flex gap-4 text-sm font-medium">
              <Link href="/admin" className="text-[#0a2240] underline">
                Enquiries
              </Link>
              <Link
                href="/admin/feedback"
                className="text-slate-600 hover:text-[#0a2240]"
              >
                Feedback
              </Link>
            </nav>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="rounded-md border border-slate-300 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="font-serif-display text-3xl font-bold text-[#0a2240]">
          Submitted Enquiries
        </h1>

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {loading ? (
          <p className="mt-6 text-sm text-slate-500">Loading enquiries...</p>
        ) : enquiries.length === 0 ? (
          <p className="mt-6 text-sm text-slate-600">No enquiries found.</p>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Subject &amp; Message</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {enquiries.map((item) => (
                  <tr key={item.id} className="align-top">
                    <td className="px-4 py-3 whitespace-nowrap text-xs text-slate-500">
                      {new Date(item.created_at).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#0a2240]">
                      {item.name}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      <div>{item.phone}</div>
                      <div>{item.email}</div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-800">
                        {item.subject}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        {item.message}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={item.status}
                        onChange={(e) =>
                          updateStatus(
                            item.id,
                            e.target.value as Enquiry["status"]
                          )
                        }
                        className="rounded border border-slate-300 px-2 py-1 text-xs"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="resolved">Resolved</option>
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
