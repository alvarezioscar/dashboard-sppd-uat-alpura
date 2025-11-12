/**
 * Dashboard Module - Dashboard UAT Alpura
 * Lógica principal y coordinación del dashboard
 */

const Dashboard = {
    // Inicializar dashboard
    init() {
        console.log('🚀 Inicializando Dashboard UAT...');
        
        // Inicializar módulos
        FileHandler.init();
        Storage.init();
        
        // Cargar resumen ejecutivo guardado
        this.loadResumenEjecutivo();
        
        // Renderizar dashboard inicial
        this.render();
        
        console.log('✅ Dashboard inicializado correctamente');
    },

    // Renderizar todo el dashboard
    render() {
        this.updateMetrics();
        Charts.init();
        Tables.init();
        this.updateFileStatus();
    },

    // Actualizar dashboard con nuevos datos
    update() {
        console.log('🔄 Actualizando dashboard...');
        this.updateMetrics();
        Charts.update();
        Tables.update();
        Utils.updateLastUpdateTime();
        console.log('✅ Dashboard actualizado');
    },

    // Actualizar métricas
    updateMetrics() {
        this.updateEjecucionMetrics();
        this.updateHallazgosMetrics();
    },

    // Actualizar métricas de ejecución
    updateEjecucionMetrics() {
        const container = document.getElementById('metricsEjecucion');
        if (!container) return;

        const data = DataManager.getData();
        const metrics = DataManager.calculateMetrics();
        const ejecutados = data.ejecucion.exitosos + data.ejecucion.fallidos;

        const metricsData = [
            {
                icon: 'fa-flask',
                title: 'Total de Casos',
                value: data.ejecucion.total_casos,
                color: CONFIG.colors.info,
                subtitle: 'Casos definidos'
            },
            {
                icon: 'fa-chart-line',
                title: 'Tasa de Ejecución',
                value: `${metrics.tasa_ejecucion}%`,
                color: CONFIG.colors.warning,
                subtitle: `${ejecutados} de ${data.ejecucion.total_casos} ejecutados`
            },
            {
                icon: 'fa-check-circle',
                title: 'Tasa de Éxito',
                value: `${metrics.tasa_exito}%`,
                color: CONFIG.colors.success,
                subtitle: `${data.ejecucion.exitosos} casos exitosos`
            },
            {
                icon: 'fa-times-circle',
                title: 'Tasa de Fallo',
                value: `${metrics.tasa_fallo}%`,
                color: CONFIG.colors.danger,
                subtitle: `${data.ejecucion.fallidos} casos fallidos`
            }
        ];

        container.innerHTML = metricsData.map(metric => `
            <div class="metric-card" style="border-left: 4px solid ${metric.color};">
                <div class="metric-icon" style="color: ${metric.color};">
                    <i class="fas ${metric.icon}"></i>
                </div>
                <div class="metric-content">
                    <h4>${metric.title}</h4>
                    <p class="metric-value" style="color: ${metric.color};">${metric.value}</p>
                    <p class="metric-subtitle">${metric.subtitle}</p>
                </div>
            </div>
        `).join('');
    },

    // Actualizar métricas de hallazgos
    updateHallazgosMetrics() {
        const container = document.getElementById('metricsHallazgos');
        if (!container) return;

        const data = DataManager.getData();
        const totalCerrados = Object.values(data.hallazgos.por_promocion)
            .reduce((sum, item) => sum + item.cerrados, 0);
        const totalAbiertos = Object.values(data.hallazgos.por_promocion)
            .reduce((sum, item) => sum + item.abiertos, 0);
        const tasaCierre = data.hallazgos.total_hallazgos > 0 ?
            ((totalCerrados / data.hallazgos.total_hallazgos) * 100).toFixed(1) : 0;

        const metricsData = [
            {
                icon: 'fa-bug',
                title: 'Total Hallazgos',
                value: data.hallazgos.total_hallazgos,
                color: CONFIG.colors.warning,
                subtitle: 'Hallazgos identificados'
            },
            {
                icon: 'fa-check-double',
                title: 'Hallazgos Cerrados',
                value: totalCerrados,
                color: CONFIG.colors.success,
                subtitle: `${tasaCierre}% de tasa de cierre`
            },
            {
                icon: 'fa-folder-open',
                title: 'Hallazgos Abiertos',
                value: totalAbiertos,
                color: CONFIG.colors.danger,
                subtitle: 'Pendientes de resolución'
            },
            {
                icon: 'fa-exclamation-triangle',
                title: 'Prioridad Alta',
                value: data.hallazgos.por_prioridad['Alta'] || 0,
                color: CONFIG.colors.danger,
                subtitle: 'Requieren atención inmediata'
            }
        ];

        container.innerHTML = metricsData.map(metric => `
            <div class="metric-card" style="border-left: 4px solid ${metric.color};">
                <div class="metric-icon" style="color: ${metric.color};">
                    <i class="fas ${metric.icon}"></i>
                </div>
                <div class="metric-content">
                    <h4>${metric.title}</h4>
                    <p class="metric-value" style="color: ${metric.color};">${metric.value}</p>
                    <p class="metric-subtitle">${metric.subtitle}</p>
                </div>
            </div>
        `).join('');
    },

    // Cargar resumen ejecutivo guardado
    loadResumenEjecutivo() {
        const saved = Storage.getResumenEjecutivo();
        const element = document.getElementById('resumenEjecutivo');
        if (element && saved) {
            element.innerHTML = saved;
        }
    },

    // Guardar resumen ejecutivo
    guardarResumen() {
        const element = document.getElementById('resumenEjecutivo');
        if (!element) return;

        const content = element.innerHTML;
        Storage.saveResumenEjecutivo(content);
        Utils.showNotification('✅ Resumen guardado correctamente', 'success');
    },

    // Exportar a PDF
    exportToPDF() {
        window.print();
    },

    // Actualizar estado de archivos
    updateFileStatus() {
        FileHandler.updateFileStatus(false, false);
    }
};
