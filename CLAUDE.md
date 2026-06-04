# CLAUDE.md — Contexto del proyecto TAM

Este archivo le da contexto a Claude Code para seguir desarrollando la app. Leelo antes de hacer cambios.

## Qué es TAM

**TAM ("Todos Ayudamos Más")** es una plataforma SaaS de impacto social corporativo, desarrollada como proyecto de tesis. Conecta tres actores en un mismo ecosistema, unidos por un sistema de **trazabilidad** (el diferencial central del producto):

1. **Empresas cliente** — gestionan, monitorean y reportan campañas de impacto social (RSE/ESG).
2. **ONGs verificadas** — publican proyectos, reciben apoyo y registran evidencias.
3. **Colaboradores** (empleados de empresas inscriptas) — eligen cómo participar y ganan TAMPOINTS.

El flujo completo: la empresa crea una campaña → TAM sugiere ONGs verificadas (matching) → la ONG ejecuta y registra evidencias → los colaboradores participan (check-in QR, horas) → todo alimenta reportes ESG/ODS trazables.

## Modelo de negocio (relevante para features)

- SaaS por suscripción, dos planes: **Básico** y **Premium** (25 USD/empleado/mes).
- Premium incluye reporting avanzado, gamificación (TAMPOINTS), análisis de impacto y acompañamiento.
- El alta de empresa incluye onboarding, carga inicial de ONGs y materiales de comunicación.

## Stack

- **React 18** + **Vite** + **React Router 6**
- **Tailwind CSS** (config con paleta `tam-*` y `sand-*`)
- **lucide-react** para íconos
- Sin backend: datos en `src/data/mockData.js`. El estado es local (useState). No hay auth real.

## Estructura

```
src/
  main.jsx              # entrypoint + BrowserRouter
  App.jsx               # todas las rutas (3 apps + landing + login)
  index.css            # Tailwind + estilos del marco de teléfono
  data/mockData.js     # ÚNICA fuente de datos. Empezá acá para entender el dominio.
  components/ui.jsx    # componentes compartidos: PhoneFrame, StatCard, Badge, TabBar, etc.
  screens/
    shared/            # Landing (selector de rol) + Login
    colaborador/       # app móvil del empleado (Home, Explorar, DetalleCampana, Puntos, Perfil)
    empresa/           # panel web del cliente (Dashboard, NuevaCampana, Seguimiento, Reportes, Gestion)
    ong/               # app móvil de la ONG (PerfilOng, PublicarProyecto, Solicitudes, Impacto)
```

## Rutas

- `/` — landing, elegís rol
- `/login/:rol` — login (rol ∈ colaborador | empresa | ong)
- `/colaborador` y subrutas — app móvil (marco de teléfono, TabBar inferior)
- `/empresa` y subrutas — panel web (sidebar lateral, layout ancho)
- `/ong` y subrutas — app móvil (marco de teléfono, TabBar inferior)

## Convenciones

- **Idioma:** todo en español (UI, comentarios, nombres de variables de dominio).
- **Diseño:** verde TAM (`tam-600` = #0F6E56) como color principal; fondos en `sand`. Tipografía display = Plus Jakarta Sans, body = Inter.
- Las apps móviles van envueltas en `<PhoneFrame>`; el panel de empresa NO (es ancho).
- Reusar componentes de `components/ui.jsx` antes de crear nuevos.
- Números siempre redondeados / formateados (`toLocaleString('es-AR')`).

## Próximos pasos sugeridos (TODO)

- [ ] Backend real (API REST o Supabase) reemplazando `mockData.js`.
- [ ] Autenticación real con roles y multi-tenant por empresa.
- [ ] Flujo de check-in con QR funcional para colaboradores.
- [ ] Carga real de evidencias (upload de imágenes) en ejecución de ONG.
- [ ] Generación real de reportes PDF/Excel en el panel de empresa.
- [ ] Estado global (Context o Zustand) para que las acciones persistan entre pantallas.
- [ ] Tests (Vitest + React Testing Library).

## Para correr

```bash
npm install
npm run dev      # http://localhost:5173
```
