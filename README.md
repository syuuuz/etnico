
# 🚀 D'Origen Landing - Guía de Configuración Manual

Si no ves el botón de descarga, sigue estos pasos para tener tu web lista en GitHub:

## 1. Preparación del terreno
Crea una carpeta en tu ordenador llamada `dorigen-landing`.

## 2. Crear los archivos (Copia y Pega)
Debes crear los siguientes archivos dentro de esa carpeta copiando el código que te he proporcionado:

- `index.html` (En la raíz)
- `index.tsx` (En la raíz)
- `App.tsx` (En la raíz)
- `types.ts` (En la raíz)
- `constants.tsx` (En la raíz)
- `package.json` (En la raíz)
- `vite.config.ts` (En la raíz)
- `tailwind.config.js` (En la raíz)
- `postcss.config.js` (En la raíz)
- `.gitignore` (En la raíz)

### Carpetas especiales:
Crea una carpeta llamada `components` y dentro crea:
- `components/Navbar.tsx`
- `components/NutriscoreBadge.tsx`

## 3. Subir a GitHub
Una vez tengas los archivos:
1. Abre tu terminal en esa carpeta.
2. Ejecuta:
   ```bash
   git init
   git add .
   git commit -m "Web D'Origen Lista"
   git branch -M main
   git remote add origin TU_URL_DE_GITHUB
   git push -u origin main
   ```

## 4. Despliegue en Vercel
1. Ve a [Vercel](https://vercel.com).
2. Haz clic en **"Add New"** > **"Project"**.
3. Importa tu repositorio de GitHub.
4. Vercel detectará que es un proyecto **Vite**. Haz clic en **Deploy**.

¡Tu web estará online en la URL que te dé Vercel!
