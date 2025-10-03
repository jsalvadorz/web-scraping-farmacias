// js/datatables/datatableConfig.js

import { client, SUPABASE_TABLE_VIEW } from "./supabaseClient.js";
import { stripHTML } from "../functions.js";

// Función para cargar datos y configurar DataTables
export async function loadData() {
    // Extraer datos de Supabase
    const { data, error } = await client
        .from(SUPABASE_TABLE_VIEW)
        .select("*")
        .order("fecha_hora_lectura", { ascending: false });

    if (error) {
        console.error("Error cargando datos:", error.message);
        return;
    }

    // Cargar datos en DataTables
    $('#productos').DataTable({
        data: data,
        destroy: true,
        responsive: {
            details: {
                type: 'inline',
                display: $.fn.dataTable.Responsive.display.childRow,
                renderer: function (api, rowIdx, columns) {
                    let rowData = api.row(rowIdx).data();

                    let defaultDetails = $.map(columns, col =>
                        col.hidden ? `
                            <tr>
                                <td><b>${col.title}:</b></td>
                                <td>${col.data}</td>
                            </tr>` : ''
                        ).join('');

                    let extras = `
                        <tr>
                            <td><b>Descripción:</b></td>
                            <td class="wrap-text">${stripHTML(rowData.descripcion) || 'Sin descripción'}</td>
                        </tr>
                        <tr>
                            <td><b>URL Producto:</b></td>
                            <td><a href="${rowData.url}" target="_blank">${rowData.url}</a></td>
                        </tr>
                        <tr>
                            <td><b>Imagen:</b></td>
                            <td><a href="${rowData.imagen}" target="_blank">${rowData.imagen}</a></td>
                        </tr>
                    `;

                    return $('<table class="table table-dark table-sm w-100 nowrap"/>')
                        .append('<tbody>' + defaultDetails + extras + '</tbody>');
                }
            }
        },
        language: {
            url: '/assets/plugins/DataTables/es-ES.json'
        },
        pageLength: 30,
        order: [[1, 'asc']],
        columns: [
            { data: "fuente", type: "string" },
            { data: "sku_web", type: "string" },
            { data: "nombre_producto", type: "string" },
            { data: "marca", type: "string" },
            { data: "precio", type: "num" },
            { data: "estatus", type: "string" },
            { data: "stock", type: "num" },
            { data: "cantidad_presentacion", type: "string" },
            { data: "prescripcion", type: "string" },
            { data: "fecha_hora_lectura", type: "date" },
        ],
        columnDefs: [
            {
                targets: [0, 2, 3, 5, 8],
                columnControl: ['order', ['searchList', 'spacer', 'orderAsc', 'orderDesc', 'orderClear']]
            },
            {
                className: 'dtr-control',
                orderable: false,
                targets: 0
            },
            {
                targets: 4,
                render: function (data, type) {
                    if (type === 'display' || type === 'filter') {
                        let num = parseFloat(data) || 0;
                            return new Intl.NumberFormat('es-PE', {
                                style: 'currency',
                                currency: 'PEN'
                        }).format(num);
                    }
                    return data;
                }
            }
        ],
        columnControl: ['order', ['search', 'spacer', 'orderAsc', 'orderDesc', 'orderClear']],
        ordering: {
            indicators: false,
            handler: false
        }
    });
}