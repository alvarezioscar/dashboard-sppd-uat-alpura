# 🚀 Inicio Rápido - Dashboard UAT Alpura (Versión Modular)

## ⚡ En 5 Minutos

### 1️⃣ Descomprimir el Proyecto

```bash
unzip Dashboard_UAT_Modular_v2.zip
cd dashboard-uat-project
```

### 2️⃣ Abrir en Visual Studio Code

```bash
code .
```

O arrastra la carpeta a VS Code

### 3️⃣ Instalar Live Server

1. Ve a Extensiones (`Ctrl + Shift + X`)
2. Busca "Live Server"
3. Instala la extensión de Ritwick Dey

### 4️⃣ Ejecutar el Dashboard

1. Click derecho en `index.html`
2. Selecciona **"Open with Live Server"**
3. ¡Tu dashboard está corriendo en `http://localhost:8000`!

---

## 📁 Estructura Rápida

```
dashboard-uat-project/
├── index.html           ← Página principal
├── css/                 ← Estilos (6 archivos)
├── js/                  ← JavaScript (10 archivos)
├── images/              ← Logo de Alpura
└── docs/                ← Documentación
```

---

## 🎯 Archivos Principales para Editar

### Para Cambiar Colores
📝 Edita: `css/variables.css`

### Para Modificar la Lógica
📝 Edita: `js/dashboard.js`

### Para Cambiar la Estructura
📝 Edita: `index.html`

### Para Ajustar Configuración
📝 Edita: `js/config.js`

---

## 🔧 Comandos Útiles

### Formatear Todo el Código
```bash
Shift + Alt + F
```

### Buscar Archivos
```bash
Ctrl + P
```

### Buscar en Todo el Proyecto
```bash
Ctrl + Shift + F
```

### Abrir Terminal
```bash
Ctrl + `
```

---

## 📚 Flujo de Trabajo Típico

### 1. Modificar un Archivo

```javascript
// Ejemplo: Cambiar color primario en css/variables.css
:root {
    --primary-color: #FF5733;  /* Tu nuevo color */
}
```

### 2. Guardar

```bash
Ctrl + S
```

### 3. Ver Cambios Automáticamente

Live Server recargará el navegador automáticamente ✨

---

## 🎨 Personalización Rápida

### Cambiar el Logo

1. Coloca tu logo en `images/`
2. Edita `index.html`, busca:
```html
<img src="images/alpura-logo.png" ...>
```
3. Cambia la ruta a tu nuevo logo

### Cambiar Título

Edita `index.html`:
```html
<h1>Tu Título Aquí</h1>
```

### Agregar Nuevos Gráficos

1. Agrega un `<canvas>` en `index.html`:
```html
<canvas id="miNuevoGrafico"></canvas>
```

2. Crea el gráfico en `js/charts.js`

---

## 🐛 Problemas Comunes

### ❌ Live Server no funciona

**Solución:**
1. Abre el proyecto desde la carpeta raíz
2. Verifica que index.html esté en la raíz
3. Reinstala Live Server si es necesario

### ❌ Los archivos no se cargan

**Solución:**
- Usa Live Server (no abras el HTML directamente)
- Verifica las rutas relativas en index.html

### ❌ Los cambios no se ven

**Solución:**
```bash
# Recarga forzada en el navegador
Ctrl + Shift + R  (Windows/Linux)
Cmd + Shift + R   (Mac)
```

---

## 📖 Documentación Completa

- 📘 **README.md** - Documentación principal
- 🎨 **docs/VSCODE_SETUP.md** - Configuración detallada de VS Code
- ⚙️ **CONFIGURACION.md** - Guía de publicación

---

## 🆘 ¿Necesitas Ayuda?

### Consulta la Documentación

```bash
# En VS Code, abre:
- README.md
- docs/VSCODE_SETUP.md
```

### Revisa la Consola del Navegador

```bash
# En el navegador:
F12 → Console
```

Verás logs de:
- ✅ Inicialización correcta
- ❌ Errores si algo falla
- 📊 Datos cargados

---

## ✅ Checklist de Inicio

- [ ] Proyecto descomprimido
- [ ] VS Code abierto en la carpeta correcta
- [ ] Live Server instalado
- [ ] Dashboard corriendo en localhost:8000
- [ ] Sin errores en la consola
- [ ] Logo de Alpura visible
- [ ] Gráficos renderizados

---

## 🎉 ¡Listo!

Ya tienes todo configurado para empezar a desarrollar.

### Próximos Pasos

1. ✅ Familiarízate con la estructura
2. ✅ Lee la documentación en `README.md`
3. ✅ Haz tu primer cambio (cambia un color)
4. ✅ Guarda y ve el resultado
5. ✅ Empieza a personalizar

---

**Versión**: 2.0.0  
**Desarrollado para**: Alpura SPPD Project  
**Última actualización**: Noviembre 2025

¡Feliz desarrollo! 🚀
