import { createServerSupabase, createServiceRoleSupabase } from "@/lib/supabase/server";

export async function requireAdmin() {
  const supabase = await createServerSupabase();
  if (!supabase) {
    return null;
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return null;
  }

  const db = createServiceRoleSupabase() ?? supabase;
  let { data: adminRecord, error: adminError } = await db
    .from("admin_users")
    .select("user_id, email")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!adminRecord && user.email) {
    const byEmail = await db
      .from("admin_users")
      .select("user_id, email")
      .eq("email", user.email)
      .maybeSingle();
    adminRecord = byEmail.data;
    adminError = byEmail.error;
  }

  if (adminError || !adminRecord) {
    return null;
  }

  return { user, admin: adminRecord, db };
}
