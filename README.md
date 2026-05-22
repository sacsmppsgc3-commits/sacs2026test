# SACS - Servicio Autónomo de Contraloría Sanitaria

Página estática creada con HTML, CSS y JavaScript ligero.

## Cómo ejecutar localmente

1. Abre un terminal en la carpeta del proyecto.
2. Ejecuta un servidor simple:

```bash
python3 -m http.server 8000
```

3. Abre `http://localhost:8000` en Chrome.

## Cómo funciona

- `index.html`: estructura de la página.
- `styles.css`: estilos y diseño responsive.
- `script.js`: manejador del formulario y menú móvil.

## Despliegue recomendado

### Opción 1: GitHub Pages

1. Inicializa un repositorio Git en la carpeta si no existe:

```bash
git init
git add .
git commit -m "Página SACS lista para despliegue"
```

2. Sube el repositorio a GitHub y activa GitHub Pages en la rama `main` o `gh-pages`.

### Opción 2: Netlify / Vercel / Cloudflare Pages

- Simplemente arrastra la carpeta al panel de despliegue o conecta tu repositorio.
- El sitio es estático, no se necesita backend.

## Mejoras aplicadas

- Se agregó un menú móvil funcional para que la navegación sea visible en pantallas pequeñas.
- El formulario de contacto muestra confirmación y se reinicia después del envío.
- El diseño es responsive y compatible con Chrome.
