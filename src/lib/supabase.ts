import { createClient } from '@supabase/supabase-js'
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "@/lib/supabaseConfig";

const supabaseUrl = SUPABASE_URL
const supabaseAnonKey = SUPABASE_ANON_KEY

// Это создание "клиента" - через него ты будешь делать всё: 
// и логин Геннадия, и добавление заказов, и удаление.
export const supabase = createClient(supabaseUrl, supabaseAnonKey)