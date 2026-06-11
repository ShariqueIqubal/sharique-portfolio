import type { ContactMessage } from "../types";
// import { getSupabaseClient } from "../lib/supabase";

export interface ContactSubmitResult {
  ok: boolean;
  error?: string;
}

// Sends a contact form submission.
//
// Current: no-op success — preserves existing UX (form shows "Sent" after submit).
// Future: insert into Supabase `contact_messages` table:
//   const { error } = await getSupabaseClient()
//     .from('contact_messages')
//     .insert({ name, email, message, purpose, source });
export async function sendContactMessage(
  payload: ContactMessage,
): Promise<ContactSubmitResult> {
  try {
    // TODO(supabase): replace with insert into `contact_messages`
    if (!payload.email || !payload.name || !payload.message) {
      return { ok: false, error: "Missing required fields" };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unknown error",
    };
  }
}
