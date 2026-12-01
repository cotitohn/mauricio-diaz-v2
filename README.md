# mauricio-diaz-v2

Landing personal de **Mauricio Diaz**, versión 2.0 (repositorio nuevo; la v1 no se modifica).

## URL de revisión

**https://cotitohn.github.io/mauricio-diaz-v2/**

Rutas previstas: español en `/es/`, inglés en `/en/`, raíz `/` como selector de idioma. Base de despliegue: `/mauricio-diaz-v2/`.

## Fase actual: revisión humana (`noindex, follow`)

Mientras Mauricio Diaz no elija una sola web canónica, la v2 se publica para revisión con **`noindex, follow`** en cada HTML. Eso evita competir en buscadores con la v1. Detalle en `docs/pendientes.md` (estrategia canónica, fase 1 y fase 2).

La **página pública canónica hoy** sigue siendo la v1:

**https://cotitohn.github.io/mauricio-diaz/**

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

`npm run build` ejecuta `scripts/seo-prebuild.ts` (monograma, OG 1200×630, favicon), Astro (HTML, sitemap, `llms.txt`) y `scripts/postbuild.ts` (gemelos `index.md`). Los artefactos generados en `public/` y `src/generated/` no se versionan.

### SEO, GEO y fase `noindex`

- Cada HTML lleva `noindex, follow` hasta que Mau elija canónica (brief §11).
- `robots.txt` del proyecto documenta la limitación de GitHub Pages (el host usa el robots de la raíz).
- El sitemap se genera con `@astrojs/sitemap` e i18n, pero **no se envía** a Google/Bing en fase 1.
- **IndexNow:** workflow `.github/workflows/indexnow.yml` con `if: false` (en seco). Activar solo tras quitar `noindex` y con OK de Mau.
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