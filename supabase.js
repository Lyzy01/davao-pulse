
/*
  DAVAO PULSE — Supabase Configuration

  Use your Supabase Project URL and publishable key.
  Never put your service_role key in this file.
*/

const SUPABASE_URL = "https://iuurvouejrlbdzklpabq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_HmBGBNUU6bALtrgd847y2A_GQw39wTZ";

if (!window.supabase) {
  console.error("Supabase library failed to load.");
} else if (
  SUPABASE_URL === "YOUR_SUPABASE_PROJECT_URL" ||
  SUPABASE_PUBLISHABLE_KEY === "YOUR_SUPABASE_PUBLISHABLE_KEY"
) {
  console.warn("Please configure your Supabase URL and publishable key.");
} else {
  window.davaoSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );

  console.info("DAVAO PULSE Supabase initialized.");
}
