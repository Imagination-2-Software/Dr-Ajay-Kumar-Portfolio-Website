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

async function verifyAdmin() {
  const supabase = await createServerSupabase();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: admin } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  return admin ? supabase : null;
}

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

    const serviceClient = createServiceRoleSupabase();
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
      preferred_date: String(preferred_date),
      preferred_time: String(preferred_time),
      reason: String(reason).trim(),
      message: message ? String(message).trim() : null,
      status: "Pending",
    });

    if (error) {
      return NextResponse.json(
        { error: "Failed to save appointment request." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function GET() {
  const adminClient = await verifyAdmin();
  if (!adminClient) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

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
  const adminClient = await verifyAdmin();
  if (!adminClient) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, status } = await request.json();
  if (!id || !["Pending", "Confirmed", "Cancelled"].includes(status)) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { error } = await adminClient
    .from("appointments")
    .update({ status })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
