// js/charts.js

export function drawAvailabilityChart(ctx, kpis) {
    return new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["MF", "IF"],
            datasets: [
                {
                    label: "Disponibles",
                    data: [kpis.total_if_disponible, kpis.total_mf_disponible],
                    backgroundColor: "#06d6a0",
                    borderWidth: 0
                },
                {
                    label: "Agotados",
                    data: [kpis.total_if_no_disponible, kpis.total_mf_no_disponible],
                    backgroundColor: "#ef476f",
                    borderWidth: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        color: "#FFFFFF",
                        font: { size: 14 }
                    }
                },
                title: {
                    display: true,
                    text: "Disponibilidad por farmacia",
                    color: "#FFFFFF",
                    font: { size: 18 }
                },
                tooltip: {
                    titleColor: "#FFFFFF",
                    bodyColor: "#FFFFFF",
                    titleFont: { size: 14 },
                    bodyFont: { size: 14 }
                },
                datalabels: {
                    color: "#FFFFFF",
                    font: { size: 14, weight: "bold" },
                    anchor: "center",
                    align: "center",
                    formatter: (val) => val
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: "#FFFFFF",
                        font: { size: 14 }
                    },
                    grid: {
                        color: "rgba(255, 255, 255, 0.15)"
                    }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#FFFFFF",
                        font: { size: 14 }
                    },
                    grid: {
                        color: "rgba(255, 255, 255, 0.15)"
                    }
                }
            }
        },
        plugins: [ChartDataLabels]
    });
}

export function drawDoughnutChart(ctx, kpis) {
    return new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["IF", "MF"],
            datasets: [{
                data: [kpis.total_skus_if, kpis.total_skus_mf],
                backgroundColor: ["#ffd166", "#ff6b35"],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        color: "#FFFFFF",
                        font: { size: 14 }
                    }
                },
                title: {
                    display: true,
                    text: 'Distribución de SKUs por farmacia',
                    color: "#FFFFFF",
                    font: { size: 18 }
                },
                tooltip: {
                    titleColor: "#FFFFFF",
                    bodyColor: "#FFFFFF",
                    titleFont: { size: 14 },
                    bodyFont: { size: 14 }
                },
                datalabels: {
                    color: "#FFFFFF",
                    font: { size: 14, weight: "bold" },
                    formatter: (val, ctx) => {
                        let label = ctx.chart.data.labels[ctx.dataIndex];
                        return `${label}: ${val}`;
                    }
                }
            } 
        },
        plugins: [ChartDataLabels]
    });
}