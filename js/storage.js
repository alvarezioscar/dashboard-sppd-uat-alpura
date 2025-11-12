/**
 * Storage Module - Dashboard UAT Alpura
 * Gestión de almacenamiento local (localStorage)
 */

const Storage = {
    // Inicializar storage
    init() {
        console.log('💾 Inicializando almacenamiento local...');
        this.checkAvailability();
        console.log('✅ Almacenamiento listo');
    },

    // Verificar disponibilidad de localStorage
    checkAvailability() {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            console.warn('⚠️ localStorage no disponible');
            return false;
        }
    },

    // Guardar resumen ejecutivo
    saveResumenEjecutivo(content) {
        try {
            localStorage.setItem(CONFIG.storage.keys.resumenEjecutivo, content);
            localStorage.setItem(CONFIG.storage.keys.ultimaActualizacion, new Date().toISOString());
            return true;
        } catch (error) {
            console.error('Error al guardar resumen:', error);
            return false;
        }
    },

    // Obtener resumen ejecutivo
    getResumenEjecutivo() {
        try {
            return localStorage.getItem(CONFIG.storage.keys.resumenEjecutivo);
        } catch (error) {
            console.error('Error al cargar resumen:', error);
            return null;
        }
    },

    // Guardar datos completos
    saveData(data) {
        try {
            localStorage.setItem(CONFIG.storage.keys.datos, JSON.stringify(data));
            localStorage.setItem(CONFIG.storage.keys.ultimaActualizacion, new Date().toISOString());
            return true;
        } catch (error) {
            console.error('Error al guardar datos:', error);
            return false;
        }
    },

    // Obtener datos guardados
    getData() {
        try {
            const data = localStorage.getItem(CONFIG.storage.keys.datos);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error al cargar datos:', error);
            return null;
        }
    },

    // Obtener última actualización
    getLastUpdate() {
        try {
            return localStorage.getItem(CONFIG.storage.keys.ultimaActualizacion);
        } catch (error) {
            console.error('Error al obtener última actualización:', error);
            return null;
        }
    },

    // Limpiar todo el almacenamiento
    clearAll() {
        try {
            Object.values(CONFIG.storage.keys).forEach(key => {
                localStorage.removeItem(key);
            });
            console.log('✅ Almacenamiento limpiado');
            return true;
        } catch (error) {
            console.error('Error al limpiar almacenamiento:', error);
            return false;
        }
    },

    // Obtener tamaño usado
    getStorageSize() {
        let total = 0;
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                total += localStorage[key].length + key.length;
            }
        }
        return (total / 1024).toFixed(2); // KB
    }
};
