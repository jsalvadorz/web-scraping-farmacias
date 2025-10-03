// js/datatables/queries.js

import { client } from "./supabaseClient.js";

// Función para obtener todos los KPIs desde Supabase
export async function getAllKpis() {
    try {
        // Llama a la función RPC 'get_kpis' en Supabase
        const { data, error } = await client.rpc('get_kpis');

        if (error) throw error;

        return (data && data.length > 0) ? data[0] : null;
    } catch (error) {
        console.error('Error fetching KPIs:', error.message);
    }
}