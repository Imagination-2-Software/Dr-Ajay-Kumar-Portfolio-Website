"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import AdminShell from "@/components/admin/AdminShell";

export default function AdminSettingsPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push("/admin/login");
        return;
      }
      setEmail(user.email ?? "");
      setUserId(user.id);
      setLoading(false);
    });
  }, [router]);

  async function handlePasswordUpdate(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    setError("");

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSaving(true);
    try {
      const supabase = createClient();
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });
      if (updateError) {
        setError(updateError.message);
      } else {
        setMessage("Password updated successfully.");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch {
      setError("Unable to update password.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminShell
      title="Profile & Account Settings"
      subtitle="Manage your administrator account and security"
    >
      <div className="max-w-2xl space-y-6">
        <section className="border border-slate-200 bg-white p-6">
          <h2 className="border-b border-slate-200 pb-3 text-sm font-bold text-[#0a2240]">
            Administrator Profile
          </h2>
          {loading ? (
            <p className="mt-4 text-sm text-slate-500">Loading profile...</p>
          ) : (
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-semibold text-slate-500 uppercase">
                  Email Address
                </dt>
                <dd className="mt-0.5 font-medium text-[#0a2240]">{email}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500 uppercase">
                  Admin User ID
                </dt>
                <dd className="mt-0.5 font-mono text-xs text-slate-600">
                  {userId}
                </dd>
              </div>
            </dl>
          )}
        </section>

        <section className="border border-slate-200 bg-white p-6">
          <h2 className="border-b border-slate-200 pb-3 text-sm font-bold text-[#0a2240]">
            Change Password
          </h2>
          {message && (
            <p className="mt-4 rounded border border-teal-200 bg-teal-50 px-3 py-2 text-sm text-teal-800">
              {message}
            </p>
          )}
          {error && (
            <p className="mt-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}
          <form onSubmit={handlePasswordUpdate} className="mt-4 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase">
                New Password
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="mt-1.5 w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-[#14468c] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1.5 w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-[#14468c] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="rounded bg-[#0a2240] px-4 py-2 text-sm font-semibold text-white hover:bg-[#14468c] disabled:opacity-60"
            >
              {saving ? "Updating..." : "Update Password"}
            </button>
          </form>
        </section>
      </div>
    </AdminShell>
  );
}
