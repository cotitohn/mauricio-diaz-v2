# mauricio-diaz-v2

Landing personal de **Mauricio Diaz**, versión 2.0 (repositorio nuevo; la v1 no se modifica).

## Versión archivada (10 dic 2026)

Mau eligió **[mauricio-diaz-v3](https://cotitohn.github.io/mauricio-diaz-v3/)** como sitio canónico. Esta v2 sigue publicada en **https://cotitohn.github.io/mauricio-diaz-v2/** para referencia, con **`noindex, follow`** en cada HTML y **`rel=canonical`** hacia la página equivalente en la v3 (`/es/`, `/en/`; la raíz apunta a `/es/` en la v3). No se genera sitemap ni `hreflang` interno de la v2.

## URL y rutas

Rutas: español en `/es/`, inglés en `/en/`, raíz `/` como selector de idioma. Base de despliegue: `/mauricio-diaz-v2/`.

## Regla dura: no tocar la v1

No se hacen commits, PRs ni cambios en el repositorio `cotitohn/mauricio-diaz`, ni en su URL, `robots.txt`, sitemap, canónicos, contenido, estilos o CI.

## Documentación de diseño y datos

| Archivo | Contenido |
| --- | --- |
| [`docs/diseno.md`](docs/diseno.md) | Concepto «Pase de revisión», distinción frente a v1, interacción firma, paleta, tipografía, anti-slop |
| [`docs/pendientes.md`](docs/pendientes.md) | Preguntas abiertas y migración SEO cuando Mau elija canónica |
| [`docs/insumos.md`](docs/insumos.md) | Datos confirmados y fuente |
| [`docs/perfiles.md`](docs/perfiles.md) | LinkedIn, GitHub (`sameAs`) y textos provisionales para perfiles |

No inventar datos en código ni copy; lo no confirmado va en `docs/pendientes.md`.

## Desarrollo local

```sh
npm ci
npm run dev    # http://localhost:4321/mauricio-diaz-v2/
npm run build  # salida en dist/
```

`npm run build` ejecuta `scripts/seo-prebuild.ts` (monograma, OG 1200×630, favicon), Astro (HTML, `llms.txt`) y `scripts/postbuild.ts` (gemelos `index.md`). Los artefactos generados en `public/` y `src/generated/` no se versionan.

### SEO y GEO (archivada)

- Cada HTML lleva `noindex, follow` y `rel=canonical` hacia la v3 (`src/lib/site.ts`, `src/lib/seo.ts`).
- `robots.txt` del proyecto documenta la limitación de GitHub Pages (el host usa el robots de la raíz); sin declaración de sitemap.
- **IndexNow:** workflow `.github/workflows/indexnow.yml` con `if: false` (en seco).
- Slots vacíos en `BaseLayout.astro` para códigos de Search Console y Bing.

Licencias de fuentes OFL en `public/fonts/licenses/`. Tipografías en `src/assets/fonts/` (ver `docs/diseno.md`).

## Plan de trabajo: 6 pull requests

Encargo en PRs pequeños, uno por cambio (brief 2026-12-01):

1. **Solo documentación** (`v2/docs`): `docs/*.md` y este README.
2. **Andamiaje Astro** (`v2/andamiaje`): `base`, i18n, tokens, layout vacío, deploy a GitHub Pages, home mínima con `noindex`.
3. Contenido factual de secciones, monograma de build, CTA WhatsApp, pie con nota de revisión.
4. Interacción firma en CSS (y respaldo sin movimiento).
5. SEO y GEO: metas, hreflang, JSON-LD, OG, `llms.txt`, gemelos `.md`, 404, favicon; IndexNow en seco.
6. QA: Playwright, Lighthouse, `curl` con UA de rastreadores, validadores, checklist anti-slop y prueba de intercambio en `docs/diseno.md`.

## Repo y stack

Astro 7, salida estática, TypeScript, cero JS por defecto. Contenido alineado con `docs/insumos.md`. CTA principal único (PR 3): WhatsApp +504 3395-7261 (`https://wa.me/50433957261`).