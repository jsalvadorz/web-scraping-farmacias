// js/datatables/supabaseClient.js

// Credenciales
const SUPABASE_URL = "https://blpdvdaravyrdhjeglxr.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJscGR2ZGFyYXZ5cmRoamVnbHhyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2ODU2MjYsImV4cCI6MjA3NDI2MTYyNn0.Dx5d4AJG_vvFxRYCixRc194ZPKquAg6dWXQly4dWes4";
const SUPABASE_TABLE_VIEW = "farmacias_prod_view";

// Importar supabase
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const options = {
    db: { schema: 'public' },
    auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true
    },
    global: {
        headers: { 'x-my-custom-header': 'JSalvadorZ Tech Scraper' },
    },
};

// Inicializar cliente
export const client = createClient(SUPABASE_URL, SUPABASE_KEY, options);
export { SUPABASE_TABLE_VIEW };