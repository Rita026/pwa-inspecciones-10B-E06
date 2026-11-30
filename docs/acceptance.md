# Aceptación — release candidata 1.0.0-rc.1

| Dato | Valor |
|---|---|
| Versión | `1.0.0-rc.1` (`package.json`, `/api/health`, pie de página y [`docs/release-manifest.json`](release-manifest.json)) |
| Rama | `week13/enrique-release-candidata` |
| Base | `c35f878` (`develop` con las semanas 1 a 10) |
| Commit evaluado | El último commit de la rama; su SHA se entrega en Classroom (no se escribe dentro de un commit, según `ACLARACION.md`) |
| Responsable de la aceptación | Enrique Julian Gracia López |
| Fecha | 29 de noviembre de 2026 |

## Decisión

**Aceptada como release candidata, con condiciones.** El critical path y los
dos simulacros de incidente pasan contra el build de producción, la instalación
y el build son reproducibles y cada afirmación de abajo apunta a una prueba o a
un comando. No se promueve a estable (`1.0.0`) mientras sigan abiertas las
condiciones C-01 a C-04.

| Id | Condición para pasar a estable |
|---|---|
| C-01 | Agregar los artefactos pendientes de la semana 10: `Dockerfile`, `docs/release-process.md` y `tests/smoke.spec.ts`. |
| C-02 | Que el Service Worker precargue los chunks de `/_next/static` (hallazgo H-01 de [`docs/incident-drill.md`](incident-drill.md)). |
| C-03 | Medir RNF-02 (rendimiento con 100 registros); hoy no hay medición. |
| C-04 | Revisión de accesibilidad con teclado y lector de pantalla (RNF-03); hoy solo hay evidencia indirecta. |

## Criterios de la actividad

| Criterio | Evidencia | Resultado observado |
|---|---|---|
| AC-01 Instalación limpia y build | `npm ci` y `npm run build` (también dentro de `make verify`) | `npm ci` termina sin errores; build de producción correcto con 6 rutas, incluida `/api/health` |
| AC-02 Artefactos de la semana | `docs/release-manifest.json`, `docs/acceptance.md`, `docs/incident-drill.md`, `docs/runbook.md` (sección 10), `tests/e2e/` | Existen y los revisan `bash public-tests/check.sh` (línea 3), `scripts/verify.mjs` y el paso AC-01 de `Academic Evaluation` |
| AC-03 Pruebas del comportamiento crítico | [`tests/e2e/release-candidate.spec.ts`](../tests/e2e/release-candidate.spec.ts) y [`tests/release-manifest.test.ts`](../tests/release-manifest.test.ts) | 17 de 17 E2E (3 nuevas) y la suite Jest en verde; fallan ante los defectos controlados de la tabla siguiente |
| AC-04 Reporte y evidencia | `README.md` («Semana 13»), este documento, `docs/incident-drill.md` y `evidence/individual.md` | Presentes; límites y trade-offs explícitos |

### Las pruebas fallan ante una regresión relevante

| Defecto introducido de forma temporal | Prueba que falla |
|---|---|
| El `activate` de `public/sw.js` deja de borrar cachés viejas | E2E `SIM-02` (queda `inspecciones-cache-v0`) |
| `CACHE_NAME` de `public/sw.js` cambia sin actualizar el manifiesto | Jest «la caché y el app shell coinciden con public/sw.js» |
| `/api/health` responde otra versión que la del manifiesto | Jest «GET /api/health responde la versión…» (1 de 13 falla) |

Cada defecto se restauró antes de continuar; el detalle está en el README.

## Requisitos del producto

Requisitos de [`docs/requirements.md`](requirements.md) contra lo que hace la
candidata.

| Requisito | Evidencia | Estado |
|---|---|---|
| RF-01 Listado de inspecciones | `tests/inspections.test.ts` (3 inspecciones sintéticas), `tests/rendering.spec.ts` (listado SSR) | Cumple |
| RF-02 Detalle de cada inspección | `tests/inspection-api.test.ts` (200, 404 y 500), `tests/rendering.spec.ts` (detalle CSR y sus estados), E2E de cabeceras en `/inspecciones/inspection-001` | Cumple |
| RF-03 Registrar una inspección | E2E del formulario (`inspection-flow.spec.ts`) y critical path de la candidata | Parcial: se guarda en IndexedDB y entra a la cola, pero no aparece en «Inspecciones recientes», que solo muestra datos sintéticos del servidor |
| RF-04 Hallazgo asociado | El formulario guarda número de hallazgos y resumen | Parcial: no hay hallazgos como registros propios |
| RF-05 Conservar durante una pérdida de conexión | Critical path y `SIM-01`: captura sin red, en IndexedDB, conservada tras recargar | Cumple |
| RF-06 Sincronizar pendientes | Critical path y `SIM-01`: «1 confirmadas, 0 fallidas y 0 omitidas» | Cumple con receptor simulado |
| RF-07 Identificar las que requieren atención | Etiqueta de estado en el listado; el formulario guarda `attention` | Parcial: sin prueba automatizada de la etiqueta en el listado |
| RNF-01 Reproducibilidad | `npm ci` + `make verify` (`npm.cmd run verify` en Windows) | Cumple; ver resultados en el README |
| RNF-02 Rendimiento | — | Pendiente (C-03) |
| RNF-03 Accesibilidad | Las E2E ubican los controles por rol y etiqueta (`getByRole`, `getByLabel`); `aria-invalid` en campos con error | Parcial (C-04) |
| RNF-04 Sin credenciales en el código | `tests/security.spec.ts` (escaneo de formatos conocidos y `.env` ignorados) | Cumple |
| RNF-05 Solo datos sintéticos | `src/lib/data/inspections.ts` y capturas de prueba «sintéticas» | Cumple |
| RNF-06 Operación offline | Critical path, `SIM-01` y `SIM-02` | Cumple, con el límite H-01 |
| RNF-07 Sincronización sin duplicados | `tests/integration/sync-idempotency.test.ts`; critical path y `SIM-01` verifican un solo registro con el mismo `localId` | Cumple |

## Operación

| Aspecto | Evidencia |
|---|---|
| Versión identificable | `GET /api/health` y pie de página; `tests/release-manifest.test.ts` verifica que coincidan con el manifiesto |
| Seguridad sin regresiones | `/api/health` pasa por el middleware y lleva la misma CSP (lo comprueba el critical path); las 10 E2E de cabeceras siguen en verde |
| Actualización del cliente | `SIM-02`: el Service Worker de la candidata borra cachés de versiones anteriores |
| Respuesta a incidentes | [`docs/incident-drill.md`](incident-drill.md) y [`docs/runbook.md`](runbook.md), sección 10 |
| Rollback | A `c35f878`; compatible con las capturas pendientes porque la candidata no cambia el esquema de IndexedDB ni el nombre de la caché (runbook 10.5) |

## Cómo reproducir la aceptación

```bash
npm ci
make verify                     # en Windows sin Make: npm.cmd run verify
npx playwright install chromium # solo la primera vez
npm run test:e2e:build          # build de producción + 17 E2E
bash public-tests/check.sh      # ver la nota sobre su línea 5 en el README
```
