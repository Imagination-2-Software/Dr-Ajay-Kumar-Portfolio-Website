import { NextResponse } from "next/server";
import {
  createServerSupabase,
  createServiceRoleSupabase,
} from "@/lib/supabase/server";

const ALLOWED_HOSPITALS = [
  "Chakrapadi Cancer & Multispeciality Hospital Pvt. Ltd.",
  "Saraswati Hospital and Cancer Centre",
  "Chandrawati Devi Chikitsalay & Cancer Centre",
];

import { requireAdmin } from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      patient_name,
      phone,
      email,
      hospital,
      preferred_date,
      preferred_time,
      reason,
      message,
    } = body ?? {};

    if (
      !patient_name ||
      !phone ||
      !hospital ||
      !preferred_date ||
      !preferred_time ||
      !reason
    ) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!ALLOWED_HOSPITALS.includes(hospital)) {
      return NextResponse.json(
        { error: "Please select a valid hospital." },
        { status: 400 }
      );
    }

    const serviceClient =
      createServiceRoleSupabase() ?? (await createServerSupabase());
    if (!serviceClient) {
      return NextResponse.json(
        {
          error:
            "Supabase is not configured yet. Please add your Supabase environment variables.",
        },
        { status: 503 }
      );
    }

    const { error } = await serviceClient.from("appointments").insert({
      patient_name: String(patient_name).trim(),
      phone: String(phone).trim(),
      email: email ? String(email).trim() : null,
      hospital: String(hospital),
      appointment_date: String(preferred_date),
      preferred_date: String(preferred_date),
      preferred_time: String(preferred_time),
      reason: String(reason).trim(),
      message: message ? String(message).trim() : null,
      status: "pending",
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || "Failed to save appointment request." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function GET() {
  const auth = await requireAdmin();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const adminClient = auth.db;

  const { data, error } = await adminClient
    .from("appointments")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const adminClient = auth.db;

  try {
    const body = await request.json();
    const rawId = body?.id;
    const id =
      typeof rawId === "number" && Number.isFinite(rawId)
        ? rawId
        : typeof rawId === "string" && rawId.trim().length > 0
          ? rawId.trim()
          : null;
    const status =
      typeof body?.status === "string" ? body.status.toLowerCase() : "";

    if (id === null || !["pending", "confirmed", "cancelled"].includes(status)) {
      return NextResponse.json(
        { error: "Invalid appointment ID or status." },
        { status: 400 }
      );
    }

    const { data, error } = await adminClient
      .from("appointments")
      .update({ status })
      .eq("id", id)
      .select("id, status")
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message || "Failed to update appointment status." },
        { status: 500 }
      );
    }

    if (!data || String(data.id) !== String(id) || data.status !== status) {
      return NextResponse.json(
        { error: "Appointment not found or update failed." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, appointment: data });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
