# 🎨 Guía de Configuración para Visual Studio Code

## 📦 Instalación del Proyecto

### 1. Descargar y Extraer

```bash
# Descomprimir el ZIP
unzip Dashboard_UAT_Modular_v2.zip

# Navegar al directorio
cd dashboard-uat-project
```

### 2. Abrir en VS Code

```bash
# Desde terminal
code .

# O arrastra la carpeta a VS Code
```

## 🔧 Extensiones Recomendadas

### Instalar Extensiones Esenciales

1. **Live Server** (ritwickdey.LiveServer)
   - Servidor de desarrollo con recarga automática
   - Click derecho en index.html → "Open with Live Server"

2. **Prettier** (esbenp.prettier-vscode)
   - Formateador de código automático
   - Formatea al guardar

3. **ESLint** (dbaeumer.vscode-eslint)
   - Linter para JavaScript
   - Detecta errores en tiempo real

4. **Auto Rename Tag** (formulahendry.auto-rename-tag)
   - Renombra tags HTML automáticamente

5. **Path Intellisense** (christian-kohler.path-intellisense)
   - Autocompletado de rutas de archivos

6. **CSS Peek** (pranaygp.vscode-css-peek)
   - Ve definiciones de CSS desde HTML

### Instalar Todas las Extensiones

Crea `.vscode/extensions.json`:

```json
{
  "recommendations": [
    "ritwickdey.LiveServer",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense",
    "pranaygp.vscode-css-peek",
    "ms-vscode.vscode-typescript-next",
    "oderwat.indent-rainbow",
    "naumovs.color-highlight"
  ]
}
```

VS Code te sugerirá instalarlas automáticamente.

## ⚙️ Configuración de Workspace

El proyecto ya incluye `.vscode/settings.json` con:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "files.eol": "\n",
  "liveServer.settings.port": 8000,
  "files.insertFinalNewline": true,
  "files.trimTrailingWhitespace": true
}
```

### Personalizar Configuración

Para agregar más configuraciones:

1. Presiona `Ctrl + ,` (o `Cmd + ,` en Mac)
2. Busca "Settings (JSON)"
3. Agrega tus preferencias

## 🚀 Ejecutar el Proyecto

### Método 1: Live Server (Recomendado)

1. Click derecho en `index.html`
2. Selecciona **"Open with Live Server"**
3. Se abrirá automáticamente en: `http://localhost:8000`

### Método 2: Terminal Integrada

```bash
# Presiona Ctrl + ` para abrir terminal

# Con Python
python -m http.server 8000

# Con Node.js
npx http-server -p 8000
```

### Método 3: Abrir Directamente

Simplemente abre `index.html` en tu navegador (tiene limitaciones con CORS)

## 📝 Atajos de Teclado Útiles

### Navegación

- `Ctrl + P` - Búsqueda rápida de archivos
- `Ctrl + Shift + F` - Buscar en todos los archivos
- `Ctrl + Click` - Ir a definición
- `F12` - Ir a definición (alternativa)
- `Alt + ←` - Volver atrás
- `Alt + →` - Ir adelante

### Edición

- `Ctrl + D` - Seleccionar siguiente ocurrencia
- `Ctrl + Shift + L` - Seleccionar todas las ocurrencias
- `Alt + ↑/↓` - Mover línea arriba/abajo
- `Shift + Alt + ↑/↓` - Copiar línea arriba/abajo
- `Ctrl + /` - Comentar/descomentar línea
- `Shift + Alt + F` - Formatear documento

### Multi-cursor

- `Alt + Click` - Agregar cursor
- `Ctrl + Alt + ↑/↓` - Agregar cursor arriba/abajo
- `Ctrl + Shift + L` - Agregar cursor en todas las ocurrencias

## 🎯 Estructura de Trabajo Recomendada

### Layout de Ventanas

```
┌─────────────────┬──────────────────┐
│                 │                  │
│   Explorador    │    Editor        │
│   de Archivos   │    Principal     │
│                 │                  │
├─────────────────┴──────────────────┤
│         Terminal Integrada         │
└────────────────────────────────────┘
```

Para configurar:

1. `Ver → Apariencia → Layout del Panel` → **Bottom**
2. `Ver → Apariencia → Mostrar Barra Lateral` → ✓

### Pestañas Sugeridas

1. **index.html** - Estructura principal
2. **css/layout.css** - Estilos de estructura
3. **js/dashboard.js** - Lógica principal
4. **js/config.js** - Configuración

Usa `Ctrl + Tab` para navegar entre pestañas

## 🔍 Debugging en VS Code

### Chrome DevTools Integration

1. Instala extensión: **Debugger for Chrome**
2. Crea `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome",
      "url": "http://localhost:8000",
      "webRoot": "${workspaceFolder}"
    }
  ]
}
```

3. Presiona `F5` para iniciar debugging

### Breakpoints

- Click en el margen izquierdo del editor (número de línea)
- `F9` para toggle breakpoint
- `F5` para continuar
- `F10` para step over
- `F11` para step into

## 📦 Tareas Automatizadas

Crea `.vscode/tasks.json`:

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Iniciar Servidor",
      "type": "shell",
      "command": "python -m http.server 8000",
      "problemMatcher": [],
      "presentation": {
        "reveal": "always",
        "panel": "new"
      }
    },
    {
      "label": "Formatear Todo",
      "type": "shell",
      "command": "npx prettier --write .",
      "problemMatcher": []
    }
  ]
}
```

Ejecutar tarea: `Ctrl + Shift + P` → "Tasks: Run Task"

## 🎨 Snippets Personalizados

Crea snippets para código repetitivo:

`Ctrl + Shift + P` → "Preferences: Configure User Snippets" → "javascript.json"

```json
{
  "Console Log": {
    "prefix": "cl",
    "body": [
      "console.log('$1:', $1);"
    ]
  },
  "Dashboard Function": {
    "prefix": "dashfunc",
    "body": [
      "/**",
      " * $1",
      " */",
      "$2() {",
      "    $3",
      "}"
    ]
  }
}
```

## 🔧 Comandos Útiles de VS Code

### Paleta de Comandos

`Ctrl + Shift + P` para abrir, luego:

- **Reload Window** - Reiniciar VS Code
- **Format Document** - Formatear archivo actual
- **Go to Symbol** - Navegar por funciones
- **Change Language Mode** - Cambiar sintaxis
- **Toggle Word Wrap** - Activar salto de línea

### Terminal

`Ctrl + `` (backtick) para abrir/cerrar terminal

Comandos útiles:
```bash
# Ver archivos modificados
git status

# Crear nueva rama
git checkout -b feature/nueva-funcionalidad

# Instalar dependencias (si las hay)
npm install
```

## 📊 Panel de Problemas

`Ctrl + Shift + M` para ver errores y warnings

- **Errores de JavaScript** - ESLint los detectará
- **Errores de CSS** - VS Code los resaltará
- **Links rotos** - Path Intellisense los detectará

## 🌈 Temas Recomendados

### Instalar Tema

1. `Ctrl + K, Ctrl + T` - Selector de temas
2. **Material Theme** - Tema popular
3. **One Dark Pro** - Tema oscuro
4. **Dracula** - Tema popular oscuro

### Iconos de Archivos

1. Extensión: **vscode-icons** o **Material Icon Theme**
2. `Ctrl + Shift + P` → "File Icon Theme"

## 🔗 Git Integration

### Uso Básico

1. **Source Control** (`Ctrl + Shift + G`)
2. Stage cambios (click en `+`)
3. Commit (ícono ✓)
4. Push (ícono ↑)

### Ver Cambios

- `Ctrl + Shift + G` - Panel de Git
- Click en archivo para ver diff
- Rollback: Click derecho → "Discard Changes"

## 📱 Emmet para HTML/CSS

Ya viene integrado en VS Code:

```html
<!-- Escribe y presiona Tab -->
.container>.row>.col*3
<!-- Se expande a: -->
<div class="container">
  <div class="row">
    <div class="col"></div>
    <div class="col"></div>
    <div class="col"></div>
  </div>
</div>
```

## 🆘 Solución de Problemas

### Live Server no funciona

```bash
# Reinstalar extensión
1. Desinstalar Live Server
2. Recargar VS Code
3. Reinstalar Live Server
```

### Prettier no formatea

```bash
# Verificar que esté configurado
Ctrl + , → Buscar "default formatter"
Seleccionar: Prettier
```

### ESLint no detecta errores

```bash
# Instalar ESLint globalmente
npm install -g eslint

# Crear configuración
npx eslint --init
```

## 📚 Recursos Adicionales

- [VS Code Docs](https://code.visualstudio.com/docs)
- [Emmet Cheatsheet](https://docs.emmet.io/cheat-sheet/)
- [Git con VS Code](https://code.visualstudio.com/docs/editor/versioncontrol)

---

**¡Listo para desarrollar!** 🚀

Con esta configuración, tendrás un entorno de desarrollo profesional para trabajar en el Dashboard UAT de Alpura.
