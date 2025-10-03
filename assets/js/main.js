// js/main.js

import { loadData } from "./datatables/datatableConfig.js";
import { getAllKpis } from "./datatables/queries.js";
import { drawAvailabilityChart, drawDoughnutChart } from "./charts.js";
import { initNavMenu, formatDate } from "./functions.js";

document.addEventListener("DOMContentLoaded", async () => {
    initNavMenu();  // Inicializa el menú de navegación
    loadData();     // Carga datos de Supabase a DataTables
    formatDate();   // Formatea la fecha en el pie de página

    // Carga KPIs al dashboard
    const kpis = await getAllKpis();
    if (kpis) {
        // Pasando los KPIs a la interfaz
        document.querySelector('#totalRegistros').textContent = kpis.total_registros;
        document.querySelector('#totalIF').textContent = kpis.total_if;
        document.querySelector('#totalMF').textContent = kpis.total_mf;

        // Dibujando gráficos
        drawAvailabilityChart(document.querySelector('#barChart'), kpis);
        drawDoughnutChart(document.querySelector('#chartDoughnut'), kpis);
    }
});