# Banda Fotografica Talagante

Demo de catalogo digital con conversion por WhatsApp. No es un e-commerce tradicional.

## Stack

- Next.js App Router 16.2.6
- TypeScript 6
- Tailwind CSS 4.3
- shadcn/ui
- Motion for React
- Prisma 7.8 (solo preparado, no activo)

## Comandos

```bash
pnpm install
pnpm dev
pnpm build
```

## Enfoque de la demo

- Catalogo y landing con datos mock tipados.
- Conversion exclusiva por WhatsApp.
- Sin carrito, sin checkout, sin pagos ni CRM.
- Admin demo visual sin autenticacion real.

## Estructura base

- app/: paginas publicas + admin demo
- components/: UI, layout, secciones y widgets
- lib/: tipos, mocks, data layer, helpers
- prisma/: schema preparado para fase futura
- docs/: plan de migracion a VPS

## Migracion futura a VPS

Ver [docs/backend-migration-plan.md](docs/backend-migration-plan.md) para el plan resumido.

## Notas

- Las imagenes son placeholders. Reemplazar por material real antes de produccion.
- Las variables de entorno en .env.example no son obligatorias en esta fase.
