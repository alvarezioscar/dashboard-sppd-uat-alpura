/**
 * Data Management - Dashboard UAT Alpura
 * Gestión y estructura de datos de la aplicación
 */

const DataManager = {
    // Datos actuales del dashboard
    currentData: {
        ejecucion: {
            total_casos: 85,
            exitosos: 16,
            fallidos: 8,
            sin_ejecutar: 61,
            por_tipo: [
                {tipo: "BLO", exitosos: 1, fallidos: 2, sin_ejecutar: 3, total: 6},
                {tipo: "CAS", exitosos: 1, fallidos: 2, sin_ejecutar: 18, total: 21},
                {tipo: "DEG", exitosos: 1, fallidos: 1, sin_ejecutar: 7, total: 9},
                {tipo: "ESP", exitosos: 9, fallidos: 1, sin_ejecutar: 11, total: 21},
                {tipo: "HIB", exitosos: 2, fallidos: 1, sin_ejecutar: 11, total: 14},
                {tipo: "RAP", exitosos: 2, fallidos: 1, sin_ejecutar: 11, total: 14}
            ]
        },
        hallazgos: {
            total_hallazgos: 29,
            total_reportes: 35,
            por_prioridad: {"Media": 27, "Alta": 1},
            por_severidad: {"Media": 27, "Alta": 1},
            por_estado: {"Pruebas": 15, "Cerrado": 10, "En atención": 3, "Reabierto": 1},
            por_modulo: {
                "Catálogos": 6, "Reportes": 5, "Promoción Especial": 4,
                "Promoción Hibrida": 4, "Promoción Degustación": 3,
                "Administración de Folios": 2, "Promoción Bloqueo": 2,
                "Otros": 1, "Promoción Rappel": 1, "Promoción Cascada": 1
            },
            por_tipo: {"Funcionalidad": 14, "Mejora": 9, "Datos": 6},
            por_promocion: {
                "ESP": {total: 12, cerrados: 3, abiertos: 9},
                "DEG": {total: 4, cerrados: 1, abiertos: 3},
                "HIB": {total: 4, cerrados: 2, abiertos: 2},
                "BLO": {total: 2, cerrados: 1, abiertos: 1},
                "CAS": {total: 1, cerrados: 0, abiertos: 1},
                "RAP": {total: 1, cerrados: 0, abiertos: 1},
                "Otros": {total: 5, cerrados: 3, abiertos: 2}
            }
        },
        tasa_exito: 18.82
    },

    // Obtener datos actuales
    getData() {
        return this.currentData;
    },

    // Actualizar datos
    setData(newData) {
        this.currentData = { ...this.currentData, ...newData };
        this.saveToStorage();
    },

    // Calcular métricas
    calculateMetrics() {
        const { ejecucion } = this.currentData;
        const ejecutados = ejecucion.exitosos + ejecucion.fallidos;
        
        return {
            tasa_ejecucion: ((ejecutados / ejecucion.total_casos) * 100).toFixed(1),
            tasa_exito: ((ejecucion.exitosos / ejecucion.total_casos) * 100).toFixed(1),
            tasa_fallo: ((ejecucion.fallidos / ejecucion.total_casos) * 100).toFixed(1)
        };
    },

    // Guardar en localStorage
    saveToStorage() {
        try {
            localStorage.setItem(CONFIG.storage.keys.datos, JSON.stringify(this.currentData));
            localStorage.setItem(CONFIG.storage.keys.ultimaActualizacion, new Date().toISOString());
        } catch (error) {
            console.error('Error al guardar datos:', error);
        }
    },

    // Cargar desde localStorage
    loadFromStorage() {
        try {
            const stored = localStorage.getItem(CONFIG.storage.keys.datos);
            if (stored) {
                this.currentData = JSON.parse(stored);
            }
        } catch (error) {
            console.error('Error al cargar datos:', error);
        }
    }
};
