# ¿Qué Sabe Tu Político?

Una plataforma web para conocer la formación académica y conocimiento de los políticos argentinos.

## 🎯 Objetivo

Proporcionar transparencia sobre la formación educativa de los políticos argentinos, permitiendo a los ciudadanos conocer el nivel de preparación académica de sus representantes.

## ✨ Características

- 🗺️ Mapa interactivo de Argentina con todas las provincias
- 👥 Listado de políticos por provincia
- 📚 Información detallada sobre la formación académica de cada político
- ✅ Sistema de verificación de certificados
- 📝 Panel de administración para que los gabinetes carguen certificados

## 🚀 Tecnologías

- **Next.js 16** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos
- **Vercel** - Hosting y deployment

## 🏃 Ejecutar localmente

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Ejecutar en producción
npm start
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del proyecto

```
├── app/
│   ├── page.tsx              # Página principal con mapa
│   ├── provincia/[slug]/     # Página de provincia
│   ├── politico/[id]/        # Página de detalle de político
│   └── admin/                # Panel de administración
├── components/
│   └── ArgentinaMap.tsx      # Componente del mapa
├── lib/
│   └── data.ts               # Base de datos mock
└── public/                   # Archivos estáticos
```

## 🎨 Tipos de logros académicos

- 🎓 Secundario
- 🎓 Universidad
- 🎓 Maestría
- 🎓 Doctorado
- 📄 Publicación Académica
- 🎤 Charla/Conferencia
- 📜 Curso/Certificación

## 🔐 Panel de Administración

Los gabinetes pueden acceder a `/admin` para:
- Cargar nuevos certificados
- Actualizar información académica
- Adjuntar documentación de respaldo

Todos los certificados pasan por un proceso de verificación antes de ser publicados.

## 🌐 Deploy en Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

## 📝 Licencia

ISC
