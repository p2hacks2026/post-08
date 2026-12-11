import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error('SupabaseのURLまたはキーが環境変数に設定されていません。');
}

console.log('URL:', import.meta.env.VITE_SUPABASE_URL);//確認用

export const supabase = createClient(supabaseUrl, supabasePublishableKey);