import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getCurrentUserRole() {
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.auth.getUser();
    const user = data.user;
    if (!user) return null;

    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
    return profile?.role || null;
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const role = await getCurrentUserRole();
  if (role !== "admin" && role !== "super_admin") {
    redirect("/auth/login");
  }
}

