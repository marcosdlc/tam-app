# TAM · Todos Ayudamos Más

Prototipo funcional de la plataforma de impacto social corporativo TAM, desarrollado como proyecto de tesis. Incluye las **tres interfaces** del ecosistema en una sola app:

- **Colaboradores** — app móvil para empleados de empresas inscriptas.
- **Empresas** — panel web de gestión del programa de impacto.
- **ONGs** — app móvil para organizaciones sociales verificadas.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrí http://localhost:5173. Desde la pantalla inicial podés entrar a cualquiera de los tres roles (el login es de demo: cualquier dato te deja pasar).

## Recorrido sugerido

1. **Colaborador** → Inicio (TAMPOINTS y recomendaciones) → Explorar (con filtros) → tocá una campaña → Anotarme → Puntos → Perfil (Mis actividades).
2. **Empresa** → Dashboard (KPIs + gráfico) → Nueva campaña (formulario → matching de ONGs) → Seguimiento → Reportes ESG → Gestión.
3. **ONG** → Perfil/Verificación → Publicar proyecto → Solicitudes (aceptá una empresa) → Impacto.

## Stack

React 18 · Vite · React Router · Tailwind CSS · lucide-react.

Sin backend: los datos están en `src/data/mockData.js`. Ver `CLAUDE.md` para el contexto completo del dominio y los próximos pasos.

## Scripts

| Comando | Acción |
|---|---|
| `npm run dev` | servidor de desarrollo |
| `npm run build` | build de producción en `dist/` |
| `npm run preview` | previsualizar el build |
| `npm run lint` | linting |
