"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface FeedbackRow {
  id: string;
  patient_name: string;
  message: string;
  rating: number;
  is_published: boolean;
  consent_verified: boolean;
  created_at: string;
}

export default function AdminFeedbackPage() {
  const router = useRouter();
  const [rows, setRows] = useState<FeedbackRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/feedback?all=true")
      .then((res) => {
        if (res.status === 401 || res.status === 403) {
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

  async function togglePublish(id: string, current: boolean) {
    const res = await fetch("/api/feedback", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, is_published: !current }),
    });
    if (res.ok) {
      setRows((prev) =>
        prev.map((r) =>
          r.id === id ? { ...r, is_published: !current } : r
        )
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
              href="/admin/feedback"
              className="text-[#0a2240] underline"
            >
              Feedback
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="font-serif-display text-3xl font-bold text-[#0a2240]">
          Patient Feedback
        </h1>

        {loading ? (
          <p className="mt-6 text-sm text-slate-500">Loading feedback...</p>
        ) : rows.length === 0 ? (
          <p className="mt-6 text-sm text-slate-600">No feedback records.</p>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Patient</th>
                  <th className="px-4 py-3">Rating</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Published</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {new Date(r.created_at).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#0a2240]">
                      {r.patient_name}
                    </td>
                    <td className="px-4 py-3">{r.rating} / 5</td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      {r.message}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => togglePublish(r.id, r.is_published)}
                        className={`rounded px-2.5 py-1 text-xs font-semibold ${
                          r.is_published
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {r.is_published ? "Published" : "Hidden"}
                      </button>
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
