/**
 * Configuration - Dashboard UAT Alpura
 * Configuración global de la aplicación
 */

const CONFIG = {
    // Información de la aplicación
    app: {
        name: 'Dashboard UAT - Sistema SPPD',
        version: '2.0.0',
        author: 'Alpura',
        description: 'Dashboard de Pruebas de Aceptación de Usuario'
    },

    // Archivos Excel requeridos
    files: {
        matriz: {
            name: 'Matriz de Pruebas UAT',
            sheet: 'Concentrado',
            columns: ['ID Escenario', 'Estatus', 'Tipo de Promoción']
        },
        hallazgos: {
            name: 'Hallazgos',
            sheet: 'Consolidado',
            columns: ['Descripción del Incidente', 'Tipo', 'Estado', 'Prioridad', 'Módulo']
        }
    },

    // Estados de las pruebas
    estados: {
        exitoso: 'Exitoso',
        fallido: 'Fallido',
        sinEjecutar: 'Sin Ejecución'
    },

    // Colores de los gráficos
    colors: {
        success: '#28a745',
        danger: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8',
        primary: '#667eea',
        secondary: '#764ba2',
        chart: {
            palette: ['#667eea', '#764ba2', '#f093fb', '#28a745', '#dc3545', '#ffc107', '#17a2b8']
        }
    },

    // Configuración de gráficos
    charts: {
        defaultOptions: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        },
        animations: {
            tension: {
                duration: 1000,
                easing: 'easeInOutQuad',
                from: 1,
                to: 0
            }
        }
    },

    // Configuración de almacenamiento local
    storage: {
        keys: {
            resumenEjecutivo: 'dashboard_resumen_ejecutivo',
            ultimaActualizacion: 'dashboard_ultima_actualizacion',
            datos: 'dashboard_datos'
        }
    },

    // Configuración de PDF
    pdf: {
        filename: 'Dashboard_UAT_Alpura',
        scale: 2,
        quality: 0.95,
        format: 'a4',
        orientation: 'portrait'
    },

    // Enlaces externos
    links: {
        googleSheets: 'https://docs.google.com/spreadsheets/d/1vTF9fG6nKojdoYr9k25yq4wP4GQ6_WWzbQ_PEunXx2o/edit?usp=sharing'
    },

    // Mensajes del sistema
    messages: {
        success: {
            fileLoaded: 'Archivo cargado correctamente',
            pdfGenerated: 'PDF generado exitosamente',
            dataSaved: 'Datos guardados correctamente'
        },
        error: {
            fileLoad: 'Error al cargar el archivo',
            invalidFile: 'Archivo inválido o formato incorrecto',
            missingSheet: 'No se encontró la pestaña requerida',
            pdfGeneration: 'Error al generar el PDF'
        },
        warning: {
            noData: 'No hay datos disponibles',
            incompleteData: 'Datos incompletos'
        },
        info: {
            loading: 'Cargando datos...',
            processing: 'Procesando información...',
            generating: 'Generando PDF...'
        }
    },

    // Configuración de debug
    debug: {
        enabled: false, // Cambiar a true para modo desarrollo
        logLevel: 'info' // 'info', 'warn', 'error'
    }
};

// Freeze configuration para evitar modificaciones accidentales
Object.freeze(CONFIG);
Object.freeze(CONFIG.app);
Object.freeze(CONFIG.files);
Object.freeze(CONFIG.estados);
Object.freeze(CONFIG.colors);
Object.freeze(CONFIG.charts);
Object.freeze(CONFIG.storage);
Object.freeze(CONFIG.pdf);
Object.freeze(CONFIG.links);
Object.freeze(CONFIG.messages);
Object.freeze(CONFIG.debug);

// Log de configuración en modo debug
if (CONFIG.debug.enabled) {
    console.log('📋 Configuración cargada:', CONFIG);
}
