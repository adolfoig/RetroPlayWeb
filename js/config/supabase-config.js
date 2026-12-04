import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const SUPABASE_URL = "https://ntvgvpuansscemakopny.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_wXq8m2itdJpXkzG87RdEYg_JczXYtCD";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);