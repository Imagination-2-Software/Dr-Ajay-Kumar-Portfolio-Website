"use client";

import { useState, type FormEvent } from "react";
import { Calendar, CheckCircle2, AlertCircle } from "lucide-react";

const HOSPITALS = [
  {
    name: "Chakrapadi Cancer & Multispeciality Hospital Pvt. Ltd.",
    days: "Monday, Tuesday, Friday, Saturday",
  },
  {
    name: "Saraswati Hospital and Cancer Centre",
    days: "Sunday, Wednesday",
  },
  {
    name: "Chandrawati Devi Chikitsalay & Cancer Centre",
    days: "Thursday",
  },
];

export default function AppointmentForm() {
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    patient_name: "",
    phone: "",
    email: "",
    hospital: HOSPITALS[0].name,
    preferred_date: "",
    preferred_time: "",
    reason: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus(null);

    const cleanedPhone = form.phone.replace(/\D/g, "");
    if (cleanedPhone.length < 10) {
      setStatus({
        type: "error",
        text: "Please enter a valid 10-digit mobile number.",
      });
      return;
    }

    if (form.preferred_date < today) {
      setStatus({
        type: "error",
        text: "Preferred appointment date cannot be in the past.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Unable to submit appointment request.");
      }

      setStatus({
        type: "success",
        text: "Your appointment request has been saved. Our team will contact you to confirm.",
      });
      setForm({
        patient_name: "",
        phone: "",
        email: "",
        hospital: HOSPITALS[0].name,
        preferred_date: "",
        preferred_time: "",
        reason: "",
        message: "",
      });
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      {status && (
        <div
          role="alert"
          className={`flex items-start gap-2.5 rounded-lg p-3.5 text-sm ${
            status.type === "success"
              ? "bg-emerald-50 text-emerald-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="patient_name"
            className="block text-xs font-semibold text-slate-700 uppercase"
          >
            Patient Full Name *
          </label>
          <input
            id="patient_name"
            type="text"
            required
            value={form.patient_name}
            onChange={(e) => setForm({ ...form, patient_name: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0d7a72] focus:outline-none"
            placeholder="Enter patient's full name"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold text-slate-700 uppercase"
          >
            Mobile Number *
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0d7a72] focus:outline-none"
            placeholder="+91 98765 43210"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold text-slate-700 uppercase"
          >
            Email Address (Optional)
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0d7a72] focus:outline-none"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="hospital"
            className="block text-xs font-semibold text-slate-700 uppercase"
          >
            Select Hospital *
          </label>
          <select
            id="hospital"
            required
            value={form.hospital}
            onChange={(e) => setForm({ ...form, hospital: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0d7a72] focus:outline-none"
          >
            {HOSPITALS.map((h) => (
              <option key={h.name} value={h.name}>
                {h.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="preferred_date"
            className="block text-xs font-semibold text-slate-700 uppercase"
          >
            Preferred Appointment Date *
          </label>
          <input
            id="preferred_date"
            type="date"
            required
            min={today}
            value={form.preferred_date}
            onChange={(e) =>
              setForm({ ...form, preferred_date: e.target.value })
            }
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0d7a72] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="preferred_time"
            className="block text-xs font-semibold text-slate-700 uppercase"
          >
            Preferred Time *
          </label>
          <select
            id="preferred_time"
            required
            value={form.preferred_time}
            onChange={(e) =>
              setForm({ ...form, preferred_time: e.target.value })
            }
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0d7a72] focus:outline-none"
          >
            <option value="">Select preferred time</option>
            <option value="Morning (10:00 AM - 1:00 PM)">
              Morning (10:00 AM - 1:00 PM)
            </option>
            <option value="Afternoon (1:00 PM - 4:00 PM)">
              Afternoon (1:00 PM - 4:00 PM)
            </option>
            <option value="Evening (4:00 PM - 7:00 PM)">
              Evening (4:00 PM - 7:00 PM)
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="reason"
          className="block text-xs font-semibold text-slate-700 uppercase"
        >
          Reason for Consultation *
        </label>
        <input
          id="reason"
          type="text"
          required
          value={form.reason}
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0d7a72] focus:outline-none"
          placeholder="e.g., Surgical Oncology Consultation, Follow-up"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold text-slate-700 uppercase"
        >
          Additional Message (Optional)
        </label>
        <textarea
          id="message"
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#0d7a72] focus:outline-none"
          placeholder="Any additional notes or medical context..."
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 rounded-full bg-[#0d3b2e] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#114d3c] disabled:opacity-60"
      >
        <Calendar className="h-4 w-4 text-[#86efac]" />
        {submitting ? "Submitting Request..." : "Submit Appointment Request"}
      </button>
    </form>
  );
}
