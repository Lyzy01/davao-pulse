
// DAVAO PULSE — Supabase connection

const SUPABASE_URL = "https://iuurvouejrlbdzklpabq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_HmBGBNUU6bALtrgd847y2A_GQw39wTZ";

if (!window.supabase) {
  console.error("Supabase library did not load. Check the Supabase CDN script in index.html.");
} else if (
  SUPABASE_URL.includes("PASTE_") ||
  SUPABASE_PUBLISHABLE_KEY.includes("PASTE_")
) {
  console.warn("Add your Supabase Project URL and publishable key in supabase.js.");
} else {
  window.davaoSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );

  console.log("DAVAO PULSE: Supabase connected.");
}
