import { createClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY; // publishable key only, never a secret/service-role key

// createClient throws on empty values, so only build it when configured.
export const supabaseConfigError: string | null =
  !url || !key
    ? 'Supabase is not configured. Copy .env.example to .env and set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY, then restart Expo.'
    : null;

export const supabase = supabaseConfigError ? null : createClient(url as string, key as string);
