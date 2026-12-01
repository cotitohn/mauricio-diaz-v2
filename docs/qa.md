# Evidencia de QA — landing personal v2 de Mauricio Diaz

- **Sitio:** https://cotitohn.github.io/mauricio-diaz-v2/
- **Repo:** https://github.com/cotitohn/mauricio-diaz-v2
- **Commit en `main` (QA inicial):** `040e59273204b7aae5da9e1daf87504b010413c4` (squash del [PR #5](https://github.com/cotitohn/mauricio-diaz-v2/pull/5), «Landing v2: SEO y GEO»)
- **Fecha del QA inicial:** 1 de diciembre de 2026, entre las 15:19 y las 15:32 (America/Tegucigalpa, UTC−6)
- **Re-verificación bloqueantes (PR 6, rama `v2/qa`):** 1 de diciembre de 2026, ~21:50 UTC — Playwright Chromium sobre `dist/es/` + inspección de PNG en local tras `npm run build`
- **Criterios:** sección 14 del brief (con la sección 12 de rendimiento y accesibilidad) y la guía anti-slop
- **Método (inicial):** solo lectura. **Método (PR 6):** correcciones mínimas + verificación automatizada/local en el artefacto de build.

## Veredicto

La v2 **sí está publicada** en las tres URLs, con `noindex, follow`, contenido factual, i18n recíproco, 0 KB de JavaScript y Lighthouse móvil en 100 / 100 / 100 en Rendimiento, Accesibilidad y Buenas prácticas. La v1 no se tocó.

**Veredicto tras PR 6:** los **dos bloqueantes originales quedan corregidos y verificados en build local** (ver sección 11). El resto de criterios de la sección 14 se mantiene como en el QA inicial sobre producción (`040e592`), salvo los assets y la firma que aún no están desplegados hasta merge/deploy.

**Bloqueantes históricos (pre-PR 6):**

1. **La interacción firma no corría** — shorthand CSS inválido y desplazamiento del haz con `translateY(100%)` relativo al propio haz.
2. **Imágenes raster en negro** — Resvg no rasteriza rellenos `oklch()`; los PNG salían con RGB 0.

## Resumen por criterio (sección 14)

| Criterio | Resultado | Evidencia breve |
|---|---|---|
| La v1 sigue igual; este trabajo no tocó `cotitohn/mauricio-diaz` | **Pasa** | `main` sigue en `186e368c…`; `/es/` responde 200 |
| v2 responde 200 en `/`, `/es/` y `/en/`, con `noindex, follow` | **Pasa** | Las tres URLs 200; meta robots idéntica en todo el HTML |
| Lighthouse móvil: Rendimiento ≥ 90, Accesibilidad ≥ 95, Buenas prácticas ≥ 95, SEO = 100 (el aviso de `noindex` no falla la fase 1) | **Pasa, con nota** | 100 / 100 / 100 / 69 en `/es/` y `/en/`. El único fallo de SEO es `is-crawlable` por `noindex` |
| JS inicial ≤ 80 KB gzip; primer load móvil ≤ 1,2 MB | **Pasa** | JS = 0 B; transferencia total 107 KiB (109 455 B en `/es/`, 109 414 B en `/en/`) |
| Capturas 390×844 y 1440×900: normal, reduced-motion y sin JS; todo el contenido y el CTA visibles | **Pasa** | 12 capturas a página completa, sin desborde horizontal; CTA visible en todas. Sin JS es idéntico a normal (0 px de diferencia) |
| Teclado, foco, contraste AA, `alt`, un solo `h1` | **Pasa** | `lang` correcto, 1 `h1`, `alt` en el monograma, `:focus-visible`, contraste Lighthouse = 1, accesibilidad 100 |
| Validadores en verde: schema, hreflang recíproco, gemelos `.md` y `llms.txt` en 200; `curl` de rastreadores muestra el texto | **Pasa, con nota** | JSON-LD válido en análisis local; la API de validator.schema.org devolvió `fetchError: NOT_FOUND`. hreflang recíproco. Gemelos y `llms.txt` en 200. Los tres UA vieron el texto completo |
| Checklist anti-slop y prueba de intercambio; no confundir con la v1 ni con un bento-terminal | **Pasa** (PR 6) | Anti-slop y distancia de la v1 sin cambios respecto al QA inicial; **interacción firma verificada** en Chromium/Playwright tras el fix (rastro `scaleY` ~0,55 al 55 % de scroll; haz `top` ~3427 px; ver §11 B1). Prueba de intercambio: **pasa justito** (§10) |
| Cero datos inventados | **Pasa** | Sin lorem, cifras, testimonios ni clientes inventados. Lo no confirmado está dicho con honestidad |
| Cero menciones publicadas de ERP, SAP, .NET u otras no confirmadas | **Pasa** | Cero coincidencias en el HTML en vivo |
| Un solo CTA principal, a WhatsApp +504 3395-7261 | **Pasa** | `https://wa.me/50433957261` en el hero y en Contacto, con mensaje prellenado |

---

## 1. Deploy de `040e592`

El HTML en vivo **aún no traía** `application/ld+json` a las 15:19:11 (America/Tegucigalpa): el `Last-Modified` era 15:15:47, correspondiente al deploy del PR #4.

Minutos después, el workflow **Deploy to GitHub Pages** del PR #5 ya había terminado:

| Campo | Valor |
|---|---|
| Run | [46747433560](https://github.com/cotitohn/mauricio-diaz-v2/actions/runs/46747433560), run #4 |
| `head_sha` | `040e59273204b7aae5da9e1daf87504b010413c4` |
| Evento | `push` a `main` |
| Estado | `completed` / **`success`** |
| Inicio | 2026-12-01 15:18:47 America/Tegucigalpa |
| Fin | 2026-12-01 15:19:22 America/Tegucigalpa |
| `Last-Modified` en vivo de `/es/` | 2026-12-01 15:19:16 America/Tegucigalpa (`ETag: "6b0f39d4-52bf"`) |

A las 15:19:32 el HTML de `/es/` ya contenía `application/ld+json`, `rel="canonical"`, `hreflang` y Open Graph. Las comprobaciones de este informe se hicieron sobre ese deploy.

---

## 2. Comprobaciones en vivo (HTTP)

Base: `https://cotitohn.github.io/mauricio-diaz-v2`. Medido el 2026-12-01 a las 15:19–15:21 (America/Tegucigalpa).

| Ruta | Estado | Bytes | `Content-Type` |
|---|---:|---:|---|
| `/` | 200 | 5 486 | `text/html; charset=utf-8` |
| `/es/` | 200 | 21 183 | `text/html; charset=utf-8` |
| `/en/` | 200 | 20 708 | `text/html; charset=utf-8` |
| `/llms.txt` | 200 | 2 743 | `text/plain; charset=utf-8` |
| `/llms-full.txt` | 200 | 7 860 | `text/plain; charset=utf-8` |
| `/en/llms.txt` | 200 | 2 659 | `text/plain; charset=utf-8` |
| `/es/index.md` | 200 | 5 010 | `text/markdown; charset=utf-8` |
| `/en/index.md` | 200 | 4 786 | `text/markdown; charset=utf-8` |
| `/robots.txt` | 200 | 1 354 | `text/plain; charset=utf-8` |
| `/sitemap-index.xml` | 200 | 249 | `application/xml` |
| `/sitemap-0.xml` | 200 | 1 561 | `application/xml` |
| `/sitemap.xml` | 404 | 3 199 | HTML 404 (no se usa; el índice es `sitemap-index.xml`) |
| `/og-es.png` | 200 | 4 494 | `image/png` (**archivo negro**; ver hallazgos) |
| `/og-en.png` | 200 | 4 494 | `image/png` (idéntico a `og-es.png`, SHA-256 `643def046ff2e64d…`) |
| `/favicon.svg` | 200 | 1 335 | `image/svg+xml` (igual que `monogram.svg`, se ve bien) |
| `/favicon.ico` | 200 | 120 | declarado `image/vnd.microsoft.icon`, en realidad un PNG 32×32 negro |
| `/apple-touch-icon.png` | 200 | 724 | `image/png` (RGB negro, forma en el canal alfa) |
| `/monogram.svg` | 200 | 1 335 | `image/svg+xml` (el que usa la página; se ve el MD ámbar) |
| `/monogram.png` | 200 | 2 685 | `image/png` (RGB negro, forma en el alfa; lo cita el JSON-LD) |
| `/404.html` | 200 | 3 199 | el archivo de la página 404 |
| `/no-existe-qa-404` | **404** | 3 199 | misma plantilla 404, `noindex, follow` |
| `/es/no-existe-qa-404` | **404** | 3 199 | igual (GitHub Pages sirve el 404 raíz) |
| `/es/llms.txt` | 404 | — | no se pedía; el de inglés está en `/en/llms.txt` y el de español en `/llms.txt` |

**Página 404:** título «404 · Mauricio Diaz», un `h1` «404», texto bilingüe «No se encontró esta página / Page not found», enlaces a inicio y a ES/EN, meta `noindex, follow`. Comportamiento correcto para Pages.

**Fuentes y CSS (todos 200):**

| Recurso | Bytes | gzip (nivel 9, medido en local) |
|---|---:|---:|
| `/_astro/BaseLayout.DmMR-xHV.css` | 12 631 | 3 128 |
| `/_astro/fraunces-latin-ext.Ca2vKHc0.woff2` (precargada) | 33 584 | ya comprimida |
| `/_astro/recursive-latin-ext.v5EFsugz.woff2` | 50 984 | ya comprimida |
| `/_astro/fragment-mono-latin-ext.BbKYyvR9.woff2` | 14 112 | ya comprimida |
| Licencias OFL de Fraunces, Recursive y Fragment Mono | 4 504 / 4 380 / 4 529 | — |

El HTML de `/es/` y `/en/` declara `font-display: swap` (en el CSS), precarga solo Fraunces y un `link` a la hoja `BaseLayout.DmMR-xHV.css`.

---

## 3. `noindex`, canonical y hreflang

Las tres páginas HTML (`/`, `/es/`, `/en/`) y la 404 llevan `<meta name="robots" content="noindex, follow">`.

| Página | `html lang` | Canonical | `hreflang` |
|---|---|---|---|
| `/` | `es` | `https://cotitohn.github.io/mauricio-diaz-v2/` | `es` → `/es/`, `en` → `/en/`, `x-default` → `/` |
| `/es/` | `es` | `https://cotitohn.github.io/mauricio-diaz-v2/es/` | los mismos tres absolutos |
| `/en/` | `en` | `https://cotitohn.github.io/mauricio-diaz-v2/en/` | los mismos tres absolutos |

El hreflang es **recíproco**: cada lámina apunta a las otras dos y a `x-default` en la raíz. El sitemap `sitemap-0.xml` repite los mismos `xhtml:link`. Lighthouse marcó `hreflang` y `canonical` con puntuación 1.

`robots.txt` del proyecto advierte, con razón, que Google lee el de la raíz del host (`https://cotitohn.github.io/robots.txt`). El archivo de la v2 permite buscadores y asistentes que citan, y bloquea agentes de entrenamiento (`GPTBot`, `Google-Extended`, `CCBot`, etc.). El sitemap está declarado pero el propio archivo dice que no se envíe mientras haya `noindex`.

---

## 4. JSON-LD y validador de schema

Cada HTML incluye un bloque `application/ld+json` que **parsea** con `json.loads` sin error.

Tipos en `/es/` y `/en/` (`@graph`): `WebSite`, `Person`, `Country` (Honduras), `Organization` (CotitoHN), `ProfilePage`, `FAQPage` con **6** `Question` + `acceptedAnswer`. Las preguntas coinciden con las visibles en la página.

Tipos en `/`: `WebSite`, `Person`, `Country`, `Organization`, `WebPage` (selector de idioma; sin FAQ, coherente).

Datos comprobados en el grafo: `name` «Mauricio Diaz», `jobTitle` acorde al idioma, `sameAs` LinkedIn y GitHub, `knowsAbout` con el stack confirmado, `image` y `primaryImageOfPage` apuntan a `monogram.png` (el PNG negro; el fallo es del asset, no de la forma del schema).

**Validador remoto:** se envió la URL, el HTML y el JSON-LD a `https://validator.schema.org/validate` (POST `application/json` y `application/x-www-form-urlencoded`). En todos los casos la API respondió 200 con prefijo `)]}'` y cuerpo `{"fetchError":"NOT_FOUND","isRendered":false,"numObjects":0,"totalNumErrors":0,"totalNumWarnings":0}`. No se pudo validar en verde por esa API; la estructura se validó en local. Lighthouse no incluye un audit automático de datos estructurados en esta versión.

---

## 5. `curl` con UA de rastreadores

Medido el 2026-12-01 a las 15:20 (America/Tegucigalpa). En todos los casos el estado fue **200** y el texto visible (HTML sin `script`/`style`/etiquetas) incluye nombre, servicios, stack, WhatsApp y FAQ.

| Página | UA | Caracteres visibles | Caracteres HTML | ¿Texto completo? |
|---|---|---:|---:|---|
| `/es/` | GPTBot | 5 767 | 21 031 | Sí |
| `/es/` | OAI-SearchBot | 5 767 | 21 031 | Sí |
| `/es/` | PerplexityBot | 5 767 | 21 031 | Sí |
| `/en/` | GPTBot | 5 546 | 20 691 | Sí |
| `/en/` | OAI-SearchBot | 5 546 | 20 691 | Sí |
| `/en/` | PerplexityBot | 5 546 | 20 691 | Sí |

Coincidencias comprobadas:

- Nombre: «Mauricio Diaz»
- Servicios ES: consultoría, software a medida, agentes de IA
- Servicios EN: consulting, custom software, AI agent
- Stack: Flutter, Dart, React, TypeScript, PostgreSQL, Docker (los seis)
- WhatsApp: +504 y 3395-7261
- FAQ: «Preguntas» / «FAQ», «Questions»

Nota: el `robots.txt` del *proyecto* pone `Disallow: /` a `GPTBot` (entrenamiento). Eso no es un control de acceso; Pages sirvió el HTML igual. El robots que de verdad aplica a rastreadores de host es el de `cotitohn.github.io/robots.txt`.

---

## 6. Lighthouse móvil

- Herramienta: `npx lighthouse` **13.6.0**, Chrome headless **156.0.8078.47**, emulación móvil por defecto (form factor `mobile`, CPU y red de Lighthouse, UA moto g power 2022).
- `/es/`: 2026-12-01 15:22:24 America/Tegucigalpa
- `/en/`: 2026-12-01 15:22:36 America/Tegucigalpa
- Informes: `qa/lighthouse/es.report.json`, `qa/lighthouse/en.report.json` (y HTML)

| Métrica | `/es/` | `/en/` | Umbral |
|---|---|---|---|
| Rendimiento | **100** | **100** | ≥ 90 (meta 100) |
| Accesibilidad | **100** | **100** | ≥ 95 |
| Buenas prácticas | **100** | **100** | ≥ 95 |
| SEO | **69** | **69** | 100, con excepción documentada de `noindex` |
| LCP | **985 ms** (1,0 s) | **1 380 ms** (1,4 s) | ≤ 2,5 s |
| CLS | **0,009** | **0** | ≤ 0,1 |
| TBT | **51 ms** (display 50 ms) | **55 ms** (display 60 ms) | — |
| FCP | 835 ms (0,8 s) | 780 ms (0,8 s) | — |
| Speed Index | 892 ms (0,9 s) | 780 ms (0,8 s) | — |
| TTFB documento | 128 ms | 125 ms | — |
| Peso transferido | **109 455 B (107 KiB)** | **109 414 B (107 KiB)** | ≤ 1,2 MB |
| JS gzip / transfer | **0 B** (0 peticiones script) | **0 B** | ≤ 80 KB |
| Contraste (`color-contrast`) | 1 (0 elementos) | 1 (0 elementos) | AA |
| `is-crawlable` | 0 (página bloqueada por `noindex`) | 0 | esperado en fase 1 |

Desglose de transferencia en `/es/`: fuentes 99 389 B (3), documento 5 184 B, CSS 3 309 B, monograma SVG 772 B, favicon SVG 801 B. En `/en/` el reparto es equivalente. No hay terceros reales; Lighthouse etiqueta todo el host de GitHub como «third-party» porque no es el origen del test, no porque se cargue un script ajeno.

El 69 de SEO se explica **solo** por `Page is blocked from indexing` (`noindex`). `hreflang`, `canonical`, título, `lang`, meta description, `alt` y texto de enlaces puntúan 1. Cumple la excepción de la sección 14 para la fase 1.

Otros avisos informativos, no de categoría: `cache-insight` (GitHub Pages no deja cachear mucho), `render-blocking-insight` (la hoja CSS), `max-potential-fid` 100–110 ms (numérico, no baja el 100 de rendimiento).

---

## 7. Capturas

Herramienta: Chrome 156 headless por CDP, no Playwright. Vista 390×844 (DPR 2) y 1440×900 (DPR 1). Página completa (se elevó la altura del viewport al `scrollHeight`) más capturas adicionales del viewport real y a mitad de scroll, para no fiarse de una página «estirada» en las animaciones de scroll.

**Página completa (12 + modos):**

| Archivo | Desborde X | `scrollWidth` vs `clientWidth` | CTA visibles | Notas |
|---|---|---|---|---|
| `es-390-normal.png` | no (delta 0) | 390 = 390 | 2 | Hero y Contacto |
| `es-390-reduced-motion.png` | no | 390 | 2 | Notas con `opacity: 1` también fuera de vista |
| `es-390-nojs.png` | no | 390 | 2 | **0 píxeles de diferencia** vs normal |
| `es-1440-normal.png` | no | 1440 = 1440 | 2 | Notas al margen derecho |
| `es-1440-reduced-motion.png` | no | 1440 | 2 | 5,66 % de píxeles distintos vs normal |
| `es-1440-nojs.png` | no | 1440 | 2 | Idéntico a normal |
| `en-390-normal.png` / `reduced-motion` / `nojs` | no | 390 | 2 | Mismo patrón |
| `en-1440-normal.png` / `reduced-motion` / `nojs` | no | 1440 | 2 | Mismo patrón |

Alturas de documento: `/es/` 8 013 px (390) y 7 318 px (1440); `/en/` 7 833 px y 7 210 px.

CTA medido en `/es/` 390: «Escribir por WhatsApp +504 3395-7261» (211×76, y=412) y el de Contacto (y=7 316). En `/en/` 390: «Message on WhatsApp +504 3395-7261». Siempre `visible: true`.

`prefers-reduced-motion: reduce` (comprobado en runtime, no solo en la foto): las 10 notas de revisión quedan con `opacity: 1` aunque estén fuera del viewport; el haz baja a `opacity: 0.35` y no viaja. En modo normal, las notas fuera de vista tienen `opacity: 0` y se revelan al entrar (`animation-timeline: view()`, esto **sí** funciona). El contenido no depende de JS: normal y sin JS son la misma imagen.

Inspección visual (además de las métricas): en 390 el layout es de una columna (monograma debajo del copy, notas debajo de cada bloque), no un escritorio encogido. La navegación del header se parte en tres renglones; no desborda. En 1440 hay columna de lectura y margen de notas. El footer trae LinkedIn, GitHub, CotitoHN, selector ES/EN, la nota de «Versión 2 en revisión», la fecha 2026-12-01 y las licencias OFL.

Crops de apoyo en `qa/crops/` (hero, mitad, pie, servicios). Comparación con la v1 en `qa/v1-es-390-viewport.png` y `qa/v1-es-1440-viewport.png`.

---

## 8. Teclado y accesibilidad

Comprobado en el HTML/CSS en vivo y con Lighthouse (axe-core 4.14.0). No se hizo una pasada manual con teclado en un navegador con ventana, porque este entorno es headless.

| Comprobación | Resultado |
|---|---|
| Un solo `h1` | «Mauricio Diaz» en `/`, `/es/` y `/en/` |
| `html lang` | `es` / `en` según la lámina (el brief pide `es` o `en`) |
| `alt` en imágenes | El único `<img>` es el monograma: «Monograma MD de Mauricio Diaz» / «Mauricio Diaz MD monogram», con `width` y `height` |
| Foco visible | `:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px }` y `.skip-link:focus` |
| Enlace «Saltar al contenido» | Presente, apunta a `#contenido` |
| Contraste AA | Lighthouse `color-contrast` = 1; accesibilidad 100 |
| CTA de WhatsApp usable con teclado | Es un `<a href="https://wa.me/…">`, no un botón de script |
| Orden de encabezados | Lighthouse `heading-order` = 1 |
| Sonido | No hay |

---

## 9. Términos prohibidos y estado de la v1

Búsqueda en el HTML en vivo de `/`, `/es/` y `/en/` (mayúsculas y minúsculas):

| Patrón | ¿Aparece? |
|---|---|
| ERP, SAP, .NET / dotnet, microservices / microservicios | No |
| lorem, placeholder | No |
| Direcciones de correo | No |
| Ciudades (Tegucigalpa, Comayagüela, San Pedro Sula, etc.) | No |
| «Honduras» | Sí, en la meta description, JSON-LD (`nationality`) y copy factual confirmado; es país, no ciudad |

La bitácora cita los repos públicos `cotitohn/demos-locales` y `cotitohn/cotitohn.github.io` y aclara «No son casos de clientes» y, sobre las demos, «datos ficticios» como descripción del repo ajeno, no como relleno de esta landing.

**v1 intacta:**

| Comprobación | Resultado |
|---|---|
| `cotitohn/mauricio-diaz` `main` | `186e368c1d2f2cda2d246f79bc300d2aba445e87` (sin cambios posteriores al 2026-12-01 14:11:50 America/Tegucigalpa) |
| https://cotitohn.github.io/mauricio-diaz/ | 200, 6 775 B, título «Mauricio Diaz» |
| https://cotitohn.github.io/mauricio-diaz/es/ | 200, 17 937 B, título «Mauricio Diaz, ingeniero de producto» |
| https://cotitohn.github.io/mauricio-diaz/en/ | 200, 17 565 B, título «Mauricio Diaz, product engineer» |
| `Last-Modified` de las tres | 2026-12-01 14:12:28 America/Tegucigalpa (no se movió con los deploys de la v2) |

La v1 se ve aún como plano claro (papel `#f3f0e6`, retícula, nodos). La v2 es superficie oscura cálida, otras tipografías y margen de revisión. Un visitante no las confunde en el primer pantallazo.

---

## 10. Checklist anti-slop y prueba de intercambio

Juicio a partir de las capturas y del CSS en vivo, no del `docs/diseno.md` del repo.

| Regla | Juicio |
|---|---|
| No índigo-violeta, orbes, aurora, glass sobre texto | Pasa. Paleta OKLCH: `--paper: oklch(17% .012 55)`, `--ink: oklch(93% .018 85)`, un acento ámbar `--accent: oklch(78% .14 75)`, `--muted: oklch(62% .02 70)` |
| No Inter / Roboto / Arial / fuentes de sistema como principales; no las de la v1 | Pasa. Fraunces, Recursive y Fragment Mono, autohospedadas, OFL, `clamp()`, precarga solo de la display |
| No hero de píldora + dos botones + logos | Pasa. Nombre, oficio, una línea factual, un CTA y monograma |
| No triplete de cards con ícono | Pasa, con matiz. Los tres servicios comparten la plantilla Problema/Resultado, pero el del medio es más largo y lleva borde ámbar; no hay íconos genéricos. El stack no es un muro de logos: va por capa (Móvil, Web, Datos) |
| No glassmorphism decorativo ni defaults evidentes de shadcn | Pasa en conjunto. Hay un `--radius-md: .5rem` (el número típico de Tailwind), poco visible en el look general |
| No copy genérico («soluciones integrales», etc.) | Pasa. El texto nombra a Mauricio Diaz, los tres servicios, el stack y el NDA |
| Fotos de stock / lorem | Pasa. No hay retrato; el monograma SVG carga el hero |
| Una interacción firma, contenido visible sin ella | **Pasa (PR 6)** — scroll-driven con propiedades largas + `animation-timeline: scroll(root)`; verificación Playwright. Sin JS el contenido sigue íntegro; `prefers-reduced-motion` sin cambios (notas visibles, haz tenue) |
| Modo oscuro permanente | La guía genérica lo desaconseja; el **brief de esta v2 lo pide** («superficie oscura cálida»; la v1 ya cubre la lectura clara). No se cuenta como fallo |
| Glow | Hay un `box-shadow` ámbar suave en el haz (`.review-pass__beam`). Es menor, y hoy el haz casi no se usa porque la animación no corre |
| Etiquetas en mayúsculas | Las capas del stack («MÓVIL», «WEB», «DATOS») van en versalitas/mayúsculas, pero nombran una capa real, no un «01/02/03» decorativo. Observación menor |
| No bento-terminal, no CLI falso | Pasa. No hay consola ni grid de skills |
| Distinta de la v1 | Pasa. Papel claro + plano + Newsreader/Bricolage vs. oscuro cálido + Fraunces + margen de revisión |
| Prueba de intercambio | **Pasa justito** (sin cambio de juicio). La metáfora de pase de revisión —gutter, comentarios al margen y firma en scroll— ancla el concepto más que un hero plantilla. Con la firma ya operativa en PR 6, el primer pantallazo en escritorio comunica «revisión», no un dark SaaS genérico |

Easings y duraciones definidas: `--ease-standard: cubic-bezier(.25, .1, .25, 1)`, `--ease-emphasis: cubic-bezier(.22, 1, .36, 1)`, `--duration-fast: .2s`, `--duration-normal: .35s`, `--duration-slow: .6s`.

---

## 11. Hallazgos bloqueantes

### B1. La interacción firma no se anima con el scroll (corregido en PR 6)

**Estado original (producción `040e592`):**

El brief pide un resaltado ámbar que recorre la columna al hacer scroll. El CSS en vivo, dentro de `@supports (animation-timeline: scroll())` y `prefers-reduced-motion: no-preference`, declara:

```css
.review-pass__trail {
  opacity: .5;
  animation: linear both review-trail-grow scroll(root);
  transform: scaleY(0);
}
.review-pass__beam {
  opacity: .85;
  animation: linear both review-beam-travel scroll(root);
}
```

`animation-timeline` **no forma parte** del shorthand `animation`. Chrome 156 tira toda la declaración: en el CSSOM de esas reglas solo quedan `opacity` y `transform: scaleY(0)`. Estilo computado del rastro y del haz: `animation-name: none`, `animation-timeline: auto`. `element.getAnimations()` devuelve `[]`.

Efecto para el visitante por defecto (sin reduced-motion):

- El rastro queda en `scaleY(0)`: altura visual 0, invisible en toda la página.
- El haz (2,75 rem) se queda en `translate(0, 0)`, al inicio del documento. Se ve como la rayita ámbar junto al `h1` en la primera pantalla y **desaparece al bajar**.
- Tras un `scrollTo` al 50 % del documento, el haz sigue en la parte superior del artículo (`y` negativo en el viewport). No viaja.

Las **notas** sí están bien escritas (`animation-name` + `animation-timeline: view()` + `animation-range`) y se revelan al entrar en vista. El respaldo de `prefers-reduced-motion: reduce` también funciona (notas visibles, haz estático más tenue, rastro en `scaleY(1)` del estilo base).

Arreglo esperado (fuera de este QA, en un PR chico): separar `animation-name`, `animation-timing-function`, `animation-fill-mode` y `animation-timeline: scroll(root)`, igual que ya se hizo con las notas. Mientras tanto, la firma que distingue el concepto «Pase de revisión» no se ve.

Comprobado en Chrome 156 headless, con `CSS.supports('animation-timeline: scroll()') === true`, así que no es un problema de soporte del motor.

**Corrección y re-verificación (rama `v2/qa`, build local):**

- `src/styles/global.css`: propiedades largas (`animation-name`, `animation-timing-function`, `animation-fill-mode`, `animation-duration: auto`) y `animation-timeline: scroll(root)` fuera del shorthand, dentro de `@supports (animation-timeline: scroll())` y `prefers-reduced-motion: no-preference`.
- `@keyframes review-beam-travel`: el haz avanza con `top: 0` → `top: calc(100% - 2.75rem)` (el `translateY(100%)` anterior medía solo la altura del haz).
- `scripts/verify-signature-scroll.mjs` (Playwright Chromium sobre `dist/es/`): al 55 % de scroll, rastro `scaleY` ≈ **0,55**; haz `top` **0px → 3427px**; `animation-name` distinto de `none`; `progress` ≈ **0,55**. JSON: `{"ok":true,"trailScaleY":0.549967,"beamTopBefore":"0px","beamTopAfter":"3427.36px","beamProgress":0.549967018469657}`.

### B2. Open Graph, `monogram.png` y favicons raster están en negro (corregido en PR 6)

**Estado original (producción `040e592`):**

Descarga en crudo, sin reprocesar:

| Archivo | Tamaño | Píxeles | Color |
|---|---:|---|---|
| `og-es.png` y `og-en.png` | 4 494 B, SHA-256 idéntico `643def046ff2e64d…` | 1200×630, RGBA opaco | **Todos los píxeles RGB (0,0,0)** |
| `monogram.png` (JSON-LD `image`) | 2 685 B | 512×512 | RGB 0; la forma del MD está solo en el alfa (261 832 px con alfa > 0) |
| `apple-touch-icon.png` | 724 B | 180×180 | Igual: RGB 0, forma en el alfa |
| `favicon.ico` | 120 B | 32×32 | El magic number es PNG, no ICO; RGB 0 |

En una tarjeta de WhatsApp, LinkedIn o Twitter, la imagen OG es un rectángulo negro. Sobre un fondo oscuro, `monogram.png` es invisible. El monograma **SVG** de la página (`/monogram.svg`, también usado como `favicon.svg`) sí se ve en ámbar, como en las capturas.

Esto incumple el encargo del PR 5 de generar OG por idioma a partir del monograma. Aunque la fase 1 lleve `noindex`, el asset está roto y el schema apunta a un PNG inútil.

**Corrección y re-verificación (rama `v2/qa`, `npx tsx scripts/seo-prebuild.ts` tras `npm run build`):**

- `src/lib/raster-palette.ts` + paleta hex en `scripts/seo-prebuild.ts` y `buildMonogramSvg(..., MONOGRAM_RASTER)` para Resvg (OKLCH solo en SVG del sitio).
- OG por idioma: monograma ámbar + **Mauricio Diaz** + subtítulo **Ingeniero de producto** / **Product engineer** (archivos distintos).

| Archivo | max RGB (muestra) | SHA-256 (parcial) |
|---|---|---|
| `og-es.png` | 237 | `f087856ef0105058…` |
| `og-en.png` | 237 | `a32311b0b63bd306…` (≠ es) |
| `monogram.png` | 235 | `22280d5e8859aae0…` |
| `apple-touch-icon.png` / `favicon.ico` | >200 | regenerados en el mismo prebuild |

---

## 12. Observaciones no bloqueantes

- En Contacto, la segunda línea del botón dice solo «WhatsApp»; en el hero sí aparece el número +504 3395-7261. El enlace `wa.me` es el correcto en ambos.
- La navegación del header en 390 px ocupa tres renglones (nueve anclas). No desborda, pero queda densa.
- `og-es.png` y `og-en.png` no solo están rotos: son el mismo archivo. Cuando se regeneren, convendrá que el texto de la tarjeta esté en el idioma de la lámina.
- El `Person.url` del JSON-LD apunta a la raíz del sitio v2, no a `/es/` o `/en/`.
- El brief pedía SEO = 100; el 69 es únicamente el `noindex` de la fase 1, ya previsto.

---

## 13. Las 4 capturas más útiles

1. `/cursor/stores/store-066a36e4-04de-4dfe-ba82-66bea1178dd3/factory/landing-mau-v2/qa/es-390-normal-viewport.png` — hero y CTA en móvil 390×844.
2. `/cursor/stores/store-066a36e4-04de-4dfe-ba82-66bea1178dd3/factory/landing-mau-v2/qa/es-1440-normal-viewport.png` — escritorio con monograma y notas al margen.
3. `/cursor/stores/store-066a36e4-04de-4dfe-ba82-66bea1178dd3/factory/landing-mau-v2/qa/crops/es-1440-services.png` — los tres servicios y el inicio del stack.
4. `/cursor/stores/store-066a36e4-04de-4dfe-ba82-66bea1178dd3/factory/landing-mau-v2/qa/crops/es-1440-normal-bot.png` — contacto, WhatsApp y pie con la nota de revisión de la v1.

Copia de trabajo de todas las capturas: `/workspace/factory-prompts/v2-qa/`. Informe Lighthouse: `/cursor/stores/store-066a36e4-04de-4dfe-ba82-66bea1178dd3/factory/landing-mau-v2/qa/lighthouse/`.
