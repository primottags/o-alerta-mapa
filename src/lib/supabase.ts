import { createClient } from "@supabase/supabase-js";

// Chave publicável: pode ficar no código do navegador. A segurança está nas regras do banco
// (leitura pública; escrita só pelas funções registrar_ocorrencia e votar_ocorrencia).
const URL = import.meta.env.VITE_SUPABASE_URL ?? "https://tvbwrzralyllljvmfgvr.supabase.co";
const KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? "sb_publishable_2f7dBttnN4moLj4G4nO95Q_NlcrAoGo";

export const supabase = createClient(URL, KEY, {
  auth: { persistSession: false },
});
