# 🚀 Guía de Deployment en Vercel

## Opción 1: Deploy con la interfaz web de Vercel (Recomendado)

1. Ve a [vercel.com](https://vercel.com)
2. Inicia sesión o crea una cuenta
3. Click en "Add New Project"
4. Importa tu repositorio de GitHub: `ftemari/QueSabeTuPolitico`
5. Vercel detectará automáticamente que es un proyecto Next.js
6. Click en "Deploy"
7. ¡Listo! Tu sitio estará disponible en unos minutos

## Opción 2: Deploy con Vercel CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Iniciar sesión
vercel login

# Deploy
vercel

# Deploy a producción
vercel --prod
```

## Opción 3: Ejecutar localmente

```bash
# Desarrollo
npm run dev
# Abre http://localhost:3000

# Producción local
npm run build
npm start
```

## Variables de entorno (opcional para futuras features)

Si en el futuro necesitas variables de entorno:

1. Crea un archivo `.env.local` en la raíz del proyecto
2. Agrega tus variables:
   ```
   NEXT_PUBLIC_API_URL=https://api.ejemplo.com
   ```
3. En Vercel, ve a Settings > Environment Variables
4. Agrega las mismas variables

## URL del proyecto

Una vez deployado, Vercel te dará una URL como:
- `https://quesabetupolitico.vercel.app` (dominio por defecto)
- Puedes configurar un dominio personalizado en Settings > Domains

## Actualizaciones automáticas

Cada push a la rama principal (`main`) disparará un nuevo deployment automáticamente.

## Recursos

- [Documentación de Vercel](https://vercel.com/docs)
- [Documentación de Next.js](https://nextjs.org/docs)
