import { createClient } from "@/lib/supabase/server";

export async function getAdminContext() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims.sub) {
    return { supabase, userId: null, isAdmin: false };
  }

  const userId = data.claims.sub;
  const { data: admin, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  return {
    supabase,
    userId,
    isAdmin: Boolean(admin) && !adminError,
  };
}
