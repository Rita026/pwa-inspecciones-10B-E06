import { NextResponse } from "next/server";
import { RELEASE } from "../../../lib/release/info";

// Cada consulta debe reflejar el proceso que responde ahora, no una copia del build.
export const dynamic = "force-dynamic";

/**
 * Health check de la release: confirma que el proceso responde y qué versión y
 * caché del Service Worker está sirviendo. No consulta datos ni recibe parámetros.
 */
export function GET() {
  return NextResponse.json(
    { status: "ok", ...RELEASE, checkedAt: new Date().toISOString() },
    { headers: { "Cache-Control": "no-store" } }
  );
}
