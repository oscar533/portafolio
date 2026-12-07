# Portafolio — Astro + Tailwind CSS + React Islands

Portafolio personal y vitrina del ecosistema **ORBIS**, construido con **Astro**, **Tailwind CSS v4**, **Content Collections** e **Islas de React**.

## Estructura del Proyecto

```text
portafolio/
├── astro.config.mjs                # Integraciones (Tailwind Vite + React)
├── public/                         # Archivos estáticos (favicon, CV, imágenes)
└── src/
    ├── content.config.ts           # Esquema Zod para validar los proyectos (.md)
    ├── content/proyectos/          # Un archivo Markdown por cada proyecto del portafolio
    │   ├── orbis-vehicular.md
    │   ├── orbis-contabilidad.md
    │   └── orbis-clinica-dental.md
    ├── styles/global.css           # Tailwind v4 + modo oscuro + estilos prose
    ├── layouts/BaseLayout.astro    # Plantilla HTML maestra (<head>, Navbar, <slot />, Footer)
    ├── components/
    │   ├── Navbar.astro            # Estático (HTML puro) + monta la isla ThemeToggle
    │   ├── Footer.astro            # Estático (HTML puro)
    │   ├── ThemeToggle.tsx         # Isla React (client:load)
    │   └── ProjectFilterGrid.tsx   # Isla React (client:visible)
    └── pages/
        ├── index.astro             # Ruta "/"
        ├── sobre-mi.astro          # Ruta "/sobre-mi"
        └── proyectos/[id].astro    # Ruta dinámica "/proyectos/<archivo-md>"
```

## Comandos Esenciales

```bash
# Instalar dependencias
npm install

# Levantar servidor de desarrollo (http://localhost:4321)
npm run dev

# Compilar sitio estático de producción en dist/
npm run build

# Previsualizar el build de producción
npm run preview
```

## Cómo agregar un nuevo proyecto al portafolio

Solo crea un nuevo archivo `.md` dentro de `src/content/proyectos/` (por ejemplo `mi-proyecto.md`) siguiendo los campos definidos en `src/content.config.ts`. Astro lo validará y generará automáticamente su tarjeta en `/` y su página completa en `/proyectos/mi-proyecto`.
