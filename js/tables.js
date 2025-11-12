/**
 * Tables Module - Dashboard UAT Alpura
 * Gestión de tablas dinámicas
 */

const Tables = {
    // Inicializar todas las tablas
    init() {
        console.log('📋 Inicializando tablas...');
        this.populateTipoPromocionTable();
        this.populateHallazgosPromocionTable();
        console.log('✅ Tablas inicializadas');
    },

    // Actualizar todas las tablas
    update() {
        this.populateTipoPromocionTable();
        this.populateHallazgosPromocionTable();
    },

    // Tabla de Tipo de Promoción
    populateTipoPromocionTable() {
        const tbody = document.getElementById('tbodyTipoPromocion');
        if (!tbody) return;

        const data = DataManager.getData();
        const porTipo = data.ejecucion.por_tipo;

        tbody.innerHTML = '';

        porTipo.forEach(item => {
            const ejecutados = item.exitosos + item.fallidos;
            const cobertura = ((ejecutados / item.total) * 100).toFixed(1);
            const exito = ejecutados > 0 ? ((item.exitosos / ejecutados) * 100).toFixed(1) : 0;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${item.tipo}</strong></td>
                <td class="text-center">${item.total}</td>
                <td class="text-center" style="color: ${CONFIG.colors.success};">
                    <strong>${item.exitosos}</strong>
                </td>
                <td class="text-center" style="color: ${CONFIG.colors.danger};">
                    <strong>${item.fallidos}</strong>
                </td>
                <td class="text-center" style="color: ${CONFIG.colors.warning};">
                    ${item.sin_ejecutar}
                </td>
                <td class="text-center">
                    <span class="badge ${this.getBadgeClass(cobertura)}">${cobertura}%</span>
                </td>
                <td class="text-center">
                    <span class="badge ${this.getBadgeClass(exito)}">${exito}%</span>
                </td>
            `;
            tbody.appendChild(row);
        });

        // Fila de totales
        const totalRow = document.createElement('tr');
        totalRow.style.fontWeight = 'bold';
        totalRow.style.backgroundColor = '#f8f9fa';
        const totalEjecutados = data.ejecucion.exitosos + data.ejecucion.fallidos;
        const coberturaTotal = ((totalEjecutados / data.ejecucion.total_casos) * 100).toFixed(1);
        const exitoTotal = totalEjecutados > 0 ? ((data.ejecucion.exitosos / totalEjecutados) * 100).toFixed(1) : 0;

        totalRow.innerHTML = `
            <td><strong>TOTAL</strong></td>
            <td class="text-center">${data.ejecucion.total_casos}</td>
            <td class="text-center" style="color: ${CONFIG.colors.success};">
                ${data.ejecucion.exitosos}
            </td>
            <td class="text-center" style="color: ${CONFIG.colors.danger};">
                ${data.ejecucion.fallidos}
            </td>
            <td class="text-center" style="color: ${CONFIG.colors.warning};">
                ${data.ejecucion.sin_ejecutar}
            </td>
            <td class="text-center">
                <span class="badge ${this.getBadgeClass(coberturaTotal)}">${coberturaTotal}%</span>
            </td>
            <td class="text-center">
                <span class="badge ${this.getBadgeClass(exitoTotal)}">${exitoTotal}%</span>
            </td>
        `;
        tbody.appendChild(totalRow);
    },

    // Tabla de Hallazgos por Promoción
    populateHallazgosPromocionTable() {
        const tbody = document.getElementById('tbodyHallazgosPromocion');
        if (!tbody) return;

        const data = DataManager.getData();
        const porPromocion = data.hallazgos.por_promocion;

        tbody.innerHTML = '';

        Object.entries(porPromocion).forEach(([tipo, valores]) => {
            const tasaCierre = valores.total > 0 ? 
                ((valores.cerrados / valores.total) * 100).toFixed(1) : 0;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${tipo}</strong></td>
                <td class="text-center">${valores.total}</td>
                <td class="text-center" style="color: ${CONFIG.colors.success};">
                    <strong>${valores.cerrados}</strong>
                </td>
                <td class="text-center" style="color: ${CONFIG.colors.danger};">
                    <strong>${valores.abiertos}</strong>
                </td>
                <td class="text-center">
                    <span class="badge ${this.getBadgeClass(tasaCierre)}">${tasaCierre}%</span>
                </td>
            `;
            tbody.appendChild(row);
        });

        // Fila de totales
        const totalHallazgos = Object.values(porPromocion).reduce((sum, item) => sum + item.total, 0);
        const totalCerrados = Object.values(porPromocion).reduce((sum, item) => sum + item.cerrados, 0);
        const totalAbiertos = Object.values(porPromocion).reduce((sum, item) => sum + item.abiertos, 0);
        const tasaCierreTotal = totalHallazgos > 0 ? 
            ((totalCerrados / totalHallazgos) * 100).toFixed(1) : 0;

        const totalRow = document.createElement('tr');
        totalRow.style.fontWeight = 'bold';
        totalRow.style.backgroundColor = '#f8f9fa';
        totalRow.innerHTML = `
            <td><strong>TOTAL</strong></td>
            <td class="text-center">${totalHallazgos}</td>
            <td class="text-center" style="color: ${CONFIG.colors.success};">
                ${totalCerrados}
            </td>
            <td class="text-center" style="color: ${CONFIG.colors.danger};">
                ${totalAbiertos}
            </td>
            <td class="text-center">
                <span class="badge ${this.getBadgeClass(tasaCierreTotal)}">${tasaCierreTotal}%</span>
            </td>
        `;
        tbody.appendChild(totalRow);
    },

    // Obtener clase CSS para badge según porcentaje
    getBadgeClass(percentage) {
        const value = parseFloat(percentage);
        if (value >= 75) return 'badge-success';
        if (value >= 50) return 'badge-warning';
        return 'badge-danger';
    }
};
