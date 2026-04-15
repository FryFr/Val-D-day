# 🌌 Val-Verso — Invitación de Cumpleaños Interactiva

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Firebase Hosting](https://img.shields.io/badge/Firebase_Hosting-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?style=for-the-badge&logo=google&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge)

**Invitación web interactiva con temática de multiverso para la celebración de cumpleaños "Val-Verso". Sobre animado en 3D, galerías de fotos polaroid, contadores regresivos en tiempo real y mapa embebido — todo sin frameworks.**

[Demo](#-demo) · [Características](#-características) · [Instalación](#-instalación) · [Personalización](#-personalización) · [Despliegue](#-despliegue)

</div>

---

## 📋 Tabla de Contenidos

- [¿Qué es este proyecto?](#-qué-es-este-proyecto)
- [Demo](#-demo)
- [Características](#-características)
- [Stack Tecnológico](#-stack-tecnológico)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación](#-instalación)
- [Personalización](#-personalización)
- [Despliegue](#-despliegue)
- [Roadmap](#-roadmap)
- [Contribuciones](#-contribuciones)
- [Créditos](#-créditos)
- [Licencia](#-licencia)

---

## 🎉 ¿Qué es este proyecto?

**Val-Verso** es una invitación de cumpleaños completamente interactiva construida con HTML, CSS y JavaScript vanilla. Inspirada en el concepto de multiverso, los invitados reciben un enlace que les presenta un sobre animado en 3D con sello de lacre. Al tocarlo, se abre con una animación fluida y revela el contenido del evento: galería de fotos tipo polaroid, dos contadores regresivos simultáneos, detalles de logística con mapa embebido de Google Maps, y un botón de confirmación de asistencia por WhatsApp.

Todo sin frameworks, sin backend, sin dependencias instalables — **funciona con solo abrir el `index.html`.**

---

## 🎬 Demo

> 📸 *Agrega aquí un GIF o screenshot del sobre abriéndose y la pantalla principal.*

```
[ GIF de la animación del sobre → contenido principal ]
```

---

## ✨ Características

- 💌 **Sobre animado en 3D** con perspectiva CSS, flap que se abre y sello de lacre con la letra V
- ✨ **Partículas de destellos** flotantes generadas dinámicamente en el fondo
- 📸 **Galería polaroid** con fotos inclinadas y efecto hover
- ⏱️ **Doble contador regresivo en tiempo real** — uno para el cumpleaños y otro para la celebración
- 🎭 **Sección "Tarde de Vales"** con reglas del concurso de disfraces y premios
- 📍 **Mapa embebido de Google Maps** con toggle show/hide animado
- 🖼️ **Galería flotante de recuerdos** dispersa verticalmente por toda la página con animaciones CSS
- 📱 **Totalmente responsive** — funciona en móvil, tablet y escritorio
- 💬 **Confirmación de asistencia directa por WhatsApp** con un clic
- 🎈 **Globos animados** flotando en el fondo del hero
- 🔥 **Configurado para Firebase Hosting** — deploy con un solo comando

---

## 🛠 Stack Tecnológico

| Capa | Tecnología | Notas |
|---|---|---|
| Estructura | HTML5 | Sin frameworks |
| Estilos | CSS3 | Variables, animaciones, `perspective`, `preserve-3d` |
| Lógica | JavaScript Vanilla | Sin jQuery ni librerías |
| Tipografías | Google Fonts | Plus Jakarta Sans + Outfit |
| Iconos | Material Symbols Outlined | Google Icons CDN |
| Mapa | Google Maps Embed API | iFrame embebido, sin API key |
| Hosting | Firebase Hosting | `firebase.json` incluido |
| Imágenes | JPEG local | Carpeta `Images/` (no versionada) |

> ⚡ **Cero dependencias instalables.** No hay `package.json`, no hay `node_modules`. Abre y funciona.

---

## 📁 Estructura del Proyecto

```
Val-D-day/
│
├── index.html              # Página principal — toda la estructura del evento
├── style.css               # Estilos globales, animaciones y responsive
├── script.js               # Lógica: sobre, contadores, galería flotante, mapa
├── firebase.json           # Configuración de Firebase Hosting
├── .gitignore              # Excluye Images/ y archivos de Firebase locales
│
└── Images/                 # ⚠️ NO versionada (ver .gitignore)
    ├── 1.jpeg  → 5.jpeg    # Usadas en polaroids y collage de secciones
    └── 6.jpeg  → 24.jpeg   # Galería flotante dispersa en la página
```

> ⚠️ **Importante:** la carpeta `Images/` está excluida del repositorio vía `.gitignore`. Si clonás el proyecto, vas a necesitar agregar tus propias fotos numeradas del `1.jpeg` al `24.jpeg` para que la galería funcione completa.

### ¿Qué hace cada archivo?

**`index.html`** — Contiene dos vistas: `#entrance-view` (el sobre) y `#main-view` (el evento). JavaScript hace el crossfade entre ellas al abrir el sobre.

**`style.css`** — Maneja la transformación 3D del sobre (`rotateX`), los keyframes de los globos, destellos, polaroids, contadores y el layout responsive.

**`script.js`** — Cinco módulos:
1. Generación de partículas sparkle
2. Lógica de apertura del sobre + crossfade
3. Dos contadores regresivos con `setInterval`
4. Toggle del mapa
5. Galería flotante de recuerdos con posicionamiento aleatorio

**`firebase.json`** — Configuración mínima de Firebase Hosting que sirve los archivos estáticos del directorio raíz.

---

## 🚀 Instalación

### Opción A — Abrir localmente *(más simple)*

```bash
# 1. Cloná el repositorio
git clone https://github.com/Nicolas211202/Val-D-day.git

# 2. Entrá a la carpeta
cd Val-D-day

# 3. Agregá tus imágenes en Images/ (1.jpeg a 24.jpeg)

# 4. Abrí en tu navegador
# Windows
start index.html
# macOS
open index.html
# Linux
xdg-open index.html
```

> ✅ No necesitás instalar nada más. El proyecto es 100% estático.

### Opción B — Servidor local *(recomendado para desarrollo)*

Si querés evitar restricciones de CORS al cargar imágenes locales:

```bash
# Con Python (viene instalado en macOS/Linux)
python3 -m http.server 8080

# Con Node.js
npx serve .

# Luego abrí en el navegador:
# http://localhost:8080
```

---

## 🎨 Personalización

### Cambiar las fechas de los contadores

En `script.js`, ajustá estas líneas:

```javascript
// Fecha de la celebración principal
const partyDate = new Date("2026-04-18T14:00:00").getTime();

// Fecha del cumpleaños
const birthdayDate = new Date("2026-04-16T00:00:00").getTime();
```

### Cambiar el número de WhatsApp

En `index.html`, reemplazá el número en el botón de confirmación:

```html
<!-- Formato: código de país + número, sin + ni espacios -->
<a href="https://wa.me/573222716723" ...>
```

### Cambiar las fotos

Reemplazá los archivos en `Images/` manteniendo los mismos nombres (`1.jpeg` a `24.jpeg`). Las imágenes `1–5` se usan en las secciones fijas y `6–24` se dispersan automáticamente como galería flotante.

### Cambiar la ubicación del mapa

En `index.html`, reemplazá la query del `<iframe>`:

```html
<!-- Cambia "Conjunto%20Residencial%20Lancastria%20B" por tu dirección -->
<iframe src="https://maps.google.com/maps?q=TU+DIRECCION+AQUI&...">
```

### Cambiar los textos del evento

Los textos están en `index.html` en secciones claramente identificadas con IDs:

| ID | Contenido |
|---|---|
| `#hero` | Título y nombre del evento |
| `#tarde-vales` | Reglas y dinámica del concurso |
| `#logistica` | Fecha, hora y lugar |
| `footer` | Mensaje de cierre y confirmación |

---

## 🌐 Despliegue

### Firebase Hosting *(configurado por defecto)*

El proyecto ya incluye `firebase.json`, así que el deploy es directo:

```bash
# 1. Instalá Firebase CLI (una sola vez)
npm install -g firebase-tools

# 2. Iniciá sesión
firebase login

# 3. Inicializá el proyecto (si no lo hiciste)
firebase use --add

# 4. Deploy
firebase deploy --only hosting
```

### GitHub Pages

1. Subí el proyecto a un repositorio de GitHub
2. Andá a **Settings → Pages**
3. En **Source**, seleccioná la rama `main` y carpeta `/ (root)`
4. GitHub generará una URL tipo `https://nicolas211202.github.io/Val-D-day/`

### Netlify *(el más rápido)*

1. Arrastrá la carpeta del proyecto a [app.netlify.com/drop](https://app.netlify.com/drop)
2. Obtenés una URL pública en segundos, sin configuración

### Vercel

```bash
npx vercel --prod
```

---

## 🗺 Roadmap

- [ ] Modo oscuro / claro con toggle
- [ ] Página de RSVP con formulario conectado a Google Sheets
- [ ] Galería post-evento con lightbox
- [ ] Música de fondo con toggle de audio
- [ ] Versión reutilizable como template para otros eventos
- [ ] Animación de confetti al llegar la hora exacta del evento

---

## 🤝 Contribuciones

Si querés mejorar el proyecto:

1. **Fork** este repositorio
2. Creá tu rama:
   ```bash
   git checkout -b feature/mi-mejora
   ```
3. Commiteá con mensajes claros:
   ```bash
   git commit -m "feat: agregar confetti al llegar la hora del evento"
   ```
4. Abrí un **Pull Request**

### Convención de commits

| Prefijo | Uso |
|---|---|
| `feat:` | Nueva funcionalidad |
| `fix:` | Corrección de bug |
| `style:` | Cambios visuales / CSS |
| `docs:` | Solo documentación |

---

## 👨‍💻 Créditos

**Nicolás Sánchez Vargas**
- GitHub: [@Nicolas211202](https://github.com/Nicolas211202)
- LinkedIn: [linkedin.com/in/nicolas-sanchez-56261522a](https://www.linkedin.com/in/nicolas-sanchez-56261522a/)

---

## 📄 Licencia

Distribuido bajo la licencia **MIT**. Consulta el archivo [`LICENSE`](./LICENSE) para más detalles.

```
MIT License — Copyright (c) 2026 Nicolás Sánchez Vargas
```

---

<div align="center">
  <sub>Hecho con ❤️, CSS puro y muchas animaciones · ¿Te gustó? Dale una ⭐ al repo</sub>
</div>
