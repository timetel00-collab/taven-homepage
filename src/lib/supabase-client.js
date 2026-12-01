import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/** Supabase 클라이언트. 환경변수가 없으면 null (Projects 화면에서 오류 안내) */
export const supabase = url && key ? createClient(url, key) : null;
