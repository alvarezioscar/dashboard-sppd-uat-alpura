# 📊 Dashboard UAT - Alpura SPPD (Versión Modular)

## 🎯 Descripción del Proyecto

Dashboard interactivo para monitoreo de Pruebas de Aceptación de Usuario (UAT) del Sistema SPPD de Alpura. **Versión modular** con arquitectura escalable y fácil de mantener.

## 📁 Estructura del Proyecto

```
dashboard-uat-project/
│
├── index.html                  # Página principal
│
├── css/                        # Hojas de estilo
│   ├── normalize.css          # Reset CSS
│   ├── variables.css          # Variables CSS (colores, espaciados)
│   ├── layout.css             # Estructura y layout
│   ├── components.css         # Componentes reutilizables
│   ├── responsive.css         # Estilos responsive
│   └── print.css              # Estilos para impresión
│
├── js/                         # Scripts JavaScript
│   ├── config.js              # Configuración global
│   ├── data.js                # Gestión de datos
│   ├── charts.js              # Gráficos (Chart.js)
│   ├── tables.js              # Tablas dinámicas
│   ├── fileHandler.js         # Carga de archivos Excel
│   ├── pdfExporter.js         # Exportación a PDF
│   ├── storage.js             # LocalStorage management
│   ├── utils.js               # Utilidades generales
│   ├── dashboard.js           # Lógica principal del dashboard
│   └── app.js                 # Inicialización de la app
│
├── images/                     # Imágenes y recursos
│   ├── alpura-logo.png        # Logo de Alpura
│   └── favicon.png            # Favicon
│
├── data/                       # Datos de ejemplo (opcional)
│   ├── ejemplo-matriz.xlsx    # Archivo de ejemplo
│   └── ejemplo-hallazgos.xlsx # Archivo de ejemplo
│
├── docs/                       # Documentación adicional
│   ├── INSTALACION.md         # Guía de instalación
│   ├── API.md                 # Documentación de funciones
│   └── CONTRIBUIR.md          # Guía para contribuidores
│
└── README.md                   # Este archivo

```

## 🚀 Inicio Rápido

### Opción 1: Abrir Directamente

1. Abre `index.html` en tu navegador
2. ¡Listo! El dashboard está funcionando

### Opción 2: Servidor Local (Recomendado)

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (http-server)
npx http-server -p 8000

# Con PHP
php -S localhost:8000
```

Accede a: `http://localhost:8000`

### Opción 3: Visual Studio Code

1. Instala la extensión **Live Server**
2. Abre la carpeta del proyecto en VS Code
3. Click derecho en `index.html` → **Open with Live Server**

## 🛠️ Desarrollo en Visual Studio Code

### Extensiones Recomendadas

```json
{
  "recommendations": [
    "ritwickdey.LiveServer",           // Live Server
    "esbenp.prettier-vscode",          // Prettier
    "dbaeumer.vscode-eslint",          // ESLint
    "formulahendry.auto-rename-tag",   // Auto Rename Tag
    "bradlc.vscode-tailwindcss",       // Tailwind (si se usa)
    "ms-vscode.vscode-typescript-next" // TypeScript
  ]
}
```

### Configuración de VS Code

Crea `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "files.eol": "\n",
  "files.insertFinalNewline": true,
  "files.trimTrailingWhitespace": true,
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[css]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[html]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

## 📚 Arquitectura del Proyecto

### Flujo de Datos

```
Usuario carga archivo Excel
         ↓
  FileHandler.js procesa
         ↓
   Data.js actualiza datos
         ↓
  Dashboard.js coordina actualización
         ↓
  Charts.js y Tables.js renderizan
```

### Módulos Principales

#### 1. config.js
- Configuración global
- Constantes
- Colores y estilos

#### 2. data.js
- Gestión del estado
- Cálculo de métricas
- Persistencia (localStorage)

#### 3. charts.js
- Creación de gráficos
- Actualización dinámica
- Personalización de Chart.js

#### 4. fileHandler.js
- Lectura de archivos Excel
- Validación de datos
- Procesamiento de hojas

#### 5. dashboard.js
- Coordinación general
- Actualización del UI
- Manejo de eventos

## 🎨 Personalización

### Cambiar Colores

Edita `css/variables.css`:

```css
:root {
    --primary-color: #667eea;    /* Tu color primario */
    --secondary-color: #764ba2;  /* Tu color secundario */
    /* ... más variables */
}
```

### Modificar Configuración

Edita `js/config.js`:

```javascript
const CONFIG = {
    app: {
        name: 'Tu Dashboard',
        version: '2.0.0'
    },
    // ... más configuraciones
};
```

### Agregar Nuevos Gráficos

1. Agrega un `<canvas>` en `index.html`
2. Crea la función en `js/charts.js`
3. Llama la función desde `dashboard.js`

## 📦 Librerías Utilizadas

- **Chart.js 4.4.0** - Gráficos interactivos
- **html2canvas 1.4.1** - Captura de pantalla
- **jsPDF 2.5.1** - Generación de PDF
- **SheetJS (xlsx) 0.18.5** - Lectura de Excel
- **Font Awesome 6.4.0** - Iconos

## 🔧 Scripts Disponibles

### Generar Build para Producción

```bash
# Minificar CSS
npm run build:css

# Minificar JavaScript
npm run build:js

# Build completo
npm run build
```

### Linter y Formateo

```bash
# Ejecutar ESLint
npm run lint

# Formatear código
npm run format
```

## 📤 Publicación

### GitHub Pages

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/usuario/dashboard-uat.git
git push -u origin main

# Activar GitHub Pages en Settings
```

### Netlify

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

## 🐛 Solución de Problemas

### Los gráficos no se muestran

- Verifica que Chart.js esté cargado
- Revisa la consola del navegador
- Asegúrate de que los datos estén correctos

### Archivos Excel no se cargan

- Verifica el formato del archivo
- Asegúrate de que tengan las pestañas correctas
- Revisa que las columnas coincidan

### El PDF no se genera

- Usa el botón de impresión del navegador
- Selecciona "Guardar como PDF"
- Funciona mejor en Google Chrome

## 📝 Tareas Pendientes

- [ ] Agregar tests unitarios (Jest)
- [ ] Implementar TypeScript
- [ ] Agregar modo oscuro
- [ ] Crear versión PWA
- [ ] Agregar internacionalización (i18n)
- [ ] Optimizar para SEO

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es propiedad de **Alpura** y está desarrollado para uso interno.

## 👥 Autores

- **Equipo Alpura** - Desarrollo y mantenimiento

## 📞 Soporte

- 📧 Email: soporte-it@alpura.com
- 📱 Interno: IT Support Alpura

---

**Versión**: 2.0.0  
**Última actualización**: Noviembre 2025  
**Desarrollado para**: Alpura SPPD Project
