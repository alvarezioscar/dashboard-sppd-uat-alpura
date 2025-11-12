/**
 * PDF Exporter Module - Dashboard UAT Alpura
 * Exportación a PDF (usa window.print())
 */

const PDFExporter = {
    // Exportar dashboard a PDF
    export() {
        console.log('📄 Preparando exportación a PDF...');
        
        // Preparar para impresión
        this.prepareForPrint();
        
        // Usar la función de impresión nativa del navegador
        window.print();
        
        // Restaurar después de la impresión
        setTimeout(() => {
            this.restoreAfterPrint();
        }, 1000);
    },

    // Preparar elementos para impresión
    prepareForPrint() {
        // Ocultar elementos que no deben imprimirse
        const hideElements = document.querySelectorAll('.no-print, .controls');
        hideElements.forEach(el => {
            el.dataset.originalDisplay = el.style.display;
            el.style.display = 'none';
        });

        // Ajustar gráficos para mejor calidad en PDF
        const charts = document.querySelectorAll('canvas');
        charts.forEach(canvas => {
            canvas.style.maxWidth = '100%';
            canvas.style.height = 'auto';
        });

        console.log('✅ Preparado para impresión');
    },

    // Restaurar elementos después de imprimir
    restoreAfterPrint() {
        const hideElements = document.querySelectorAll('.no-print, .controls');
        hideElements.forEach(el => {
            if (el.dataset.originalDisplay) {
                el.style.display = el.dataset.originalDisplay;
                delete el.dataset.originalDisplay;
            } else {
                el.style.display = '';
            }
        });

        console.log('✅ Restaurado después de impresión');
    }
};
