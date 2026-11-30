import packageJson from "../../../package.json";

/**
 * Caché del Service Worker que entrega esta release. Debe ser igual a
 * CACHE_NAME de public/sw.js; tests/release-manifest.test.ts lo comprueba.
 */
export const SERVICE_WORKER_CACHE = "inspecciones-cache-v1";

export type ReleaseChannel = "release-candidate" | "stable" | "development";

export type ReleaseInfo = {
  name: string;
  version: string;
  channel: ReleaseChannel;
  serviceWorkerCache: string;
};

/** 1.0.0-rc.1 es candidata, 1.0.0 es estable y cualquier otra forma es de desarrollo. */
export function channelFor(version: string): ReleaseChannel {
  if (/^\d+\.\d+\.\d+-rc\.\d+$/.test(version)) return "release-candidate";
  if (/^\d+\.\d+\.\d+$/.test(version)) return "stable";
  return "development";
}

export const RELEASE: ReleaseInfo = {
  name: packageJson.name,
  version: packageJson.version,
  channel: channelFor(packageJson.version),
  serviceWorkerCache: SERVICE_WORKER_CACHE
};
