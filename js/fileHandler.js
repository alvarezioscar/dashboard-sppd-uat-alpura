/**
 * File Handler Module - Dashboard UAT Alpura
 * Manejo de carga de archivos Excel
 */

const FileHandler = {
    // Inicializar event listeners
    init() {
        console.log('📁 Inicializando manejador de archivos...');
        
        const fileMatriz = document.getElementById('fileMatriz');
        const fileHallazgos = document.getElementById('fileHallazgos');

        if (fileMatriz) {
            fileMatriz.addEventListener('change', (e) => this.handleMatrizFile(e));
        }

        if (fileHallazgos) {
            fileHallazgos.addEventListener('change', (e) => this.handleHallazgosFile(e));
        }

        console.log('✅ Manejador de archivos listo');
    },

    // Manejar archivo de Matriz de Pruebas
    async handleMatrizFile(event) {
        const file = event.target.files[0];
        if (!file) return;

        try {
            Utils.showNotification('Cargando archivo de matriz...', 'info');
            const data = await this.readExcelFile(file);
            
            // Validar que existe la pestaña correcta
            if (!data[CONFIG.files.matriz.sheet]) {
                throw new Error(`No se encontró la pestaña "${CONFIG.files.matriz.sheet}"`);
            }

            const sheet = data[CONFIG.files.matriz.sheet];
            const processedData = this.processMatrizData(sheet);
            
            // Actualizar datos
            DataManager.setData({ ejecucion: processedData });
            Dashboard.update();
            
            Utils.showNotification('✅ Matriz cargada correctamente', 'success');
            this.updateFileStatus(true, false);
        } catch (error) {
            console.error('Error al cargar matriz:', error);
            Utils.showNotification('❌ Error al cargar matriz: ' + error.message, 'error');
        }
    },

    // Manejar archivo de Hallazgos
    async handleHallazgosFile(event) {
        const file = event.target.files[0];
        if (!file) return;

        try {
            Utils.showNotification('Cargando archivo de hallazgos...', 'info');
            const data = await this.readExcelFile(file);
            
            // Validar que existe la pestaña correcta
            if (!data[CONFIG.files.hallazgos.sheet]) {
                throw new Error(`No se encontró la pestaña "${CONFIG.files.hallazgos.sheet}"`);
            }

            const sheet = data[CONFIG.files.hallazgos.sheet];
            const processedData = this.processHallazgosData(sheet);
            
            // Actualizar datos
            DataManager.setData({ hallazgos: processedData });
            Dashboard.update();
            
            Utils.showNotification('✅ Hallazgos cargados correctamente', 'success');
            this.updateFileStatus(false, true);
        } catch (error) {
            console.error('Error al cargar hallazgos:', error);
            Utils.showNotification('❌ Error al cargar hallazgos: ' + error.message, 'error');
        }
    },

    // Leer archivo Excel
    readExcelFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    
                    const result = {};
                    workbook.SheetNames.forEach(sheetName => {
                        result[sheetName] = XLSX.utils.sheet_to_json(
                            workbook.Sheets[sheetName],
                            { defval: '' }
                        );
                    });

                    resolve(result);
                } catch (error) {
                    reject(new Error('Error al leer el archivo Excel'));
                }
            };

            reader.onerror = () => reject(new Error('Error al leer el archivo'));
            reader.readAsArrayBuffer(file);
        });
    },

    // Procesar datos de Matriz de Pruebas
    processMatrizData(data) {
        const stats = {
            total_casos: data.length,
            exitosos: 0,
            fallidos: 0,
            sin_ejecutar: 0,
            por_tipo: {}
        };

        data.forEach(row => {
            const estatus = row['Estatus'] || row['Estado'] || '';
            const tipo = row['Tipo de Promoción'] || row['Tipo'] || 'Otros';

            // Contar por estatus
            if (estatus.toLowerCase().includes('exitoso')) {
                stats.exitosos++;
            } else if (estatus.toLowerCase().includes('fallido')) {
                stats.fallidos++;
            } else {
                stats.sin_ejecutar++;
            }

            // Contar por tipo
            if (!stats.por_tipo[tipo]) {
                stats.por_tipo[tipo] = {
                    tipo: tipo,
                    total: 0,
                    exitosos: 0,
                    fallidos: 0,
                    sin_ejecutar: 0
                };
            }

            stats.por_tipo[tipo].total++;
            if (estatus.toLowerCase().includes('exitoso')) {
                stats.por_tipo[tipo].exitosos++;
            } else if (estatus.toLowerCase().includes('fallido')) {
                stats.por_tipo[tipo].fallidos++;
            } else {
                stats.por_tipo[tipo].sin_ejecutar++;
            }
        });

        stats.por_tipo = Object.values(stats.por_tipo);
        return stats;
    },

    // Procesar datos de Hallazgos
    processHallazgosData(data) {
        const stats = {
            total_hallazgos: data.length,
            total_reportes: data.length,
            por_prioridad: {},
            por_severidad: {},
            por_estado: {},
            por_modulo: {},
            por_tipo: {},
            por_promocion: {}
        };

        data.forEach(row => {
            const prioridad = row['Prioridad'] || 'Sin clasificar';
            const estado = row['Estado'] || 'Sin estado';
            const modulo = row['Módulo'] || 'Otros';
            const tipo = row['Tipo'] || 'Sin tipo';
            const promocion = row['Tipo de Promoción'] || row['Promoción'] || 'Otros';

            // Contar por prioridad
            stats.por_prioridad[prioridad] = (stats.por_prioridad[prioridad] || 0) + 1;
            stats.por_severidad[prioridad] = (stats.por_severidad[prioridad] || 0) + 1;

            // Contar por estado
            stats.por_estado[estado] = (stats.por_estado[estado] || 0) + 1;

            // Contar por módulo
            stats.por_modulo[modulo] = (stats.por_modulo[modulo] || 0) + 1;

            // Contar por tipo
            stats.por_tipo[tipo] = (stats.por_tipo[tipo] || 0) + 1;

            // Contar por promoción
            if (!stats.por_promocion[promocion]) {
                stats.por_promocion[promocion] = {
                    total: 0,
                    cerrados: 0,
                    abiertos: 0
                };
            }
            stats.por_promocion[promocion].total++;

            if (estado.toLowerCase().includes('cerrado')) {
                stats.por_promocion[promocion].cerrados++;
            } else {
                stats.por_promocion[promocion].abiertos++;
            }
        });

        return stats;
    },

    // Actualizar estado visual de archivos cargados
    updateFileStatus(matrizLoaded, hallazgosLoaded) {
        const status = document.getElementById('fileStatus');
        if (!status) return;

        const currentData = DataManager.getData();
        const hasMatriz = matrizLoaded || currentData.ejecucion.total_casos > 0;
        const hasHallazgos = hallazgosLoaded || currentData.hallazgos.total_hallazgos > 0;

        if (hasMatriz && hasHallazgos) {
            status.style.display = 'flex';
            status.style.color = CONFIG.colors.success;
            status.innerHTML = '<i class="fas fa-check-circle"></i> Archivos cargados correctamente';
        } else if (hasMatriz || hasHallazgos) {
            status.style.display = 'flex';
            status.style.color = CONFIG.colors.warning;
            status.innerHTML = '<i class="fas fa-exclamation-circle"></i> Cargue ambos archivos para datos completos';
        } else {
            status.style.display = 'none';
        }
    }
};
