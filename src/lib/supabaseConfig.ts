// Публичные (не секретные) параметры подключения к базе Supabase.
// Если переменные окружения заданы в Vercel — используются они,
// иначе — значения по умолчанию ниже (они и так видны в коде сайта в браузере).
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://trribrzcwiqaqpbglpft.supabase.co";

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_iFYIRCGGPWyhuB4vudbfkA_xLau4_de";
