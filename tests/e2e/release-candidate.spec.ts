import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";

/**
 * Release candidata (semana 13): critical path integrado y dos simulacros de
 * incidente. Corre contra el build de producción, como el resto de tests/e2e.
 * Lo que se espera de la release sale de docs/release-manifest.json.
 */
type ReleaseManifest = {
  version: string;
  channel: string;
  serviceWorker: { cacheName: string; appShell: string[] };
  healthCheck: { path: string };
};

type StoredInspection = {
  localId: string;
  serverId?: string;
  location: string;
  syncStatus: "pending" | "syncing" | "synced" | "error";
  retryCount: number;
};

const manifest = JSON.parse(
  readFileSync(join(__dirname, "..", "..", "docs", "release-manifest.json"), "utf8")
) as ReleaseManifest;

const sample = {
  location: "Laboratorio sintético RC-01",
  inspector: "Técnica de prueba RC",
  date: "2026-11-23",
  findings: "1",
  summary: "Captura sintética de la release candidata: lámpara de emergencia sin carga.",
};

const STALE_CACHE = "inspecciones-cache-v0";
const STALE_MARK = "Versión defectuosa";

function inspectionForm(page: Page) {
  return page.getByRole("region", { name: "Registrar inspección" });
}

function syncQueue(page: Page) {
  return page.getByRole("region", { name: "Cola de sincronización" });
}

async function openHome(page: Page) {
  await page.goto("/");
  // El panel de la cola abre IndexedDB al montar; esperar evita leer una base sin crear.
  await expect(syncQueue(page).getByText(/\d+ inspecci(ón|ones) pendientes?/)).toBeVisible();
}

async function captureInspection(page: Page) {
  const form = inspectionForm(page);
  await form.getByLabel("Lugar de inspección").fill(sample.location);
  await form.getByLabel("Responsable").fill(sample.inspector);
  await form.getByLabel("Fecha").fill(sample.date);
  await form.getByLabel("Estado").selectOption("attention");
  await form.getByLabel("Número de hallazgos").fill(sample.findings);
  await form.getByLabel("Resumen").fill(sample.summary);
  await form.getByRole("button", { name: "Guardar inspección" }).click();
  await expect(form.getByText("Inspección guardada localmente y pendiente de sincronización.")).toBeVisible();
}

async function syncOnce(page: Page) {
  const queue = syncQueue(page);
  await queue.getByRole("button", { name: "Simular sincronización" }).click();
  await expect(queue.getByText(/1 confirmadas, 0 fallidas y 0 omitidas/)).toBeVisible();
  await expect(queue.getByText("0 inspecciones pendientes")).toBeVisible();
}

async function storedInspections(page: Page): Promise<StoredInspection[]> {
  return page.evaluate(
    () =>
      new Promise<StoredInspection[]>((resolve, reject) => {
        const request = indexedDB.open("inspecciones-db");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const all = db.transaction("inspections", "readonly").objectStore("inspections").getAll();
          all.onerror = () => reject(all.error);
          all.onsuccess = () => {
            db.close();
            resolve(all.result as StoredInspection[]);
          };
        };
      })
  );
}

async function waitForServiceWorkerControl(page: Page) {
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  // activate llama a clients.claim(): la página queda controlada sin recargar.
  await expect
    .poll(() => page.evaluate(() => navigator.serviceWorker.controller !== null))
    .toBe(true);
}

function cacheKeys(page: Page) {
  return page.evaluate(() => caches.keys());
}

/** Health check hecho desde la página, como lo vería el navegador del técnico. */
function healthFromPage(page: Page): Promise<number | "sin respuesta"> {
  return page.evaluate(async (path) => {
    try {
      const response = await fetch(path, { cache: "no-store" });
      return response.status;
    } catch {
      return "sin respuesta" as const;
    }
  }, manifest.healthCheck.path);
}

test.describe("release candidata", () => {
  test("critical path: versión identificable, app shell en caché, captura sin conexión y sincronización única", async ({
    page,
    context,
    request,
  }) => {
    // 1. El proceso responde con la versión y la caché de esta candidata.
    const health = await request.get(manifest.healthCheck.path);
    expect(health.status()).toBe(200);
    expect(health.headers()["cache-control"]).toContain("no-store");
    expect(health.headers()["content-security-policy"]).toBeTruthy();
    expect(await health.json()).toMatchObject({
      status: "ok",
      version: manifest.version,
      channel: manifest.channel,
      serviceWorkerCache: manifest.serviceWorker.cacheName,
    });

    // 2. La interfaz muestra la misma versión y el Service Worker guarda el app shell.
    await openHome(page);
    await expect(page.getByText(`Versión ${manifest.version} · release candidata`)).toBeVisible();
    await waitForServiceWorkerControl(page);
    expect(await cacheKeys(page)).toContain(manifest.serviceWorker.cacheName);
    const cachedShell = await page.evaluate(async (name) => {
      const cache = await caches.open(name);
      return (await cache.keys()).map((entry) => new URL(entry.url).pathname).sort();
    }, manifest.serviceWorker.cacheName);
    expect(cachedShell).toEqual([...manifest.serviceWorker.appShell].sort());

    // 3. Sin red, la captura queda en IndexedDB.
    await context.setOffline(true);
    await captureInspection(page);
    const queue = syncQueue(page);
    await queue.getByRole("button", { name: "Actualizar contador" }).click();
    await expect(queue.getByText("1 inspección pendiente")).toBeVisible();
    const [saved] = await storedInspections(page);
    expect(saved).toMatchObject({ location: sample.location, syncStatus: "pending", retryCount: 0 });

    // 4. Vuelve la red, se recarga y se sincroniza una sola vez con la misma identidad.
    await context.setOffline(false);
    await page.reload();
    await expect(queue.getByText("1 inspección pendiente")).toBeVisible();
    await syncOnce(page);
    const synced = await storedInspections(page);
    expect(synced).toHaveLength(1);
    expect(synced[0]).toMatchObject({
      localId: saved.localId,
      syncStatus: "synced",
      serverId: `demo-${saved.localId}`,
      retryCount: 1,
    });
  });

  test("SIM-01 servidor no disponible: se detecta, la captura no se pierde y se recupera sin duplicados", async ({
    page,
    context,
  }) => {
    await openHome(page);
    await waitForServiceWorkerControl(page);
    expect(await healthFromPage(page)).toBe(200);

    // Inyección: el origen deja de responder. Para el navegador equivale a un proceso caído.
    await context.setOffline(true);

    // Detección: el health check ya no responde.
    expect(await healthFromPage(page)).toBe("sin respuesta");

    // Impacto contenido: se puede seguir capturando y la captura queda pendiente.
    await captureInspection(page);
    const [captured] = await storedInspections(page);
    expect(captured).toMatchObject({ location: sample.location, syncStatus: "pending" });

    // Una recarga durante la caída la atiende el Service Worker con el app shell guardado.
    const offlineNavigation = await page.reload();
    expect(offlineNavigation?.fromServiceWorker()).toBe(true);
    await expect(page.getByRole("heading", { level: 1, name: "Inspecciones de laboratorio" })).toBeVisible();

    // Recuperación: el servicio vuelve con la misma versión y la captura se sincroniza una vez.
    await context.setOffline(false);
    expect(await healthFromPage(page)).toBe(200);
    await openHome(page);
    await expect(syncQueue(page).getByText("1 inspección pendiente")).toBeVisible();
    await syncOnce(page);
    const afterRecovery = await storedInspections(page);
    expect(afterRecovery).toHaveLength(1);
    expect(afterRecovery[0]).toMatchObject({ localId: captured.localId, syncStatus: "synced" });
  });

  test("SIM-02 caché de una versión anterior defectuosa: el Service Worker de la candidata la elimina", async ({
    page,
    context,
  }) => {
    // Estado previo: el navegador conserva la caché de una versión anterior con un "/" defectuoso.
    // offline.html es estática y no registra el Service Worker.
    await page.goto("/offline.html");
    expect(await page.evaluate(() => navigator.serviceWorker.controller)).toBeNull();
    await page.evaluate(
      async ({ cacheName, mark }) => {
        const stale = await caches.open(cacheName);
        await stale.put(
          "/",
          new Response(`<!doctype html><title>${mark}</title><h1>${mark}</h1>`, {
            headers: { "Content-Type": "text/html; charset=utf-8" },
          })
        );
      },
      { cacheName: STALE_CACHE, mark: STALE_MARK }
    );
    expect(await cacheKeys(page)).toContain(STALE_CACHE);

    // Despliegue de la candidata: al abrir la app se instala y activa su Service Worker.
    await openHome(page);
    await waitForServiceWorkerControl(page);

    // Recuperación: solo queda la caché de la candidata y su "/" es la app real.
    await expect.poll(() => cacheKeys(page)).toEqual([manifest.serviceWorker.cacheName]);
    const cachedHome = await page.evaluate(async (name) => {
      const response = await (await caches.open(name)).match("/");
      return response ? response.text() : null;
    }, manifest.serviceWorker.cacheName);
    expect(cachedHome).toContain("Inspecciones de laboratorio");
    expect(cachedHome).not.toContain(STALE_MARK);

    // Sin red, el Service Worker entrega la app de la candidata, no la versión defectuosa.
    await context.setOffline(true);
    const offlineNavigation = await page.reload();
    expect(offlineNavigation?.fromServiceWorker()).toBe(true);
    await expect(page.getByRole("heading", { level: 1, name: "Inspecciones de laboratorio" })).toBeVisible();
    await expect(page.getByText(STALE_MARK)).toHaveCount(0);
  });
});
