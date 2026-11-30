# Simulacro de incidente — release candidata 1.0.0-rc.1

| Dato | Valor |
|---|---|
| Fecha | 29 de noviembre de 2026 |
| Responsable | Enrique Julian Gracia López (simulacro individual) |
| Versión bajo prueba | `1.0.0-rc.1`, rama `week13/enrique-release-candidata`, base `c35f878` |
| Entorno | Build de producción (`next build` + `next start` en `127.0.0.1:3100`), Chromium de Playwright, Windows, Node.js v24.21.0 |
| Datos | Solo sintéticos («Laboratorio sintético RC-01», «Técnica de prueba RC») |
| Automatización | [`tests/e2e/release-candidate.spec.ts`](../tests/e2e/release-candidate.spec.ts), pruebas `SIM-01` y `SIM-02`; corren en cada push en el paso AC-06 de `Academic Evaluation` |
| Procedimiento de respuesta | [`docs/runbook.md`](runbook.md), secciones 10.3 y 10.4 |

El objetivo es comprobar, con una prueba que cualquiera puede repetir, que ante
los dos fallos más probables de esta PWA la captura de inspecciones no se
pierde, el fallo se detecta con una señal concreta y la recuperación no deja
registros duplicados ni contenido viejo.

## SIM-01 — Servidor no disponible durante la captura

**Hipótesis.** Si el servidor deja de responder mientras un técnico captura,
el health check lo delata, la captura sigue guardándose en IndexedDB, una
recarga muestra la app desde el Service Worker y, al volver el servicio, la
inspección se sincroniza una sola vez con la misma identidad.

**Inyección.** `context.setOffline(true)` corta toda la red del navegador hacia
el origen. Para el cliente equivale a un proceso caído: las peticiones fallan
sin respuesta. El servidor sigue vivo para otros clientes; ver límites.

| Paso | Acción | Resultado observado | Evidencia |
|---|---|---|---|
| 0 | Abrir la app con red y esperar a que el Service Worker tome control | `navigator.serviceWorker.controller` no es nulo; `/api/health` responde 200 | `waitForServiceWorkerControl`, `healthFromPage` |
| 1 | Inyectar la caída | — | `context.setOffline(true)` |
| 2 | **Detección**: health check desde la página | `fetch("/api/health")` falla: «sin respuesta» | `expect(await healthFromPage(page)).toBe("sin respuesta")` |
| 3 | **Contención**: capturar una inspección durante la caída | «Inspección guardada localmente y pendiente de sincronización.»; en IndexedDB `syncStatus: "pending"` | `captureInspection`, `storedInspections` |
| 4 | Recargar durante la caída | La navegación la responde el Service Worker (`response.fromServiceWorker() === true`) y se ve el encabezado «Inspecciones de laboratorio» | `page.reload()` |
| 5 | **Recuperación**: vuelve el servicio | `/api/health` responde 200 | `context.setOffline(false)` |
| 6 | Abrir la app y sincronizar | «1 inspección pendiente» → «1 confirmadas, 0 fallidas y 0 omitidas» → «0 inspecciones pendientes» | `syncOnce` |
| 7 | Verificar duplicados | IndexedDB tiene 1 registro, mismo `localId` que en el paso 3, `syncStatus: "synced"` | `toHaveLength(1)` |

**Resultado:** aprobado (5.5 s en la ejecución completa de 17 E2E).

## SIM-02 — Caché de una versión anterior defectuosa

**Hipótesis.** Si un navegador conserva la caché de una versión anterior con un
`/` defectuoso, al abrir la candidata su Service Worker borra esa caché, deja
solo `inspecciones-cache-v1` y, sin red, entrega la app correcta.

**Inyección.** Desde `/offline.html` (página estática que no registra el Service
Worker) se crea la caché `inspecciones-cache-v0` con un `/` que solo dice
«Versión defectuosa».

| Paso | Acción | Resultado observado | Evidencia |
|---|---|---|---|
| 1 | Sembrar la caché vieja | `caches.keys()` contiene `inspecciones-cache-v0`; no hay Service Worker en control | `page.goto("/offline.html")` |
| 2 | Desplegar: abrir la app con red | El Service Worker de la candidata se instala, se activa y toma control | `waitForServiceWorkerControl` |
| 3 | **Recuperación automática** | `caches.keys()` es exactamente `["inspecciones-cache-v1"]` | `expect.poll(cacheKeys)` |
| 4 | Revisar lo guardado | El `/` en caché contiene «Inspecciones de laboratorio» y no «Versión defectuosa» | `caches.match("/")` |
| 5 | Recargar sin red | Responde el Service Worker con la app de la candidata; «Versión defectuosa» no aparece | `page.reload()` |

**Resultado:** aprobado (4.0 s).

## La prueba detecta el fallo

Para comprobar que SIM-02 no pasa por casualidad se introdujo un defecto
temporal en `public/sw.js`: el `activate` dejó de borrar las cachés viejas
(`.map(() => undefined)` en lugar de `caches.delete`). Con el defecto, SIM-02
falla en el paso 3 porque `caches.keys()` trae una caché de más
(`inspecciones-cache-v0`); el critical path y SIM-01 siguen pasando, como
corresponde. Se restauró con `git checkout -- public/sw.js`.

## Hallazgos

| Id | Hallazgo | Impacto | Acción |
|---|---|---|---|
| H-01 | Tras recargar sin conexión, la app se hidrata y la cola responde, pero no gracias al Service Worker: `public/sw.js` solo guarda `/`, el manifest y `offline.html`. Los chunks de `/_next/static` los sirve la caché HTTP de Chromium (llevan `immutable`). Una sonda temporal registró 0 peticiones fallidas en esa recarga. | Si el navegador expulsa su caché HTTP, una recarga sin red mostraría el HTML sin interactividad. | Documentado como límite. Siguiente release: precargar los chunks del build en el Service Worker o generar el SW con la lista del build. |
| H-02 | La base del rollback (`c35f878`) no tiene `/api/health`. | Después de un rollback el health check responde 404 aunque la app esté bien. | El runbook (10.5) indica cómo verificar la base sin ese endpoint. |
| H-03 | Faltan `Dockerfile`, `docs/release-process.md` y `tests/smoke.spec.ts` de la semana 10. | No hay rollback por imagen; el smoke es la E2E de la candidata. | Declarado en `docs/release-manifest.json` (`gaps`); la prueba del manifiesto avisa cuando se agreguen. |

## Límites del simulacro

- La caída se simula desde el cliente (`setOffline`); no se detiene el proceso
  Node ni se mide cuánto tarda en reiniciarse.
- No se probó una caída a mitad de una sincronización. La cola marca
  `syncing` antes de enviar y la recupera en el siguiente intento
  (`src/lib/sync/queue.ts`; prueba «recupera en el siguiente intento una
  captura interrumpida en syncing» de `tests/sync.spec.ts`), pero no hay
  E2E para ese caso.
- El receptor de sincronización es simulado en el navegador; no hay servidor de
  datos que pueda caerse por separado.
- Solo Chromium de escritorio.

## Cómo repetirlo

```bash
npm ci
npm run build
npx playwright install chromium               # solo la primera vez
npx playwright test tests/e2e/release-candidate.spec.ts
```

Para repetir SIM-01 a mano con el proceso real: `npm run build && npm run start`,
abrir `http://localhost:3000`, detener el servidor con Ctrl+C, recargar y
capturar, volver a iniciar `npm run start`, consultar `/api/health` y pulsar
«Simular sincronización». Este procedimiento manual está descrito pero no se
ejecutó como parte de la evidencia de esta entrega.
