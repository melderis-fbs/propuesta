import { NextResponse } from "next/server";

// TODO: mover acá la llamada real a Anthropic (ANTHROPIC_API_KEY server-side).
// Por ahora la prioridad es la interfaz; este endpoint solo evita que la
// API key quede expuesta en el cliente mientras se termina la integración.
export async function POST() {
  return NextResponse.json(
    { error: "Generación con Claude todavía no está conectada en el backend." },
    { status: 501 }
  );
}
