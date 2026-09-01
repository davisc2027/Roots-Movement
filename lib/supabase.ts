import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const supabase = url && key ? createClient(url, key) : null;

export interface PrayerRequest {
  id: string;
  name: string;
  request: string;
  created_at: string;
}

/*
  To activate:
  1. Create a Supabase project at supabase.com
  2. Run this SQL in the Supabase SQL editor:
     CREATE TABLE prayer_requests (
       id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
       name text NOT NULL,
       request text NOT NULL,
       created_at timestamptz DEFAULT now()
     );
  3. Add to Vercel env vars:
     NEXT_PUBLIC_SUPABASE_URL   = https://xxxx.supabase.co
     SUPABASE_SERVICE_ROLE_KEY  = your-service-role-key
     PRAYER_ADMIN_SECRET        = your-secret-slug (e.g. gethsemane-roots-2025)
*/
