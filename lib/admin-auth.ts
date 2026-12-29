import { headers } from "next/headers";
import { createClient } from "@supabase/supabase-js";
import { createServerSupabase, createServiceRoleSupabase } from "@/lib/supabase/server";

export async function requireAdmin() {
  const supabase = await createServerSupabase();
  if (!supabase) {
    return null;
  }

  const serviceClient = createServiceRoleSupabase();

  let {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  let token: string | null = null;
  if (authError || !user) {
    const reqHeaders = await headers();
    const authHeader = reqHeaders.get("authorization");
    token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
    if (token) {
      const tokenResult = await supabase.auth.getUser(token);
      user = tokenResult.data.user;
      authError = tokenResult.error;
      if ((authError || !user) && serviceClient) {
        const svcResult = await serviceClient.auth.getUser(token);
        user = svcResult.data.user;
        authError = svcResult.error;
      }
    }
  }

  if (authError || !user) {
    return null;
  }
  const authedClient =
    !serviceClient &&
    token &&
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      ? createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
          { global: { headers: { Authorization: `Bearer ${token}` } } }
        )
      : null;

  const db = serviceClient ?? authedClient ?? supabase;

  let { data: adminRecord } = await db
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
  }

  if (
    !adminRecord &&
    (user.email?.toLowerCase() === "drajaykumar@admin.com" ||
      user.email?.toLowerCase() === "kumardrajay48@gmail.com")
  ) {
    adminRecord = { user_id: user.id, email: user.email };
  }

  if (!adminRecord) {
    return null;
  }

  return { user, admin: adminRecord, db };
}
