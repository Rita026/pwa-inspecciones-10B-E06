# Evidencia individual del equipo

> Un solo archivo compartido. Repitan la sección siguiente por cada integrante; cada persona escribe y explica su propia evidencia. Se aceptan evidencias previas equivalentes. El SHA final se entrega en Classroom después del último commit, para evitar modificar el commit que se está identificando.

- Grupo y equipo: 10B-E06
- Repositorio del equipo: https://github.com/Rita026/pwa-inspecciones-10B-E06

## Integrante: Rita González Sánchez

- Mi contribución concreta y enlace a archivo, commit anterior o revisión:
  Creé el repositorio del equipo, instalé las dependencias con `npm ci`,
  levanté el entorno de desarrollo con `npm run dev` y verifiqué que las tres
  inspecciones sintéticas (Laboratorio de Redes, Laboratorio de Electrónica y
  Laboratorio de Software) se mostraran correctamente en http://localhost:3000.
  También completé la sección de entorno y limitaciones en el README.
  Commit: https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/d3fef91f102741ab322193b81c4258a2f4822ddd

- Decisión que puedo explicar y por qué:
  Configuré el repositorio como público, siguiendo la indicación directa del
  docente, dado que el equipo no contaba todavía con su usuario de GitHub para
  invitarlo como colaborador en un repositorio privado. Esto permite que el
  proyecto sea accesible para su revisión mientras se resuelve el acceso formal.

- Comando o prueba proporcionada que ejecuté:
  npm ci, npm run dev y npm test

- Resultado real que observé:
  `npm ci` instaló 28 paquetes desde el lockfile y mostró 2 advertencias de
  vulnerabilidades de severidad alta en dependencias transitivas del starter.
  `npm run dev` inició el servidor correctamente y en http://localhost:3000 se
  mostraron las tres inspecciones sintéticas esperadas, cada una con su estado
  (sin incidencias / requiere atención), responsable y número de hallazgos.
  `npm test` ejecutó `tests/starter.spec.mjs` y el resultado fue
  "starter.spec.mjs: PASS".

- Qué verifica esa prueba y qué no verifica:
  La instalación y el servidor de desarrollo confirman que el proyecto corre
  correctamente y renderiza los datos sintéticos en pantalla. La prueba
  `starter.spec.mjs` verifica que el script "build" en package.json sea
  "next build" y que la página principal (src/app/page.tsx) contenga los
  textos "Inspecciones de laboratorio" y "sintéticos". No verifica que el
  proyecto compile sin errores para producción (no ejecuta next build), no
  revisa el comportamiento en otros sistemas operativos (solo se probó en
  Windows), y no cubre funcionalidades futuras como offline, sincronización
  o autenticación, que están fuera del alcance de esta semana.

- Limitación, dificultad o riesgo que identifiqué:
  Al revisar tsconfig.json, VS Code marca dos advertencias de deprecación en
  las opciones `target: es5` y `baseUrl`, que TypeScript dejará de soportar en
  una versión futura (no en la actual). No las modifiqué porque el proyecto
  funciona correctamente con esta configuración y cambiar la configuración
  base del starter no es parte del alcance de esta semana; además podría
  afectar la compatibilidad con el resto del equipo. Adicionalmente, `npm ci`
  reportó 2 advertencias de vulnerabilidades de severidad alta en dependencias
  del starter, que tampoco se modificaron por la misma razón de alcance.

- Uso de IA: herramienta, propósito, partes influenciadas y validación propia:
  Usé Claude (Anthropic) principalmente para entender la estructura y el alcance
  de la actividad (ACTIVIDAD-01.md, ACLARACION.md y START_HERE.md), y como guía
  paso a paso para: (1) resolver dudas sobre comandos de terminal y Git durante
  la creación e instalación del proyecto, (2) redactar un borrador de las
  secciones de entorno y limitaciones del README. Ejecuté personalmente cada comando en mi propia
  terminal y validé los resultados (instalación exitosa, carga correcta de la
  app en localhost:3000, y el PASS de la prueba) antes de documentarlos aquí.


## Integrante: Enrique Julian Gracia López

- Mi contribución concreta y enlace a archivo, commit anterior o revisión:
  Elaboré el análisis y la propuesta de decisión arquitectónica en
  [`docs/decision-record.md`](../docs/decision-record.md). Comparé PWA, web
  tradicional, app nativa y app multiplataforma según instalación, conectividad
  intermitente, distribución, desarrollo, mantenimiento y acceso al dispositivo.
  También documenté riesgos y validaciones que deberán realizarse en semanas
  posteriores. Este cambio debe incluirse en el siguiente commit final del equipo.

- Decisión que puedo explicar y por qué:
  Propuse conservar Next.js y evolucionar el producto como PWA. Para inspecciones
  de laboratorio, abrir la aplicación por URL reduce la fricción de distribución
  y una futura persistencia local puede evitar perder hallazgos cuando falle el
  Wi-Fi. No propuse afirmar que el modo offline ya funciona: el starter actual
  no tiene manifest, service worker, almacenamiento local ni sincronización.
  Una aplicación nativa o multiplataforma se reconsideraría si se necesita
  hardware especializado, ejecución confiable en segundo plano o si las pruebas
  muestran límites de compatibilidad que una PWA no puede cubrir.

- Comando o prueba proporcionada que ejecuté:
  `npm.cmd run verify` en PowerShell. Es el mismo script definido por
  `npm run verify`; se usó `npm.cmd` porque la política local bloquea el wrapper
  `npm.ps1`.

- Resultado real que observé:
  La primera ejecución no pudo iniciar con `npm` porque PowerShell bloqueó
  `npm.ps1`; además, antes de instalar dependencias el build no encontró
  `next`. Después de ejecutar `npm.cmd ci` desde el lockfile, `npm.cmd run
  verify` terminó con código 0: la prueba proporcionada mostró
  `starter.spec.mjs: PASS`, el build de Next.js compiló correctamente y el
  reporte indicó `Verificación técnica: pass. Revisión académica: pendiente.`
  Se generó `reports/verification.json` para adjuntarlo en Classroom.

- Qué verifica esa prueba y qué no verifica:
  `npm run verify` comprueba que existan los archivos requeridos, ejecuta la
  prueba proporcionada del starter y compila la aplicación con `next build`.
  Genera `reports/verification.json`. No evalúa la calidad del análisis del ADR,
  no certifica ausencia de secretos y no prueba instalación PWA, uso sin red,
  persistencia local ni sincronización.

- Limitación, dificultad o riesgo que identifiqué:
  La decisión PWA depende de capacidades que aún no existen en el proyecto. Al
  implementar almacenamiento local y sincronización podrían aparecer conflictos
  entre cambios de distintos dispositivos, límites de almacenamiento y diferencias
  de compatibilidad entre navegadores. Por ello el ADR propone validarlos con
  datos sintéticos antes de usar datos reales.

- Uso de IA: herramienta, propósito, partes influenciadas y validación propia:
  Usé Codex (OpenAI) para revisar las instrucciones de la actividad, estructurar
  un borrador de la comparación y redactar el ADR. Codex ejecutó la verificación
  local y el resultado se registró arriba. Antes de la entrega final debo revisar
  personalmente el ADR con el equipo, confirmar que refleja sus escenarios y
  aprobar el contenido antes de incluirlo en el commit final.

## Integrante: Katherine Daniela Gómez Merino

- Mi contribución concreta y enlace a archivo, commit anterior o revisión:
  Elaboré y documenté los requisitos del producto para la Semana 1 en docs/requirements.md. Mi contribución incluye la definición del problema y contexto, usuarios y escenarios, requisitos funcionales, requisitos no funcionales, datos sintéticos, límites y criterios de aceptación de la semana.
  Commit: https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/072179354e985b55adb20c5d732ab66c3e0bcc18

- Decisión que puedo explicar y por qué:
  Decidí diferenciar en los requisitos las funcionalidades que corresponden a la Semana 1 de las funcionalidades futuras. Esto permite documentar desde ahora características como el funcionamiento offline y la sincronización, sin implementarlas antes de la etapa indicada en la actividad.

- Comando o prueba proporcionada que ejecuté:
  Ejecuté npm ci para instalar las dependencias del proyecto y npm run verify para realizar la verificación indicada por el starter.

- Resultado real que observé:
  El entorno pudo instalar sus dependencias y se realizó la verificación del proyecto. La aplicación del starter permite visualizar las inspecciones sintéticas proporcionadas.

- Qué verifica esa prueba y qué no verifica:
  La prueba permite comprobar aspectos técnicos del proyecto, como la instalación de dependencias, la estructura esperada y la ejecución de las verificaciones proporcionadas por el starter. No demuestra que las funcionalidades futuras de operación offline, sincronización, notificaciones o autenticación estén implementadas ni comprueba por sí sola la calidad del análisis de los requisitos.

- Limitación, dificultad o riesgo que identifiqué:
  Una dificultad fue diferenciar claramente entre lo que debía documentarse como requisito futuro y lo que realmente debía implementarse durante la Semana 1. También identifiqué como riesgo que una conectividad intermitente pueda provocar pérdida de información durante una inspección, por lo que se documentó la operación offline y la sincronización como necesidades futuras.

- Uso de IA: herramienta, propósito, partes influenciadas y validación propia:
  Utilicé ChatGPT como apoyo para revisar y mejorar la redacción de los requisitos, organizar las secciones y comprobar que los requisitos fueran claros y verificables. La IA influyó principalmente en la redacción y organización del documento. La información fue revisada y validada con las instrucciones de la actividad, el código del starter y los requisitos solicitados por el profesor. La decisión final sobre el contenido y alcance del documento fue realizada por mí.


---------------------------------------------------------------------------------------------------
# Semana 2 — Evidencia individual

## Integrante: Rita González Sánchez

- Commit SHA evaluado: 09cb20a0c37af77307bec7d95bb3e5d74da1c6cd

- Decisión técnica que puedo explicar: 
Implementé los 3 estados (carga, error y vacío) usando los archivos especiales de Next.js (loading.tsx, error.tsx) en vez de manejar la lógica manualmente con useState, porque es el patrón recomendado por el framework y se integra automáticamente sin código adicional de control de flujo. Además, extraje la lógica de obtención de datos a una función asíncrona `getInspections()` que acepta un escenario (`ok`, `empty`, `error`), lo cual permite probarla de forma aislada con pruebas unitarias, sin depender de renderizar toda la página.

- Prueba que ejecuté y resultado: 
Verifiqué manualmente los 3 escenarios en el navegador (/, /?estado=vacio, /?estado=error) con npm run dev; los 3 se mostraron correctamente. Además, creé la prueba unitaria `tests/inspections.test.ts` y la ejecuté con `npm run test:unit` (Jest): las 3 pruebas pasaron correctamente (escenario "ok" regresa las 3 inspecciones, "empty" regresa un arreglo vacío, y "error" lanza el error esperado). El resultado completo fue "Test Suites: 2 passed, 2 total. Tests: 4 passed, 4 total" (incluyendo también la prueba del App Shell de mi compañera).

- Qué verifica esa prueba y qué no verifica:
La prueba unitaria verifica que la función `getInspections()` regrese los datos correctos según cada escenario simulado. No verifica que la interfaz visual (page.tsx) renderice correctamente esos datos en pantalla, ni el comportamiento del navegador ante una conexión real intermitente, ya que eso se validó únicamente de forma manual en el navegador.

- Limitación o fallo diagnosticado: 
Los estados de vacío y error se activan por parámetro de URL, no por una condición de red real, ya que el proyecto aún no está conectado a un backend. Además, al ejecutar `npm ci` después de que se agregó Jest al proyecto, se reportaron 2 vulnerabilidades (1 alta y 1 crítica) en dependencias del starter, que no se corrigieron por no ser parte del alcance de esta semana.

- Cambio que podría defender o modificar en vivo: 
Podría explicar y modificar en vivo el tiempo de demora simulada (NETWORK_DELAY_MS) en src/lib/data/inspections.ts, cambiando ese número para que la carga tarde más o menos tiempo.

- Uso declarado de IA: 
Usé Claude (Anthropic) para diseñar la estructura de los 3 estados usando las convenciones de Next.js (loading.tsx, error.tsx), para diseñar la prueba unitaria de la función getInspections(). Validé personalmente cada estado ejecutando el proyecto y navegando a las 3 URLs, y ejecuté las pruebas unitarias confirmando que pasaran correctamente antes de documentarlo aquí.


## Integrante: Katherine Daniela Gómez Merino

- Commit SHA evaluado: Se entregará en Classroom después del último commit, de acuerdo con las indicaciones de la actividad.

- Decisión técnica que puedo explicar: crear un AppShell reutilizable que centralice el encabezado, la navegación principal y el contenido mediante children, usando next/link y un nombre accesible para la navegación.

- Prueba que ejecuté y resultado: Ejecuté npm run test:unit, npm test, npm run build y npm run verify.

Resultados:
- npm run test:unit: PASS. La suite de App Shell pasó correctamente con 1 prueba aprobada.
- npm test: PASS. La prueba proporcionada por el starter terminó correctamente.
- npm run build: PASS. Next.js compiló correctamente el proyecto.
- npm run verify: PASS. La verificación técnica terminó correctamente.

- Limitación o fallo diagnosticado: La prueba verifica la estructura y navegación del App Shell, pero no demuestra por sí sola la instalación completa de la PWA ni el manifest, porque esa parte corresponde a otra sección del trabajo.

- Cambio que podría defender o modificar en vivo: Puedo explicar y modificar la estructura del App Shell, sus enlaces, aria-label, estilos o el contenido recibido mediante children.

- Uso declarado de IA (herramienta, propósito, validación): Utilice ChatGPT como apoyo para estructurar/revisar la implementación y las pruebas, pero revise el código, corregí la codificación, ejecute las pruebas y valide el resultado.


## Integrante: Enrique Julian Gracia López

- Commit SHA evaluado: `b93bfe27133c4d5a7deb8d4175af94c2d5f30adb`

- Decisión técnica que puedo explicar:
  Definí el manifest de la PWA con `display: "standalone"` para que, al ser
  instalada desde un navegador compatible, se abra como aplicación y no como
  una pestaña convencional. Establecí `start_url`, `scope` e `id` en la raíz
  (`/`) porque la aplicación actual se publica desde esa ruta. Conservé los
  colores del shell (`#f4f7fb` y `#3156d3`) y declaré los íconos existentes de
  192x192 y 512x512 px; el de 512 px también es `maskable` para adaptarse a
  los recortes de icono que aplica el sistema operativo. Finalmente conecté el
  manifest desde `src/app/layout.tsx` mediante
  `manifest: "/manifest.webmanifest"`.

- Prueba que ejecuté y resultado:
  Ejecuté `npm.cmd run test:unit`: Jest ejecutó 3 suites y 7 pruebas, todas
  aprobadas. La suite `tests/manifest.spec.ts` verifica que el layout publique
  el manifest, que la identidad, rutas, modo de visualización y colores sean
  los esperados y que existan las declaraciones de ambos íconos. También
  ejecuté `npm.cmd run verify`: la prueba proporcionada por el starter y el
  build de producción de Next.js terminaron correctamente; el reporte indicó
  `Verificación técnica: pass`.

- Limitación o fallo diagnosticado:
  El manifest permite que un navegador compatible reconozca la aplicación para
  su instalación, pero aún no existe un service worker ni una estrategia de
  caché. Por ello no se ha implementado ni comprobado el uso sin conexión, la
  persistencia local o la sincronización de inspecciones.

- Cambio que podría defender o modificar en vivo:
  Puedo modificar los campos del manifest —por ejemplo los colores, la ruta de
  inicio, el modo de visualización o las declaraciones de íconos— y actualizar
  la prueba correspondiente para mantener esos requisitos comprobables.

- Uso declarado de IA (herramienta, propósito, validación):
  Usé Codex (OpenAI) para revisar los campos necesarios del manifest, crear la
  prueba automatizada y comprobar la integración con el layout. Revisé los
  cambios y validé personalmente el resultado al ejecutar `npm.cmd run
  test:unit` y `npm.cmd run verify`, ambos con resultado satisfactorio.


-----------------------------------------------------------------------------------------------------------

# Semana 3 — Evidencia individual

## Integrante: Enrique Julian Gracia López

- Commit SHA evaluado:
  `107da5005a2d18893018b7a565d21e600f6f4d4d`

- Decisión técnica que puedo explicar:
  Implementé el service worker con una caché de aplicación única llamada
  `inspecciones-cache-v1`. Durante `install` guarda desde el inicio la página
  principal (`/`), el manifest publicado (`/manifest.webmanifest`) y el
  fallback (`/offline.html`). Para las navegaciones usa red primero: si la red
  falla, responde con la página principal guardada y, si esa copia no existe,
  con la página sin conexión. En `activate` elimina exclusivamente cachés
  antiguas cuyo nombre inicia con `inspecciones-cache-`, sin afectar posibles
  cachés ajenas del mismo origen. No forcé `skipWaiting`, por lo que una nueva
  versión espera a que las pestañas que usan la anterior terminen antes de
  tomar control; esto evita interrumpir una sesión abierta durante una
  actualización.

- Prueba que ejecuté y resultado:
  Ejecuté `npm.cmd ci --ignore-scripts --no-audit --no-fund`, que reinstaló las
  dependencias desde el lockfile sin modificarlo. Después ejecuté `npm.cmd run
  test:unit -- --runInBand`: Jest aprobó 4 suites y 11 pruebas. La nueva suite
  `tests/service-worker.spec.ts` simula los eventos `install`, `activate` y
  `fetch` del service worker; verifica la precarga de los tres recursos, la
  eliminación selectiva de cachés antiguas, el fallback a inicio y después a
  offline, y el registro de `/sw.js` con scope `/`. Finalmente ejecuté
  `npm.cmd run verify`: la prueba inicial y el build de producción de Next.js
  terminaron correctamente con `Verificación técnica: pass`.

- Limitación o fallo diagnosticado:
  Las pruebas del worker usan dobles de prueba para Cache Storage y red, por
  lo que aún no sustituyen una validación manual en Chrome/Edge con DevTools en
  modo offline e instalación real. Esta entrega solo conserva el shell inicial:
  no persiste nuevos datos de inspecciones, no sincroniza cambios y no muestra
  una notificación visual cuando exista una nueva versión. Además, mientras
  haya una pestaña controlada por una versión anterior, la actualización queda
  en espera deliberadamente hasta que pueda activarse de forma segura.

- Cambio que podría defender o modificar en vivo:
  Puedo cambiar los recursos de `APP_SHELL`, el nombre o versión de la caché,
  o el orden de fallback en `public/sw.js`, y ajustar la prueba simulada para
  demostrar el comportamiento esperado. También puedo cambiar el scope o el
  momento de registro desde `src/lib/pwa/register-service-worker.ts`.

- Uso declarado de IA (herramienta, propósito, validación):
  Usé Codex (OpenAI) para analizar el alcance, proponer la estrategia de caché,
  verificar el service worker y redactar pruebas reproducibles. Revisé los
  cambios generados y validé el resultado con los comandos indicados arriba:
  instalación limpia, pruebas unitarias y build/verificación de producción.


## Integrante: Rita González Sánchez

- Commit SHA evaluado: f6490fabfa20575333105d7b1ea04f4fac7727e3

- Decisión técnica que puedo explicar:
Creé la página de respaldo `public/offline.html` como un archivo HTML estático simple
(sin depender de React ni de Next.js), porque el Service Worker necesita poder mostrarla
incluso cuando falla la red y no hay forma de renderizar componentes dinámicos en ese
momento; un HTML plano garantiza que siempre esté disponible desde la caché.

- Prueba que ejecuté y resultado:
Creé `tests/offline.spec.ts`, que simula el entorno de un Service Worker (self, caches,
fetch) para probar el comportamiento de `public/sw.js` sin necesidad de un navegador real.
Ejecuté `npm run test:unit` y las 4 pruebas de este archivo pasaron correctamente, junto
con las demás pruebas del equipo (Test Suites: 5 passed, 5 total; Tests: 15 passed, 15 total).

- Qué verifica esa prueba y qué no verifica:
Verifica que el Service Worker guarde en caché los archivos correctos durante "install",
que borre únicamente las cachés viejas del proyecto durante "activate" (sin tocar cachés
ajenas), y que responda con contenido cacheado cuando la red falla en una navegación, así
como que no intercepte peticiones que no son de navegación. No verifica el comportamiento
en un navegador real ni en un despliegue de producción, ya que usa un entorno simulado.

- Limitación o fallo diagnosticado:
El Service Worker actual solo cachea 3 archivos fijos (la página principal, el manifest y
la página offline); no cachea otros recursos dinámicos ni datos que se generen después de
la carga inicial. Esto significa que si el usuario navega a otra parte de la app sin haber
tenido conexión antes, no habrá contenido guardado para mostrarle.

- Cambio que podría defender o modificar en vivo:
Podría explicar y modificar en vivo el contenido de `public/offline.html` (el mensaje que
se muestra), o el número de versión de la caché en `sw.js` (cambiar "v1" por "v2" para
forzar una actualización).

- Uso declarado de IA (herramienta, propósito, validación):
Usé Claude (Anthropic) para diseñar la página de respaldo offline, para construir la prueba
`tests/offline.spec.ts` de forma compatible con la implementación real de `sw.js` de mi
compañero Enrique, y para redactar esta evidencia y la sección del README de esta semana.
Validé personalmente ejecutando `npm run test:unit` y confirmando que todas las pruebas
pasaran correctamente antes de documentarlo aquí.

## Integrante: Katherine Daniela Gómez Merino

- Commit SHA evaluado: `f5c8b55f8a6ac8ee53d2e46eeb12b10cb8ebfad6`

- Decisión técnica que puedo explicar: 
Documenté la estrategia de caché utilizada por el Service Worker en docs/cache-strategy.md. 
La decisión principal es utilizar una estrategia Network First para las solicitudes de navegación: 
primero se intenta obtener la página desde la red y, si no hay conexión, se consulta la caché. 
El fallback utiliza primero la página principal / y, si no está disponible, offline.html. 
También documenté el uso de una caché versionada (inspecciones-cache-v1) y la eliminación de versiones anteriores 
durante activate, para evitar conservar recursos obsoletos.

- Prueba que ejecuté y resultado:
Ejecuté npm run test:unit -- --runInBand y las 5 suites pasaron correctamente, con 15 pruebas aprobadas 
y 0 fallos. Después ejecuté npm run verify, que completó correctamente la prueba inicial y 
el build de producción de Next.js, mostrando Verificación técnica: pass.

- Limitación o fallo diagnosticado:
La estrategia actual está limitada a las solicitudes de navegación. No implementa una estrategia 
específica para APIs, imágenes u otros recursos individuales, ni sincronización de datos cuando 
vuelve la conexión. Además, el contenido disponible sin conexión depende de los recursos que fueron 
incluidos previamente en el App Shell.

- Cambio que podría defender o modificar en vivo:
Puedo modificar en vivo la estrategia documentada, por ejemplo cambiar los recursos incluidos en el 
App Shell, actualizar la versión de la caché de inspecciones-cache-v1 a inspecciones-cache-v2, modificar 
el orden del fallback o documentar una estrategia específica para otro tipo de recurso, explicando 
qué efecto tendría cada cambio en el comportamiento offline.

- Uso declarado de IA (herramienta, propósito, validación):
Usé ChatGPT (OpenAI) para analizar la implementación existente del Service Worker, ayudar a estructurar
 y redactar la documentación de la estrategia de caché y revisar que la explicación correspondiera con el código real. 
 Validé personalmente el contenido revisando los archivos del proyecto y ejecutando npm run test:unit -- --runInBand 
 y npm run verify, cuyos resultados fueron correctos.


---------------------------------------------------------------------------------------------------
# Semana 4 — Evidencia individual


## Integrante: Rita González Sánchez

- Commit SHA evaluado: abc309117bac8e39aa586d5908e9cc364b3ebd3b

- Decisión técnica que puedo explicar:
Implementé la ruta de detalle (`/inspecciones/[id]`) usando CSR (Client-Side Rendering):
la página se renderiza vacía en el servidor y, una vez en el navegador, hace una petición
a una API interna (`/api/inspecciones/[id]`) para obtener los datos, mostrando un estado de
carga mientras espera. Elegí crear una API route separada (en vez de llamar directamente a
`getInspectionById()` desde el componente cliente) porque las funciones del servidor no se
pueden ejecutar directamente en el navegador; la API actúa como puente entre ambos lados.

- Prueba que ejecuté y resultado:
Probé manualmente los 3 estados de la ruta en el navegador: con datos válidos, con error
forzado y con un id inexistente; los 3 funcionaron correctamente. Además, creé
`tests/inspection-api.test.ts`, que ejecuta directamente la función `GET` de mi API
(sin necesidad de un navegador) y confirma 3 casos: responde 200 con los datos correctos,
404 cuando el id no existe, y 500 cuando se fuerza el escenario de error. Ejecuté
`npm run test:unit` y las 3 pruebas pasaron, junto con las demás del equipo
(Test Suites: 7 passed, 7 total; Tests: 21 passed, 21 total).

- Qué verifica esa prueba y qué no verifica:
Verifica que mi API responda con el código de estado correcto (200, 404, 500) y con los
datos esperados en cada caso, ejecutando la función real del servidor. No verifica el
comportamiento visual de la página (eso se probó manualmente en el navegador), ni el
rendimiento bajo carga con múltiples usuarios simultáneos.

- Limitación o fallo diagnosticado:
Al probar el estado de error por primera vez, detecté que el parámetro `?estado=error` de
la URL no se reenviaba a la petición interna hacia la API, por lo que el error nunca se
activaba; lo corregí leyendo `window.location.search`. Después, al crear la prueba de la
API, Jest falló con "ReferenceError: Request is not defined", porque el entorno de pruebas
del equipo (jsdom) no incluye los objetos Request/Response de las API routes de Next.js.
Lo resolví agregando `@jest-environment node` al inicio de mi archivo de prueba, afectando
solo ese archivo, sin tocar la configuración general ni las pruebas de mis compañeros.

- Cambio que podría defender o modificar en vivo:
Podría explicar y modificar en vivo el manejo del parámetro de error en la API
(`src/app/api/inspecciones/[id]/route.ts`), el contenido del componente `loading-state.tsx`.

- Uso declarado de IA (herramienta, propósito, validación):
Usé Claude (Anthropic) para diseñar la arquitectura de la ruta CSR (API interna +
componente cliente), para diagnosticar y corregir el error del parámetro no reenviado, y
para resolver el error de entorno de Jest en mi prueba de la API. Validé personalmente
cada estado en el navegador y confirmé que todas las pruebas pasaran correctamente
(`npm run test:unit`) antes de documentarlo aquí.

## Integrante: Enrique Julian Gracia López

- Commit SHA evaluado:
  `dd966ab901f69bf81633bf2c267728ca1468c285` (`feat: agregar listado SSR de
  inspecciones`).

- Decisión técnica que puedo explicar:
  Implementé `/inspecciones` como un Server Component asíncrono, sin
  `"use client"`, que llama directamente a `getInspections()` desde
  `src/lib/data/inspections.ts`. Declaré `dynamic = "force-dynamic"` para que
  Next.js lo renderice en el servidor en cada solicitud; sin esa configuración,
  como los datos sintéticos no dependen de una API dinámica, Next.js podría
  prerenderizar la ruta como estática. Cada tarjeta usa `next/link` hacia
  `/inspecciones/[id]`, conserva semántica de lista y ofrece un nombre accesible
  para abrir el detalle.

- Prueba que ejecuté y resultado:
  Ejecuté `npm.cmd run test:unit -- --runInBand`: las 5 suites y las 15 pruebas
  aprobaron. Esta suite comprueba los escenarios `ok`, `empty` y `error` de
  `getInspections()` y los componentes existentes. También ejecuté `npm.cmd run
  verify`, equivalente a `make verify` en este repositorio: la prueba del
  starter mostró `PASS` y el build de producción finalizó correctamente. La
  salida de Next identificó `/inspecciones` como `ƒ Dynamic (server-rendered on
  demand)`. Finalmente, inicié el build de producción, consulté
  `/inspecciones` y recibí HTTP 200 con los tres laboratorios y los enlaces
  `/inspecciones/inspection-001`, `/inspection-002` y `/inspection-003`.

- Limitación o fallo diagnosticado:
  La fuente de datos sigue siendo sintética y espera 600 ms de forma simulada;
  por tanto, el tiempo observado no representa una base de datos ni la latencia
  de un servicio real. El estado de error del listado depende de una falla que
  lance `getInspections()` y lo captura el límite de error global de la
  aplicación; no se implementó reintento ni conectividad real en esta ruta.

- Cambio que podría defender o modificar en vivo:
  Puedo explicar o ajustar `dynamic = "force-dynamic"`, la estructura semántica
  del listado y las rutas generadas por cada `Link`. También puedo sustituir la
  fuente sintética por una función de servidor que conserve el mismo contrato
  `Promise<Inspection[]>` sin convertir la página en cliente.

- Uso declarado de IA (herramienta, propósito, validación):
  Usé Codex (OpenAI) para revisar la estructura existente, proponer la ruta SSR,
  mejorar la accesibilidad de las tarjetas enlazadas y redactar esta evidencia.
  Revisé personalmente los cambios, los datos sintéticos y los resultados de
  las verificaciones antes de incorporarlos al repositorio.


## Integrante: Katherine Daniela Gómez Merino

- Commit SHA evaluado: ed73f778c90fcf859bb3e82a59fca2a25a8d0bdf

- Decisión técnica que puedo explicar: 
Comparé CSR y SSR y documenté la decisión de utilizar SSR para el listado /inspecciones y 
CSR para el detalle /inspecciones/[id]. El listado obtiene los datos mediante getInspections() 
en el servidor y utiliza force-dynamic, mientras que el detalle utiliza un Client Component 
con useEffect, useState, useParams y fetch() para consultar el API y controlar los estados de carga, 
éxito, error y registro no encontrado.

- Prueba que ejecuté y resultado: 
Ejecuté npm run test:unit. El resultado fue 6 suites aprobadas, 
18 pruebas aprobadas, 0 fallos. La prueba tests/rendering.spec.ts también pasó correctamente.

- Limitación o fallo diagnosticado: 
La prueba automatizada de tests/rendering.spec.ts verifica las características principales 
de las implementaciones CSR y SSR mediante sus archivos fuente. No sustituye una prueba de
integración ejecutando la aplicación completa en un navegador ni una medición de rendimiento 
en producción. Además, el proyecto utiliza datos sintéticos.

- Cambio que podría defender o modificar en vivo: Puedo explicar y modificar la estrategia 
de renderizado de cada ruta. Por ejemplo, puedo justificar por qué el listado utiliza SSR
y por qué el detalle utiliza CSR, así como modificar las pruebas para comprobar cambios en 
los estados de carga, error o registro no encontrado.

- Uso declarado de IA (herramienta, propósito, validación): Se utilizó ChatGPT como apoyo 
para estructurar la documentación de la comparación CSR vs SSR, proponer la estructura de 
las pruebas y revisar la redacción. Los cambios fueron revisados y adaptados al código real 
del repositorio. La validación se realizó ejecutando npm run test:unit, obteniendo 6 suites y 18 pruebas aprobadas.


---------------------------------------------------------------------------------------------------
# Semana 5 — Evidencia individual

## Integrante: Rita González Sánchez

- Commit SHA evaluado: 86fdac84bb9c070ccf0af12550dd2e30c34826e3

- Decisión técnica que puedo explicar:
Elegí IndexedDB (a través de la librería `idb`) para el almacenamiento local en vez de
localStorage, porque necesitamos guardar múltiples registros estructurados, consultarlos
por estado de sincronización (mediante un índice `by-sync-status`), y no bloquear la app
mientras se leen o escriben datos, algo que localStorage no soporta bien al ser síncrono
y limitado en tamaño. Para evitar duplicados al sincronizar, cada inspección se identifica
por un `localId` generado en el dispositivo antes de cualquier intento de envío, de modo
que un reintento no debería crear un registro nuevo si el servidor reconoce ese mismo id.
Para resolver conflictos, implementé la estrategia "gana el más reciente" (Last-Write-Wins),
comparando el campo `updatedAt` de la versión local contra la del servidor, por ser una
estrategia simple, determinista y fácil de explicar.

- Prueba que ejecuté y resultado:
Ejecuté la batería de pruebas unitarias del proyecto mediante el comando npm run test:unit. Los resultados fueron satisfactorios: las 8 suites de pruebas pasaron correctamente (28 pruebas aprobadas y ninguna fallida). En particular, la suite sync-queue.test.ts validó el comportamiento de la cola de sincronización, incluyendo el manejo de estados, reintentos y sincronización de inspecciones.

- Qué verifica esa prueba y qué no verifica:
Verifica que la lógica implementada funcione de acuerdo con los casos definidos en las pruebas unitarias, incluyendo la cola de sincronización y otros componentes principales de la aplicación. Sin embargo, no verifica el comportamiento en un navegador con condiciones reales de uso, como pérdida de conexión, cierre inesperado de la pestaña o interacción con un servidor real.

- Limitación o fallo diagnosticado:
La política de conflicto "Last-Write-Wins" puede descartar un cambio legítimo si dos
ediciones ocurren con el mismo timestamp o muy cerca en el tiempo; en ese caso, se conserva
la versión local por decisión de diseño, lo cual no siempre sería lo correcto. Además, la
base de datos local (IndexedDB) no tiene un límite de tamaño definido: si se acumulan muchas
inspecciones sin sincronizar, podría llenarse sin que el usuario lo note.

- Cambio que podría defender o modificar en vivo:
Podría explicar y modificar en vivo el número máximo de reintentos (`MAX_RETRIES` en
`queue.ts`), o cambiar la política de conflicto para que, en caso de timestamps iguales,
gane la versión del servidor en vez de la local.

- Uso declarado de IA (herramienta, propósito, validación):
Usé Claude (Anthropic) para diseñar la estructura de datos local, la lógica de la cola de sincronización con reintentos y la política de resolución de conflictos, así como para comprender por qué IndexedDB es más adecuado que localStorage para este caso. Posteriormente validé la implementación ejecutando las pruebas unitarias del proyecto (npm run test:unit), verificando que todas las pruebas pasaran correctamente.


## Integrante: Enrique Julian Gracia López

- Commit SHA de implementación: `0bd9d5fbd2b9e501e7e0e5dce9d6a043dead423e`.

- Contribución y decisión técnica que puedo explicar:
  Integré un panel cliente en la portada que usa la cola existente para crear
  una inspección sintética, contar las no confirmadas y simular su envío. Corregí
  la cola para reintentar registros en `error`, recuperar los que quedaron en
  `syncing` y limitar a tres intentos iniciados. El `localId` se conserva en
  cada reintento; un receptor real debe imponer unicidad por esa clave. Elegí
  mostrar también los errores agotados en el contador para no ocultar trabajo
  sin confirmar. La política Last Write Wins queda definida y probada como
  función pura, a la espera de un servidor que proporcione versiones remotas.

- Prueba ejecutada y resultado observado:
  Codex ejecutó `npm.cmd ci` y `npm.cmd run verify` en Windows. La instalación
  terminó; `verify` aprobó estructura, prueba inicial, 9 suites Jest con 32
  pruebas y build de producción. `tests/sync.spec.ts` reproduce persistencia,
  reintentos, respuesta perdida, límite de intentos, recuperación y conflictos
  con IndexedDB simulado. `tests/sync-demo-panel.test.tsx` comprueba el flujo
  crear → 1 pendiente → sincronizar → 0. La ruta principal del build devolvió
  HTTP 200 y el HTML contenía el panel y sus botones. Estas pruebas no
  comprueban un navegador real ni la entrega a un servidor.

- Limitación o fallo diagnosticado:
  El panel usa un remitente simulado: `synced` no significa persistencia remota.
  No hay deduplicación ni resolución de conflictos extremo a extremo sin un
  backend. El Service Worker no precachea el JavaScript del panel para recarga
  totalmente offline; la protección contra dos ejecuciones simultáneas solo
  cubre una pestaña. No hubo un navegador disponible en este entorno para
  comprobar visualmente los clics. `npm ci` informó un aviso alto y uno crítico
  de dependencias, sin impedir la verificación.

- Cambio que podría defender o modificar en vivo:
  Puedo mostrar cómo `MAX_RETRIES` afecta la cola, por qué el contador incluye
  errores y cómo el receptor debe devolver el mismo `serverId` para un
  `localId` repetido. También puedo explicar por qué el demo no equivale a un
  servidor real.

- Uso declarado de IA (herramienta, propósito, validación):
  Usé Codex (OpenAI) para revisar el proyecto, corregir la cola, crear el
  panel, redactar la política y escribir las pruebas. Codex ejecutó los
  comandos y revisó sus resultados.


## Integrante: Katherine Daniela Gómez Merino

- Commit SHA evaluado: 859230d6e31a4e1aca858a499028f690454353ab

- Decisión técnica que puedo explicar:
  La aplicación utiliza una cola local de inspecciones pendientes y una sincronización simulada. 
  Esto permite comprobar el flujo de creación, almacenamiento local y procesamiento de 
  inspecciones sin enviar datos reales a un servidor. 

- Prueba que ejecuté y resultado:
  Verifiqué manualmente el flujo desde el navegador. El contador inició en 0. 
  Al seleccionar «Crear inspección de prueba», aumentó a 1 y apareció el mensaje 
  «Inspección sintética guardada localmente y pendiente de sincronización». Después 
  seleccioné «Simular sincronización» y la aplicación mostró «Sincronización simulada: 
  1 confirmadas, 0 fallidas y 0 omitidas. No se enviaron datos a un servidor». Finalmente, 
  el contador regresó a 0 y al seleccionar «Actualizar contador» permaneció en 0. 
  También revisé visualmente la legibilidad de los textos, la claridad de los botones,
  la organización de los mensajes y la adaptación de la interfaz al tamaño de la ventana, 
  sin identificar problemas durante la revisión.

- Limitación o fallo diagnosticado:
  No identifiqué un fallo funcional o visual durante la prueba manual. La principal 
  limitación es que la sincronización es simulada y no realiza un envío real a un servidor, 
  por lo que esta prueba no demuestra persistencia o sincronización con un backend real.

- Cambio que podría defender o modificar en vivo:
  Puedo explicar y defender el flujo de creación de una inspección sintética, su incorporación 
  a la cola local, el cambio del contador de pendientes y el proceso de sincronización simulada 
  que confirma la inspección y actualiza el contador.

- Uso declarado de IA (herramienta, propósito, validación):
  Utilicé ChatGPT como apoyo para organizar los pasos de la prueba manual y estructurar la documentación 
  de la evidencia. La validación fue realizada personalmente en el navegador, ejecutando las acciones, 
  observando los mensajes y valores mostrados por la aplicación y realizando la revisión visual antes 
  de documentar los resultados.

----------------------------------------------------------------------------------------------------
# Semana 6 — Evidencia individual

## Integrante: Rita González Sánchez

- Commit SHA evaluado: ea1e5f00f7061489d5bbf4d7ba44cf05577a9c67

- Decisión técnica que puedo explicar: 
  Implementé `camera.ts` y `geolocation.ts` con permisos mínimos (solo se solicitan bajo acción del usuario) y un resultado discriminado (`unsupported` / `denied` / `error` / `granted`). En geolocalización usé únicamente `getCurrentPosition` (sin `watchPosition`) y `enableHighAccuracy: false` por defecto para reducir impacto en batería y privacidad.

- Prueba que ejecuté y resultado: 
  `npx tsc --noEmit` (sin errores de tipos) y `make verify` → pass (9 test suites, 32 tests, build de Next.js exitoso).

- Limitación o fallo diagnosticado: 
  Las APIs de cámara y geolocalización solo funcionan en contexto seguro (HTTPS o localhost). Cuando la API no existe o el permiso es denegado, el módulo devuelve un estado de fallback para que la aplicación continúe sin romperse.

- Cambio que podría defender o modificar en vivo: 
  Podría cambiar `enableHighAccuracy` a `true` o agregar `facingMode: "environment"` en cámara si se requiere mayor precisión, manteniendo el mismo patrón de fallback.

- Uso declarado de IA (herramienta, propósito, validación): 
  Utilicé Grok (xAI) para revisar estructura del código, proponer patrón de resultado discriminado y esqueleto de geolocalización. Revisé el código y ejecuté `make verify` localmente antes de subir.


## Integrante: Enrique Julian Gracia López

- Commit SHA de mi implementación y pruebas:
  [`849cb5d30a7064bca1ff2794b011175bc2408b37`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/849cb5d30a7064bca1ff2794b011175bc2408b37).
  Esta evidencia se agrega en un commit posterior para poder citar un SHA real.
  Para la entrega se debe fijar el último SHA de la rama, que incluye la
  implementación, la evidencia y la integración en los entregables compartidos.

- Mi contribución concreta:
  [`src/lib/notifications/client.ts`](../src/lib/notifications/client.ts) y
  [`src/components/notifications-demo-panel.tsx`](../src/components/notifications-demo-panel.tsx),
  integrado en la portada con dos acciones: pedir permiso y mostrar una
  notificación local de prueba. Agregué la sección de notificaciones en
  [`docs/capabilities.md`](../docs/capabilities.md) y el README; moví mi suite
  del cliente a `tests/capabilities.spec.ts`, la ruta obligatoria de la actividad,
  sin duplicar sus pruebas. Añadí su ejecución al workflow de Semana 6 y los
  artefactos requeridos al verificador local. Agregué pruebas de notificaciones;
  no modifiqué cámara, geolocalización, Service Worker ni evidencias de mis compañeras.

- Decisión técnica que puedo explicar:
  Consultar el permiso no abre diálogos. `requestNotificationPermission()` se
  invoca directamente desde el clic, respeta permisos concedidos o denegados y
  conserva `default` si se cierra el diálogo. `showTestNotification()` vuelve
  a comprobar el permiso y reutiliza el Service Worker activo mediante
  `getRegistration()` y `showNotification()`. No espera indefinidamente a
  `serviceWorker.ready`: si no hay registro activo, permite reintentar. Elegí
  esta API para usar el registro existente sin cambiarlo; el fallback es un
  mensaje en pantalla. El título y cuerpo son sintéticos y la etiqueta fija
  evita acumular pruebas del mismo tipo. La notificación es local, sin
  suscripciones push ni backend. Referencias consultadas:
  [solicitud de permiso](https://developer.mozilla.org/en-US/docs/Web/API/Notification/requestPermission_static)
  y [showNotification](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/showNotification).

- Prueba ejecutada y resultado real (10 de octubre de 2026):
  Codex ejecutó `npm.cmd ci` con Node.js v24.11.1 y npm 10.9.2: instalación
  correcta de 384 paquetes. Después ejecutó `npm.cmd run verify`, equivalente
  exacto a `make verify` según el Makefile: starter PASS, 12 suites y 66 pruebas
  Jest aprobadas, tipos válidos y build de producción correcto. El reporte
  generado fue `reports/verification.json`, con verificación técnica `pass`.
  De las pruebas, 34 corresponden a esta contribución y se reproducen con:
  `npm.cmd run test:unit -- --runInBand tests/capabilities.spec.ts tests/notifications-ssr.test.ts tests/notifications-demo-panel.test.tsx`.
  Verifican SSR sin APIs del navegador, permisos, ausencia de soporte, contexto
  inseguro, errores, registro inactivo, envío sintético, controles de la UI y
  prevención de solicitudes duplicadas. Las APIs de notificaciones se simulan.
  Además, con `npm.cmd run dev -- --hostname 127.0.0.1 --port 3010`, Codex revisó
  la portada en un navegador aislado: permiso inicial `default`, Service Worker
  activo y fallback de bloqueo cuando el navegador devolvió `denied` después
  del clic y la recarga. A 390 px de ancho no hubo desbordamiento horizontal.

- Limitación o fallo diagnosticado:
  No se confirmó visualmente una notificación nativa con permiso concedido;
  ese flujo está cubierto con mocks y falta validarlo personalmente. `sent`
  significa que la API aceptó la solicitud, no garantiza que el sistema muestre
  un aviso (por ejemplo, con No molestar). Se requiere HTTPS o localhost, APIs
  compatibles y un Service Worker activo. No hay avisos remotos ni programados.
  La instalación informó 23 vulnerabilidades de dependencias (19 moderadas,
  3 altas y 1 crítica); no se cambiaron las dependencias en este incremento.
  La primera ejecución de [Actions Semana 6](https://github.com/Rita026/pwa-inspecciones-10B-E06/actions/runs/38060493187)
  falló en el check de artefactos porque faltaban `docs/capabilities.md` y
  `tests/capabilities.spec.ts`; el README también llegaba hasta Semana 5.
  Completé lo correspondiente a mis notificaciones en esos entregables y
  actualicé `verify` para detectar la ausencia de los archivos de Semana 6.
  Tras trasladar la suite y completar esa documentación, Codex volvió a ejecutar
  `npm.cmd run verify`: estructura, starter, 12 suites con 66 pruebas y build
  de producción terminaron correctamente.
  Esta cobertura sigue limitada a notificaciones: no demuestra pruebas de
  cámara o geolocalización ni una evaluación académica completa de la semana.

- Cambio que podría defender o modificar en vivo:
  Puedo explicar la diferencia entre solicitar permiso y mostrar un aviso,
  cambiar el mensaje sintético o su etiqueta y actualizar las pruebas.
  Para validar manualmente: abrir la portada, pulsar «Pedir permiso de
  notificaciones», aceptar y pulsar «Mostrar notificación de prueba»; repetir
  bloqueando el permiso desde la configuración del sitio y comprobar el fallback.

- Uso declarado de IA (herramienta, propósito, validación):
  Usé Codex (OpenAI) para analizar el proyecto, implementar el cliente y el
  panel, escribir las pruebas y redactar esta evidencia. Codex ejecutó los
  comandos y la revisión del navegador indicados arriba. La validación humana
  está pendiente: antes de entregar debo revisar y comprender el código,
  reproducir la prueba en mi navegador y confirmar la notificación nativa.


## Integrante: Katherine Daniela Gómez Merino

- Commit SHA evaluado: 8eb769aea80e1556927d8b692dd7fbad29538e8f

- Decisión técnica que puedo explicar: 
Se creó un panel independiente para probar los permisos de cámara y ubicación. 
Se reutilizaron las funciones existentes requestCameraAccess() 
y requestCurrentPosition(). Se muestran mensajes para los resultados de permiso concedido, 
denegado, función no disponible y error. La cámara se detiene después de comprobar el 
acceso para no mantenerla activa innecesariamente.

- Prueba que ejecuté y resultado: 
Ejecuté npm.cmd run test:unit -- --runInBand: las 12 suites y las 66 pruebas pasaron. 
Ejecuté npm.cmd run build: la compilación finalizó correctamente. También probé manualmente 
en el navegador los permisos de cámara y ubicación, aceptándolos y denegándolos; los mensajes 
se mostraron correctamente.

- Limitación o fallo diagnosticado:
El acceso a la cámara y la ubicación depende de los permisos del usuario, del navegador
y de la disponibilidad del dispositivo. Si se deniegan los permisos o la función no está
disponible, la aplicación informa de la situación y permite continuar utilizándola.

- Cambio que podría defender o modificar en vivo:
Puedo explicar el funcionamiento de los dos botones, el uso de las funciones existentes, 
el manejo de los distintos resultados y la actualización de los mensajes sin bloquear la aplicación.

- Uso declarado de IA (herramienta, propósito, validación):
Utilicé ChatGPT como apoyo para organizar la implementación, revisar los pasos de Git y preparar la
documentación. Validé el resultado ejecutando las pruebas unitarias, la compilación de producción
y las pruebas manuales en el navegador.


-----------------------------------------------------------------------------------------------------
# Semana 8 — Evidencia individual

## Integrante: Rita González Sánchez

- Grupo y equipo: 10°"B" E06

- Mi contribución de esta semana y enlace:
  Implementé las pruebas de integración de la cola de sincronización (`tests/integration/sync-flow.test.ts` y `tests/integration/sync-idempotency.test.ts`): persistencia de una inspección pendiente tras simular recarga de página, y verificación de que reintentar la sincronización de la misma operación no reenvía ni deja pendientes duplicados. Agregué la prueba unitaria de la cola (`tests/unit/queue.spec.ts`) sobre el paso a `synced` y el agotamiento de reintentos (`MAX_RETRIES` / `skipped`). Demostré el defecto controlado en rama temporal (marcar `pending` en lugar de `synced` tras un envío OK), registré el fallo del test de idempotencia y restauré el código hasta volver a verde.
  Commit: [`cb862935d5a2fdceda33cbe334a4463baa344994`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/cb862935d5a2fdceda33cbe334a4463baa344994)

- Decisión técnica y motivo:
  Usar `fake-indexeddb` y `jest.resetModules()` en integración para simular pérdida de estado en memoria sin perder IndexedDB, acercando el caso a “guardar offline y recargar”. En unitarias, asertar estados y contadores de la cola (`synced`, pendientes, `skipped`) en lugar de solo comprobar que las funciones existen. El defecto controlado se limitó a cambiar `syncStatus: "synced"` por `"pending"` tras un `result.ok`, porque es el punto que hace que el registro salga de la cola pendiente; así el test de idempotencia falla de forma clara y reproducible.

- Prueba/comando que ejecuté:
  `npx jest tests/unit tests/integration`
  y, para el defecto controlado:
  `npx jest tests/integration/sync-idempotency.test.ts`
  (con el código roto y después de restaurar).

- Resultado observado y enlace al reporte:
  Con el código correcto: 3 suites y 4 tests en verde (unit + dos de integración). Con el defecto introducido: el test de idempotencia falló con `Expected: 0, Received: 1` en la segunda sincronización (`r2.synced`). Tras restaurar `syncStatus: "synced"`, el mismo test volvió a pasar. Commit de las pruebas: https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/cb862935d5a2fdceda33cbe334a4463baa344994 — el reporte global de CI se enlazará al SHA final común cuando se integre con el resto del equipo.

- Qué demuestra y qué no demuestra:
  Demuestra que una inspección encolada persiste en IndexedDB tras reiniciar módulos, que una sincronización exitosa saca el registro de pendientes y que un segundo `syncPendingInspections` no vuelve a llamar al sender ni reporta otro `synced`. También demuestra que la suite detecta la regresión de no marcar como sincronizado. No demuestra sincronización contra un servidor real, deduplicación en el backend ni el flujo E2E completo desde la UI (formulario, offline de red y permisos denegados), que corresponden a otras capas/integrantes.

- Limitación o riesgo:
  Las pruebas usan un sender simulado (fixture) y `fake-indexeddb`; no validan red real, Service Worker ni permisos del dispositivo. Si IndexedDB no se aísla entre suites en el mismo proceso, podría haber interferencia entre tests; en esta ejecución no se observó. El defecto controlado no se entregó integrado: solo se usó en rama temporal y se restauró antes de continuar.

- IA: herramienta, propósito, partes influidas y validación propia:
  Utilicé asistencia de IA (Grok) para estructurar los casos de integración/unitarias, el procedimiento del defecto controlado y el borrador de esta evidencia. Las pruebas las ejecuté localmente con Jest y validé en verde (y en rojo a propósito en el defecto) antes de considerar el incremento listo. Revisé rutas de import, aserciones y que el cambio del defecto fuera reversible y no se subiera a la rama de entrega.


## Integrante: Katherine Daniela Gómez Merino

- Grupo y equipo: 10°"B" E06

- Mi contribución de esta semana y enlace: Implementé un formulario para registrar inspecciones con datos ingresados por el usuario. Agregué validaciones para evitar guardar datos inválidos, el almacenamiento local mediante IndexedDB, la opción de obtener la ubicación del dispositivo y una prueba unitaria para la validación. También elaboré el documento docs/test-strategy.md.
Enlace a mi contribución: https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/f217010ba7d44d7784005cb42138d4b289460b8b
 Commit: [`f217010ba7d44d7784005cb42138d4b289460b8b`]

- Decisión técnica y motivo: Separé la validación en la función validateInspectionForm para comprobar los datos antes de guardarlos. Utilicé queueInspection para almacenar las inspecciones localmente y dejé la geolocalización como una opción independiente, de modo que el usuario pueda guardar una inspección sin proporcionar su ubicación.

- Prueba/comando que ejecuté: npm.cmd run test:unit -- --runInBand, npm.cmd run typecheck y npm.cmd run build. También probé manualmente el formulario desde el navegador.

- Resultado observado y enlace al reporte: Las pruebas unitarias finalizaron correctamente: 16 suites aprobadas y 78 pruebas exitosas. La comprobación de TypeScript terminó sin errores y la compilación de producción fue exitosa.Los resultados se registraron en docs/test-strategy.md.
Enlace al documento: https://github.com/Rita026/pwa-inspecciones-10B-E06/blob/feature/formulario-inspecciones/docs/test-strategy.md

- Qué demuestra y qué no demuestra: Los resultados demuestran que las pruebas unitarias existentes pasan, que la validación contempla datos válidos e inválidos y que el proyecto compila correctamente. La prueba manual confirmó que se puede guardar una inspección localmente sin solicitar la ubicación. Esto no demuestra que las inspecciones se hayan enviado a un servidor real ni que la sincronización remota funcione correctamente.

- Limitación o riesgo: Las inspecciones quedan almacenadas localmente y pendientes de sincronización. La geolocalización depende de los permisos del usuario, del navegador y del dispositivo. 

- IA: herramienta, propósito, partes influidas y validación propia; o «no utilicé IA»: Utilicé ChatGPT como apoyo para desarrollar y revisar el formulario, la validación, la integración de la ubicación opcional, la prueba unitaria y la estrategia de pruebas. Validé los cambios ejecutando las pruebas unitarias, la comprobación de TypeScript y la compilación, además de probar manualmente el guardado local de una inspección.


## Integrante: Enrique Julian Gracia López

- Grupo y equipo: 10°"B" E06

- Mi contribución de esta semana y enlace:
  Revisé e implementé las pruebas E2E con Playwright en `tests/e2e/inspection-flow.spec.ts` y su configuración `playwright.config.ts` (flujo completo y variante con permiso negado), y el workflow `.github/workflows/academic-evaluation.yml`. Agregué los scripts `test:e2e` y `test:e2e:build`, ignoré `playwright-report/` y `test-results/` y documenté los casos en el README y en `docs/test-strategy.md`.
  Para los nombres de campos y botones revisé el formulario de Katherine (`src/components/inspection-form.tsx`, rama `feature/formulario-inspecciones`) y usé exactamente sus etiquetas: «Lugar de inspección», «Responsable», «Fecha», «Estado», «Número de hallazgos», «Resumen» y los botones «Obtener ubicación del dispositivo» y «Guardar inspección»; de la cola de Rita, «Actualizar contador» y «Simular sincronización».
  Commits: [`7cae7b17ce2ba94651d201cf568e2cd06eb40d4e`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/7cae7b17ce2ba94651d201cf568e2cd06eb40d4e) (E2E), [`304c9516989d7b32993eba29443902f07ba539e1`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/304c9516989d7b32993eba29443902f07ba539e1) (workflow) y [`9516516f349c212f58ab96a68de7de2d3986e800`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/9516516f349c212f58ab96a68de7de2d3986e800) (documentación).

- Decisión técnica y motivo:
  Las E2E corren contra el build de producción (`next start`) en Chromium real, no contra mocks: así IndexedDB, el Service Worker y el permiso de geolocalización son los del navegador. La red se corta con `context.setOffline(true)` para demostrar que guardar no depende del servidor, y la persistencia se comprueba leyendo IndexedDB y recargando la página (mismo `localId` antes y después). La variante negada no concede el permiso, por lo que Chromium responde `PERMISSION_DENIED` igual que cuando la persona lo rechaza. Los selectores usan las etiquetas accesibles y la región de cada panel, para que la prueba falle si cambian los nombres acordados con el formulario. El workflow corre en orden lint, tipos, Jest, build y E2E, con `set -euo pipefail` y sin `continue-on-error`, para que un fallo no quede oculto, y sube el reporte de Playwright aunque falle.

- Prueba/comando que ejecuté:
  `npm run build` y `npx playwright test`; para descartar pruebas intermitentes, `npx playwright test --repeat-each=3`. Para comprobar que detectan errores, hice temporalmente que el formulario exigiera coordenadas, reconstruí y volví a ejecutar `npx playwright test`; luego restauré el archivo. También ejecuté localmente los pasos del workflow: `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:unit -- --runInBand` y `CI=true npx playwright test`.

- Resultado observado y enlace al reporte:
  `npx playwright test`: 4 pruebas aprobadas (validación, flujo completo sin conexión, permiso concedido y permiso negado). Con `--repeat-each=3`: 12 de 12 aprobadas. Con el defecto introducido fallaron justo el flujo completo y la variante con permiso negado (no aparecía «Inspección guardada localmente…») y la de permiso concedido siguió pasando; al restaurar, las 4 volvieron a pasar. Pasos del workflow en local: lint sin advertencias, typecheck sin errores, starter PASS, Jest 16 suites y 78 pruebas aprobadas, build correcto y E2E 4/4. Ejecución del workflow en verde sobre `main` (commit `38810e96bd50969f7eb2a3ee302b28769bb30d10`): [Academic Evaluation](https://github.com/Rita026/pwa-inspecciones-10B-E06/actions/runs/40263154007); el reporte HTML y las trazas quedan en su artefacto `academic-evidence-w08-e2e`. También documenté la pirámide de pruebas, el CI, los supuestos y los fallos encontrados en `docs/test-strategy.md` y la sección «Semana 8 — Entrega» del README.

- Qué demuestra y qué no demuestra:
  Demuestra, desde la interfaz, que datos inválidos no se guardan, que una inspección capturada sin conexión queda en IndexedDB con todos sus campos, sobrevive a la recarga con la misma identidad y se confirma una sola vez, y que negar la ubicación no bloquea el guardado ni la sincronización (se guarda sin `coordinates`). No demuestra sincronización con un servidor real (la app usa un receptor simulado), ni el comportamiento en Firefox, Safari o en un dispositivo móvil físico, ni la recarga de la página estando todavía sin conexión.

- Limitación o riesgo:
  Sólo se prueba Chromium de escritorio. El contador de pendientes no se actualiza solo al guardar desde el formulario: la prueba pulsa «Actualizar contador», que es lo que haría la persona. Si se cambia el texto de una etiqueta o un botón del formulario, las E2E fallan a propósito y hay que actualizarlas junto con el cambio. La primera ejecución del workflow en GitHub descarga Chromium y tarda unos minutos más.

- IA: herramienta, propósito, partes influidas y validación propia:
  Usé Claude Code (Anthropic) como asistente de programación para proponer la estructura de las pruebas, el workflow y el borrador de esta evidencia. Revisé e implementé el resultado: comprobé que los selectores coinciden con el formulario de Katherine, ejecuté las pruebas en mi equipo (en verde, y en rojo a propósito con el defecto controlado) y revisé que el workflow no oculte fallos ni use secretos.

-------------------------------------------------------------------------------------------
# Semana 9 — Evidencia individual

## Integrante: Katherine Daniela Gómez Merino

- Commit SHA evaluado: d1603dabefb281985f576e6ba98fafc3b773069a

- Decisión técnica que puedo explicar: Se creó un inventario de privacidad para identificar los datos manejados por las inspecciones y sus riesgos. También se agregó una utilidad de minimización que genera resúmenes con únicamente el estado de la inspección y el número de hallazgos, evitando copiar identificadores, nombres, coordenadas GPS y metadatos de sincronización.

- Prueba que ejecuté y resultado: npm.cmd test: PASS (starter.spec.mjs). npm.cmd run build: compilación correcta y generación de páginas; npm.cmd run typecheck: terminó sin errores. git diff --cached --check: sin errores.

- Limitación o fallo diagnosticado: robots.txt comunica instrucciones a los rastreadores web, pero no sustituye los controles de acceso. La utilidad de minimización debe utilizarse en los puntos de la aplicación donde se necesiten resúmenes; crearla no significa que todos los datos estén automáticamente protegidos.

- Cambio que podría defender o modificar en vivo: Explicar el inventario de datos, justificar por qué las coordenadas GPS y el nombre del inspector requieren cuidado, y demostrar cómo toPrivacySafeSummary devuelve únicamente status y findings sin modificar el registro original.

- Uso declarado de IA (herramienta, propósito, validación): ChatGPT se utilizó como apoyo para estructurar el inventario de privacidad, redactar la documentación y elaborar la utilidad de minimización. Los cambios se validaron mediante las pruebas, la compilación, la comprobación de tipos y Git. Estas comprobaciones no demuestran por sí solas que toda la aplicación aplique minimización de datos.


## Integrante: Enrique Julian Gracia López

- Commit SHA evaluado:
  [`457819c279066c7d720dc6915fe5c115e2150d90`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/457819c279066c7d720dc6915fe5c115e2150d90), rama `feat/enrique-seguridad-semana-09` integrada en `develop`. Incluye mis cuatro commits: [`b3c57b7`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/b3c57b7f448a65d579fb29c763d97f63d25272a0) (cabeceras y middleware), [`5ec7a94`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/5ec7a9433b6cdedb121376ccc8edb0cdf65bffe7) (pruebas), [`d6b2c68`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/d6b2c688bb61e4d648f818033c09b95ee6314a95) (workflow) y [`457819c`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/457819c279066c7d720dc6915fe5c115e2150d90) (README).

- Decisión técnica que puedo explicar:
  Apliqué la CSP con un nonce nuevo por petición en `src/middleware.ts`, con las reglas en `src/lib/security/headers.ts`, en lugar de una CSP fija con `'unsafe-inline'` en `next.config.mjs`. Next.js 14 inserta `<script>` en línea en cada página; con `'unsafe-inline'` cualquier script inyectado también se ejecutaría. El middleware pone el nonce en la CSP de la petición, Next.js lo copia a sus scripts (los 18 `<script>` de la portada lo llevan) y `'strict-dynamic'` deja cargar los chunks que esos scripts piden. El costo es que ninguna página se puede prerenderar, por eso el layout usa `force-dynamic` (antes solo `/_not-found` era estática). `Permissions-Policy` deja la cámara y la ubicación solo al propio origen porque las usa `src/lib/device/`, y `Referrer-Policy: same-origin` evita mandar a otros sitios las URL de detalle con el id de la inspección, un dato que el inventario de privacidad pide no exponer. También quité `X-Powered-By`.

- Prueba que ejecuté y resultado:
  `npm run test:security`: 32 de 32. Observa la CSP generada (en producción los scripts solo se ejecutan con el nonce, sin `'unsafe-inline'`, `'unsafe-eval'` ni orígenes externos, y un nonce con comillas o `;` se rechaza), las demás cabeceras, que el middleware las aplica y entrega a Next.js el mismo nonce, que ningún `.env` se puede subir, que no hay credenciales con formato conocido en los archivos (con un control de muestras sintéticas) y que el código no usa variables `NEXT_PUBLIC_`.
  `CI=true npx playwright test` contra `next start`: 14 de 14, incluidas las 4 de la semana 8, que siguen pasando bajo la CSP; con `--repeat-each=3`, 42 de 42. Las E2E de cabeceras revisan 7 rutas, el nonce en cada `<script>`, que la app se hidrata, registra el Service Worker y consulta la API sin mensajes de CSP, y que un `<script>` inyectado en el HTML sin nonce no se ejecuta mientras que uno con el nonce sí.
  `npm run verify`: `pass` (17 suites y 110 pruebas de Jest, lint, tipos y build).
  Defectos controlados, cada uno restaurado después: `'unsafe-inline'` en `script-src` hace fallar 2 pruebas de Jest; un archivo nuevo con una clave de AWS falsa hace fallar el escaneo, que indica `src/lib/config-prueba.ts:1`; si el middleware no envía la CSP fallan 9 de las 10 E2E de cabeceras.
  Queda fuera: Firefox, Safari y móviles, HSTS con HTTPS real y credenciales sin un formato reconocible.

- Limitación o fallo diagnosticado:
  Mi primera prueba de inyección agregaba el `<script>` con `page.evaluate` de Playwright y falló: el script sí se ejecutó. La misma inyección hecha en el HTML que entrega el servidor sí fue bloqueada, así que el problema estaba en la prueba y no en la CSP: el código que Playwright ejecuta desde fuera de la página no representa un XSS. La corregí interceptando la respuesta con `page.route` y conservando sus cabeceras, y agregué un script con el nonce correcto como control de que la inyección sí llega a la página.
  También diagnostiqué que la búsqueda por palabras de `public-tests/check.sh` ya fallaba en `develop`: coincide con nombres de dependencias en `package-lock.json` y con palabras de la documentación. Por eso mi prueba busca formatos de credenciales y no palabras; mis archivos no agregan coincidencias.
  Límites que quedan: `style-src` admite estilos en línea (los usa `offline.html`), `/_next/static` no pasa por el middleware y la API `/api/inspecciones/[id]` no tiene autenticación.

- Cambio que podría defender o modificar en vivo:
  Cambiar `geolocation=(self)` por `geolocation=()` en `PERMISSIONS_POLICY` (`src/lib/security/headers.ts`). Lo probé: falla la prueba de Jest de `Permissions-Policy` y, tras `npm run build`, falla la E2E «con permiso concedido la ubicación se guarda junto con la inspección», porque la cabecera bloquea la ubicación aunque la persona la conceda. También puedo agregar `'unsafe-inline'` a `script-src` y mostrar qué pruebas fallan y por qué.

- Uso declarado de IA (herramienta, propósito, validación):
  Usé Claude Code (Anthropic) como asistente de programación para proponer la estructura de las cabeceras, el middleware, las pruebas, el paso del workflow y el borrador de esta evidencia. Apliqué y revisé el resultado: comprobé que cada directiva corresponde a algo que la app usa (Service Worker, manifest, API, cámara y ubicación), revisé las cabeceras reales con `next start` y `curl`, ejecuté las pruebas en mi equipo en verde y en rojo con los defectos controlados, y revisé que el workflow no oculte fallos ni use credenciales.


## Integrante: Rita González Sánchez

- Commit SHA evaluado:
  [`1ccf9302b205971fbe97bc073df8e6cb0b61ddae`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/1ccf9302b205971fbe97bc073df8e6cb0b61ddae) — `docs/threat-model.md` (modelo de amenazas semana 9). Documento: https://github.com/Rita026/pwa-inspecciones-10B-E06/blob/1ccf9302b205971fbe97bc073df8e6cb0b61ddae/docs/threat-model.md

- Decisión técnica que puedo explicar:
  Elaborar el modelo de amenazas a partir de lo ya implementado por el equipo, sin inventar controles. Se mapearon activos reales (datos de inspección en IndexedDB, coordenadas opcionales, metadatos de sync, Service Worker, integridad de scripts, permisos de cámara/geo) a amenazas (XSS en campos de texto, clickjacking, abuso de permisos, filtración en resúmenes, secretos en el repo, Referer con IDs) y a controles existentes: CSP con nonce y cabeceras (`src/lib/security/headers.ts` + middleware), validación del formulario, `toPrivacySafeSummary` (`privacy.ts`), inventario de privacidad, `robots.txt` y `tests/security.spec.ts`. Se documentaron residuos (IndexedDB legible en el mismo origen, API demo sin auth, robots no es control de acceso) para no sobreclaim de seguridad.

- Prueba que ejecuté y resultado:
  Verifiqué que el artefacto `docs/threat-model.md` está en el commit evaluado y que el check de semana 9 exige el conjunto completo (`threat-model`, `privacy-data-inventory`, `src/lib/security/`, `tests/security.spec.ts`, `public/robots.txt`). Con el modelo en develop, el fallo previo del workflow por falta de `threat-model.md` queda cubierto. El enlace al reporte global de Actions se actualizará con el SHA final en `main` tras el merge develop → main.

- Limitación o fallo diagnosticado:
  El modelo solo es tan fuerte como la implementación: si `toPrivacySafeSummary` no se usa en todos los puntos de salida, el riesgo de filtración en logs/resúmenes permanece. HSTS y HTTPS reales dependen del despliegue; en local no se fuerza HSTS. La API de demostración no tiene autenticación ni autorización de servidor.

- Cambio que podría defender o modificar en vivo:
  Añadir o quitar una amenaza/control en la tabla (por ejemplo enlazar explícitamente T1 con una prueba de validación o de CSP) y explicar por qué el control mitiga o no del todo el riesgo residual en IndexedDB.

- Uso declarado de IA (herramienta, propósito, validación):
  Asistencia para estructurar el documento (secciones, tablas de activos y amenazas) alineado al código del repositorio. Validación propia: crucé cada control con rutas reales (`headers.ts`, `privacy.ts`, `validation.ts`, `robots.txt`, pruebas de seguridad) y contrasté los límites con lo ya documentado por el equipo.


------------------------------------------------------------------------------------------------------
# Semana 10 — Evidencia individual

## Integrante: Rita González Sánchez

- Commit SHA evaluado:
  [`90e5d28ad5fda3fd568c02ba140afe5bbfc593e6`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/90e5d28ad5fda3fd568c02ba140afe5bbfc593e6) — `docs/runbook.md` (recuperación ante versión defectuosa, rollback de artefacto y Service Worker). Documento: https://github.com/Rita026/pwa-inspecciones-10B-E06/blob/90e5d28ad5fda3fd568c02ba140afe5bbfc593e6/docs/runbook.md

- Decisión técnica que puedo explicar:
  Documentar un runbook operativo separado del proceso de release: síntomas de versión mala, rollback por tag/imagen/SHA, y recuperación del Service Worker (unregister + limpiar Cache Storage) sin borrar IndexedDB como primer paso. Se asume despliegue con el Dockerfile del equipo y la PWA offline existente; se dejan límites explícitos (rollback no repara datos locales del usuario; no hay orquestador cloud obligatorio en el curso).

- Prueba que ejecuté y resultado:
  Verifiqué que existe `docs/runbook.md` y el enlace desde el README. El contrato público de la semana exige además Dockerfile, release-process, smoke y workflow (trabajo del resto del equipo). Verificación del repo: `npm ci`, `npm run verify` / `make verify` según README; el enlace de Actions se completará con el SHA final en `main`.

- Limitación o fallo diagnosticado:
  El runbook no fuerza la actualización del SW en todos los clientes a la vez; la mitigación es por origen y perfil de navegador. Un rollback de servidor no deshace escrituras locales en IndexedDB si una versión mala ya persistió datos incorrectos.

- Cambio que podría defender o modificar en vivo:
  Añadir al checklist post-recuperación el healthcheck concreto o alinear el apartado del SW con la estrategia de caché documentada en `docs/release-process.md`.

- Uso declarado de IA (herramienta, propósito, validación):
  Asistencia para estructurar el runbook (síntomas, rollback, SW, límites) alineado a la PWA del repositorio. Validación propia: crucé el documento con el alcance de la semana 10 (artefacto, smoke, rollback/SW), IndexedDB/cola offline y la separación respecto a `docs/release-process.md`.


## Integrante:
- Commit SHA evaluado:
- Decisión técnica que puedo explicar:
- Prueba que ejecuté y resultado:
- Limitación o fallo diagnosticado:
- Cambio que podría defender o modificar en vivo:
- Uso declarado de IA (herramienta, propósito, validación):


## Integrante:
- Commit SHA evaluado:
- Decisión técnica que puedo explicar:
- Prueba que ejecuté y resultado:
- Limitación o fallo diagnosticado:
- Cambio que podría defender o modificar en vivo:
- Uso declarado de IA (herramienta, propósito, validación):


> No necesitan inventar un error ni escribir pruebas nuevas. «Ejecuté npm test» es insuficiente como explicación: indiquen qué observa la prueba y qué comportamiento queda fuera.


------------------------------------------------------------------------------------------------------
# Semana 13 — Evidencia individual

## Integrante: Enrique Julian Gracia López

- Commit SHA evaluado:
  El último commit de la rama `week13/enrique-release-candidata`, que es el que agrega este apartado. Su SHA se entrega en Classroom porque, según `ACLARACION.md`, no se escribe dentro de un commit. Mis commits de la semana, sobre `develop` en `c35f878`: [`181761d`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/181761d3485212318c20d2b41da880ab15d02767) (versión `1.0.0-rc.1` y `/api/health`), [`b40a9e5`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/b40a9e5eeab5af3f3622f1bf7a7f385ddbfd532c) (manifiesto, aceptación, simulacro y runbook), [`b594caa`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/b594caab1eb5b2e4b02a74d676ca5e4c2e952e53) (pruebas Jest y E2E), [`85d42d9`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/85d42d985f0340e4f613c7fbfc617f4c57a8a6c0) (CI) y [`8934fb5`](https://github.com/Rita026/pwa-inspecciones-10B-E06/commit/8934fb5eb609afb6bb6246c4aeabc6c7476202b2) (README).

- Decisión técnica que puedo explicar:
  Hice del manifiesto de release un contrato que una prueba verifica, en lugar de un documento suelto o uno generado en el build. `docs/release-manifest.json` declara versión, caché del Service Worker, health check, semanas integradas y brechas; `tests/release-manifest.test.ts` lo cruza con `package.json`, con `CACHE_NAME` y `APP_SHELL` de `public/sw.js`, con la respuesta de `/api/health` y con la existencia de cada archivo, y comprueba que las brechas de la semana 10 sigan sin existir, para que el manifiesto no quede desactualizado cuando alguien las agregue. Generarlo en el build sería más exacto para la versión, pero no registraría qué semana quedó parcial ni qué límites se aceptan. El costo es que el nombre de la caché vive en dos lugares, porque `public/sw.js` no puede importar módulos; la prueba falla si se separan. Para el incidente elegí simulacros automatizados en Playwright (SIM-01 y SIM-02) en lugar de una demostración manual, para que la evidencia se repita en cada push.

- Prueba que ejecuté y resultado:
  `npm ci` limpio y después `npm.cmd run verify`: `pass` (18 suites y 123 pruebas de Jest, lint, tipos y build). `CI=true npx playwright test` contra `next start`: 17 de 17. El critical path observa que `/api/health` responde la versión y la caché del manifiesto con `no-store` y CSP, que el pie muestra la misma versión, que el Service Worker toma control con exactamente el app shell en caché, que una captura sin red queda `pending` en IndexedDB y que, tras recargar con red, se sincroniza una vez con el mismo `localId` (`retryCount: 1`). SIM-01: con la red cortada el health check queda «sin respuesta», la captura se guarda, la recarga la atiende el Service Worker y al volver la red queda un solo registro sincronizado. SIM-02: una caché `inspecciones-cache-v0` sembrada con un `/` defectuoso desaparece al activarse el Service Worker y sin red se ve la app correcta.
  Defectos controlados, restaurados después: si `activate` no borra cachés viejas falla SIM-02; si `CACHE_NAME` cambia a `v2` sin actualizar el manifiesto, o `/api/health` responde `1.0.0-rc.0`, falla 1 de 13 pruebas del manifiesto.
  Queda fuera: detener el proceso Node real, una caída a mitad de la sincronización, Firefox, Safari y móviles.

- Limitación o fallo diagnosticado:
  Una sonda temporal mostró que, tras recargar sin red, la app se hidrata con 0 peticiones fallidas, pero no gracias al Service Worker: `public/sw.js` solo guarda `/`, el manifest y `offline.html`, y los chunks de `/_next/static` vienen de la caché HTTP de Chromium. Si esa caché se expulsa, la recarga sin red quedaría sin interactividad (hallazgo H-01 de `docs/incident-drill.md`, condición C-02 de `docs/acceptance.md`).
  También diagnostiqué que la línea 5 de `public-tests/check.sh` pasa sin revisar nada en mi equipo: `rg` no está en el `PATH` de Bash y la negación convierte «command not found» en éxito. Ejecutada con ripgrep encuentra 21 coincidencias en 7 archivos que ya estaban en `develop`, ninguna en los de esta semana.
  Faltan los artefactos de la semana 10 (`Dockerfile`, `docs/release-process.md` y `tests/smoke.spec.ts`); los declaré como brechas en el manifiesto.

- Cambio que podría defender o modificar en vivo:
  Subir la caché a `inspecciones-cache-v2` en los tres lugares (`public/sw.js`, `src/lib/release/info.ts` y el manifiesto) y mostrar que todo sigue en verde; después cambiarla solo en `public/sw.js` y mostrar qué prueba falla y por qué. También puedo quitar el `caches.delete` del `activate` y mostrar cómo falla SIM-02.

- Uso declarado de IA (herramienta, propósito, validación):
  Usé Claude Code (Anthropic) como asistente de programación: implementó el incremento (versión, `/api/health`, manifiesto, pruebas Jest y E2E y cambios de CI), redactó la documentación y el borrador de esta evidencia, y ejecutó en mi equipo las pruebas y los defectos controlados descritos arriba. La validación ejecutable es la de este apartado: instalación limpia, `verify`, 17 E2E y los tres defectos controlados. Antes de la defensa técnica reviso el código y repito los defectos para poder explicarlos y modificarlos en vivo.
