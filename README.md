# Founders BS — Generador de propuestas

App Next.js (App Router) que envuelve el generador de propuestas comerciales del equipo de closers.

## Estado actual

- ✅ Interfaz completa: panel de edición + preview en vivo en `/`, con los tres modos (Genérica, Intermedia, Personalizada), diseño y textos originales sin modificar.
- ✅ Botones "Descargar PDF" (`window.print()`) y "Copiar como texto" funcionando.
- ⏳ Pendiente: conectar `/api/generar` con la API de Anthropic (hoy devuelve 501 a propósito, para no exponer ninguna key desde el cliente), link compartible por lead (`/p/[id]`) con persistencia, y el enganche a la biblioteca de clientes.

## Desarrollo local

```bash
npm install
npm run dev
```

Abrí http://localhost:3000.

## Variables de entorno (para cuando se conecte la API)

Crear `.env.local` (nunca commitear):

```
ANTHROPIC_API_KEY=sk-ant-...
```

La key solo se usa server-side, en `app/api/generar/route.ts`. Nunca se expone al cliente.

## Deploy en Vercel

1. Importar el repo en Vercel.
2. Cargar `ANTHROPIC_API_KEY` en Project Settings → Environment Variables (cuando se implemente la integración).
3. Deploy — no requiere configuración adicional.
