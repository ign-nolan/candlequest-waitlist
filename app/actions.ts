"use server";

import { createClient } from "@supabase/supabase-js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitWaitlistSignup(
  formData: FormData
): Promise<{ ok: true } | { ok: false; error: string }> {
  const rawEmail = formData.get("email");
  const email =
    typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
  const wantsUpdates = formData.get("wants_updates") === "on";

  if (!email || !EMAIL_REGEX.test(email)) {
    return { ok: false, error: "generic" };
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return { ok: false, error: "generic" };
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { error } = await supabase.from("waitlist_signups").insert({
    email,
    wants_updates: wantsUpdates,
    source: "web",
  });

  if (error) {
    if (error.code === "23505") {
      return { ok: false, error: "already_on_list" };
    }
    return { ok: false, error: "generic" };
  }

  return { ok: true };
}
