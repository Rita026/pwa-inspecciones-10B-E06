/**
 * @jest-environment node
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { GET } from "../src/app/api/health/route";
import { SERVICE_WORKER_CACHE, channelFor } from "../src/lib/release/info";

type Milestone = {
  week: number;
  status: "integrado" | "parcial";
  artifacts: string[];
  tests: string[];
  gaps?: string[];
};

type ReleaseManifest = {
  version: string;
  channel: string;
  baseCommit: string;
  serviceWorker: { file: string; cacheName: string; appShell: string[] };
  healthCheck: { path: string; expect: Record<string, string | number> };
  integratedMilestones: Milestone[];
  criticalPath: { e2e: string };
  incidentDrills: { id: string; e2e: string; document: string }[];
  acceptance: string;
  runbook: string;
  rollback: { target: string };
};

const root = join(__dirname, "..");
const read = (file: string) => readFileSync(join(root, file), "utf8");
const isNonEmptyFile = (file: string) =>
  existsSync(join(root, file)) && statSync(join(root, file)).size > 0;

const manifest = JSON.parse(read("docs/release-manifest.json")) as ReleaseManifest;
const packageJson = JSON.parse(read("package.json")) as { version: string };
const serviceWorker = read(manifest.serviceWorker.file);

/** Lee una constante literal de public/sw.js, que no se puede importar. */
function serviceWorkerConstant(name: string): unknown {
  const match = serviceWorker.match(new RegExp(`const ${name} = (.+);`));
  if (!match) throw new Error(`public/sw.js no declara ${name}`);
  return JSON.parse(match[1]);
}

describe("manifiesto de la release candidata", () => {
  it("declara la versión de package.json y el canal que le corresponde", () => {
    expect(manifest.version).toBe(packageJson.version);
    expect(manifest.channel).toBe(channelFor(manifest.version));
    expect(manifest.channel).toBe("release-candidate");
    expect(manifest.healthCheck.expect.version).toBe(manifest.version);
    expect(manifest.healthCheck.expect.channel).toBe(manifest.channel);
  });

  it("la caché y el app shell coinciden con public/sw.js y con la app", () => {
    expect(serviceWorkerConstant("CACHE_NAME")).toBe(manifest.serviceWorker.cacheName);
    expect(SERVICE_WORKER_CACHE).toBe(manifest.serviceWorker.cacheName);
    expect(manifest.healthCheck.expect.serviceWorkerCache).toBe(manifest.serviceWorker.cacheName);
    expect(serviceWorkerConstant("APP_SHELL")).toEqual(manifest.serviceWorker.appShell);
  });

  it("cada artefacto y prueba que declara existe y no está vacío", () => {
    const declared = manifest.integratedMilestones.flatMap((m) => [...m.artifacts, ...m.tests]);
    declared.push(
      manifest.criticalPath.e2e,
      manifest.acceptance,
      manifest.runbook,
      ...manifest.incidentDrills.flatMap((d) => [d.e2e, d.document])
    );
    expect(declared.filter((file) => !isNonEmptyFile(file))).toEqual([]);
  });

  it("las brechas declaradas siguen sin existir; si alguien las agrega, el manifiesto debe actualizarse", () => {
    const partial = manifest.integratedMilestones.filter((m) => m.status === "parcial");
    for (const milestone of partial) {
      expect(milestone.gaps?.length).toBeGreaterThan(0);
      expect(milestone.gaps!.filter((file) => existsSync(join(root, file)))).toEqual([]);
    }
    for (const milestone of manifest.integratedMilestones.filter((m) => m.status === "integrado")) {
      expect(milestone.gaps).toBeUndefined();
      expect(milestone.tests.length).toBeGreaterThan(0);
    }
  });

  it("las semanas van en orden sin repetirse y la base y el rollback son SHA completos", () => {
    const weeks = manifest.integratedMilestones.map((m) => m.week);
    expect(weeks).toEqual([...new Set(weeks)].sort((a, b) => a - b));
    expect(weeks).toContain(13);
    expect(manifest.baseCommit).toMatch(/^[0-9a-f]{40}$/);
    expect(manifest.rollback.target).toBe(manifest.baseCommit);
  });

  it("cada simulacro de incidente tiene un id único", () => {
    const ids = manifest.incidentDrills.map((d) => d.id);
    expect(ids.length).toBeGreaterThanOrEqual(2);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("GET /api/health", () => {
  it("responde la versión, el canal y la caché que promete el manifiesto, sin guardarse en caché", async () => {
    const response = GET();
    const body = await response.json();

    expect(response.status).toBe(manifest.healthCheck.expect.httpStatus);
    expect(response.headers.get("Cache-Control")).toBe(manifest.healthCheck.expect.cacheControl);
    expect(body).toMatchObject({
      status: manifest.healthCheck.expect.status,
      version: manifest.version,
      channel: manifest.channel,
      serviceWorkerCache: manifest.serviceWorker.cacheName
    });
    expect(Number.isNaN(Date.parse(body.checkedAt))).toBe(false);
  });
});

describe("channelFor", () => {
  it.each([
    ["1.0.0-rc.1", "release-candidate"],
    ["1.0.0-rc.12", "release-candidate"],
    ["1.0.0", "stable"],
    ["1.0.0-rc", "development"],
    ["0.1.0-beta.1", "development"],
    ["v1.0.0", "development"]
  ])("%s es %s", (version, channel) => {
    expect(channelFor(version)).toBe(channel);
  });
});
