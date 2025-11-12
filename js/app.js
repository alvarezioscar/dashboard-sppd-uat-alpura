/**
 * Application Initialization - Dashboard UAT Alpura
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    console.log(`🚀 ${CONFIG.app.name} v${CONFIG.app.version}`);
    
    // Inicializar aplicación
    Dashboard.init();
    
    // Cargar datos guardados
    DataManager.loadFromStorage();
    
    // Actualizar dashboard con datos iniciales
    Dashboard.update();
    
    // Ocultar pantalla de carga
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }, 1000);
    
    // Actualizar fecha de última actualización
    Utils.updateLastUpdateTime();
    
    console.log('✅ Dashboard inicializado correctamente');
});

// Manejo de errores globales
window.addEventListener('error', (event) => {
    console.error('❌ Error global:', event.error);
    if (CONFIG.debug.enabled) {
        Utils.showNotification(event.message, 'error');
    }
});

// Manejo de promesas no capturadas
window.addEventListener('unhandledrejection', (event) => {
    console.error('❌ Promise rechazada:', event.reason);
    if (CONFIG.debug.enabled) {
        Utils.showNotification('Error en operación asíncrona', 'error');
    }
});

// Service Worker (opcional para PWA)
if ('serviceWorker' in navigator && CONFIG.pwa && CONFIG.pwa.enabled) {
    navigator.serviceWorker.register('/sw.js')
        .then(reg => console.log('✅ Service Worker registrado'))
        .catch(err => console.log('❌ Error en Service Worker:', err));
}
