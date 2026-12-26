import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { db } = auth;

  const [
    { count: totalEnquiries },
    { count: newEnquiries },
    { count: totalAppointments },
    { count: pendingAppointments },
    { count: totalFeedback },
  ] = await Promise.all([
    db.from("enquiries").select("*", { count: "exact", head: true }),
    db
      .from("enquiries")
      .select("*", { count: "exact", head: true })
      .eq("status", "new"),
    db.from("appointments").select("*", { count: "exact", head: true }),
    db
      .from("appointments")
      .select("*", { count: "exact", head: true })
      .eq("status", "Pending"),
    db.from("feedback").select("*", { count: "exact", head: true }),
  ]);

  return NextResponse.json({
    totalEnquiries: totalEnquiries ?? 0,
    newEnquiries: newEnquiries ?? 0,
    totalAppointments: totalAppointments ?? 0,
    pendingAppointments: pendingAppointments ?? 0,
    totalFeedback: totalFeedback ?? 0,
    totalContacts: totalEnquiries ?? 0,
  });
}
