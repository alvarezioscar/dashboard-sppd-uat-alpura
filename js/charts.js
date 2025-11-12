/**
 * Charts Module - Dashboard UAT Alpura
 * Gestión de gráficos con Chart.js
 */

const Charts = {
    // Referencias a las instancias de los gráficos
    instances: {},

    // Inicializar todos los gráficos
    init() {
        console.log('📊 Inicializando gráficos...');
        this.createEjecucionChart();
        this.createTipoPromocionChart();
        this.createPrioridadChart();
        this.createEstadoChart();
        this.createHallazgosPromocionChart();
        this.createModuloChart();
        this.createTipoHallazgoChart();
        console.log('✅ Gráficos inicializados');
    },

    // Destruir un gráfico específico
    destroy(chartId) {
        if (this.instances[chartId]) {
            this.instances[chartId].destroy();
            delete this.instances[chartId];
        }
    },

    // Destruir todos los gráficos
    destroyAll() {
        Object.keys(this.instances).forEach(id => this.destroy(id));
    },

    // Actualizar todos los gráficos con nuevos datos
    update(data) {
        this.destroyAll();
        this.init();
    },

    // Gráfico de Ejecución de Pruebas (Pie)
    createEjecucionChart() {
        const ctx = document.getElementById('chartEjecucion');
        if (!ctx) return;

        const data = DataManager.getData();
        
        this.instances.ejecucion = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['Exitosos', 'Fallidos', 'Sin Ejecutar'],
                datasets: [{
                    data: [
                        data.ejecucion.exitosos,
                        data.ejecucion.fallidos,
                        data.ejecucion.sin_ejecutar
                    ],
                    backgroundColor: [
                        CONFIG.colors.success,
                        CONFIG.colors.danger,
                        CONFIG.colors.warning
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: { size: 12 }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    },

    // Gráfico de Tipo de Promoción (Bar)
    createTipoPromocionChart() {
        const ctx = document.getElementById('chartTipoPromocion');
        if (!ctx) return;

        const data = DataManager.getData();
        const porTipo = data.ejecucion.por_tipo;

        const labels = porTipo.map(item => item.tipo);
        const exitosos = porTipo.map(item => item.exitosos);
        const fallidos = porTipo.map(item => item.fallidos);
        const sinEjecutar = porTipo.map(item => item.sin_ejecutar);

        this.instances.tipoPromocion = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Exitosos',
                        data: exitosos,
                        backgroundColor: CONFIG.colors.success,
                        borderRadius: 5
                    },
                    {
                        label: 'Fallidos',
                        data: fallidos,
                        backgroundColor: CONFIG.colors.danger,
                        borderRadius: 5
                    },
                    {
                        label: 'Sin Ejecutar',
                        data: sinEjecutar,
                        backgroundColor: CONFIG.colors.warning,
                        borderRadius: 5
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        stacked: false,
                        grid: { display: false }
                    },
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 5 }
                    }
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { padding: 15 }
                    }
                }
            }
        });
    },

    // Gráfico de Prioridad (Doughnut)
    createPrioridadChart() {
        const ctx = document.getElementById('chartPrioridad');
        if (!ctx) return;

        const data = DataManager.getData();
        const prioridad = data.hallazgos.por_prioridad;

        this.instances.prioridad = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(prioridad),
                datasets: [{
                    data: Object.values(prioridad),
                    backgroundColor: [CONFIG.colors.warning, CONFIG.colors.danger],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { padding: 15 }
                    }
                }
            }
        });
    },

    // Gráfico de Estado (Bar horizontal)
    createEstadoChart() {
        const ctx = document.getElementById('chartEstado');
        if (!ctx) return;

        const data = DataManager.getData();
        const estado = data.hallazgos.por_estado;

        this.instances.estado = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(estado),
                datasets: [{
                    label: 'Hallazgos',
                    data: Object.values(estado),
                    backgroundColor: CONFIG.colors.primary,
                    borderRadius: 5
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        ticks: { stepSize: 5 }
                    }
                }
            }
        });
    },

    // Gráfico de Hallazgos por Promoción (Bar)
    createHallazgosPromocionChart() {
        const ctx = document.getElementById('chartHallazgosPromocion');
        if (!ctx) return;

        const data = DataManager.getData();
        const porPromocion = data.hallazgos.por_promocion;

        const labels = Object.keys(porPromocion);
        const totales = labels.map(key => porPromocion[key].total);
        const cerrados = labels.map(key => porPromocion[key].cerrados);
        const abiertos = labels.map(key => porPromocion[key].abiertos);

        this.instances.hallazgosPromocion = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Cerrados',
                        data: cerrados,
                        backgroundColor: CONFIG.colors.success,
                        borderRadius: 5
                    },
                    {
                        label: 'Abiertos',
                        data: abiertos,
                        backgroundColor: CONFIG.colors.danger,
                        borderRadius: 5
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: { grid: { display: false } },
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 2 }
                    }
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { padding: 15 }
                    }
                }
            }
        });
    },

    // Gráfico de Módulo (Bar horizontal)
    createModuloChart() {
        const ctx = document.getElementById('chartModulo');
        if (!ctx) return;

        const data = DataManager.getData();
        const modulo = data.hallazgos.por_modulo;

        // Ordenar por cantidad
        const sorted = Object.entries(modulo).sort((a, b) => b[1] - a[1]);
        const labels = sorted.map(item => item[0]);
        const values = sorted.map(item => item[1]);

        this.instances.modulo = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Hallazgos',
                    data: values,
                    backgroundColor: CONFIG.colors.info,
                    borderRadius: 5
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        ticks: { stepSize: 1 }
                    }
                }
            }
        });
    },

    // Gráfico de Tipo de Hallazgo (Pie)
    createTipoHallazgoChart() {
        const ctx = document.getElementById('chartTipoHallazgo');
        if (!ctx) return;

        const data = DataManager.getData();
        const tipo = data.hallazgos.por_tipo;

        this.instances.tipoHallazgo = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: Object.keys(tipo),
                datasets: [{
                    data: Object.values(tipo),
                    backgroundColor: [
                        CONFIG.colors.primary,
                        CONFIG.colors.secondary,
                        CONFIG.colors.info
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { padding: 15 }
                    }
                }
            }
        });
    }
};
