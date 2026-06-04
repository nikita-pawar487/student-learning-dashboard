import { createClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client.
 * Used exclusively in Server Components and Route Handlers.
 * Never imported in client components.
 */
export function createServerClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      "Missing Supabase environment variables. " +
        "Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your .env.local file."
    );
  }

  return createClient(supabaseUrl, supabaseKey, {
    auth: {
      // No cookie-based auth needed for this read-only dashboard
      persistSession: false,
    },
  });
}
