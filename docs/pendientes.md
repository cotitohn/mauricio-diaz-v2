# Pendientes — Landing Mauricio Diaz v2

Ítems que **no se resuelven inventando**. Fuente: sección 3 del brief (2026-12-01) y estrategia canónica (sección 11).

Leyenda de impacto:

- **Bloquea copy:** no publicar texto final de esa pieza hasta OK de Mau.
- **No bloquea la revisión visual:** la v2 puede desplegarse en `noindex` sin resolverlo.

---

## Pendientes de contenido y visto bueno

### 1. Posicionamiento, bio corta y sección «Qué resuelvo»

- **Estado:** bloquea copy (visto bueno final).
- **Detalle:** En la v1 las redactó FACTORY; Mau aún no las confirmó. En v2 se parte solo de hechos de `docs/insumos.md`; no escribir marketing nuevo más agresivo sin draft explícito para aprobación.
- **v2 / PR contenido:** Hero, «Qué resuelve» (tres servicios confirmados) y párrafos de «Cómo trabajo» viven en `src/content/landing/{es,en}.yaml`. Notas de margen indican redacción provisional.
- **Acción:** Mau aprueba o corrige el draft cuando exista en un PR posterior.

### 2. Preguntas frecuentes

- **Estado:** bloquea copy (visto bueno final).
- **Detalle:** Se pueden reutilizar, adaptadas al diseño, las 6 de la v1 si solo restatan hechos confirmados. Siguen **provisionales** hasta OK de Mau.
- **v2 / PR contenido:** Las 6 preguntas de la v1 están en `src/content/landing/es.yaml` y `en.yaml` (colección `landing`), adaptadas al layout «pase de revisión». Margen de sección marcado como provisional.
- **v2 / PR SEO-GEO:** JSON-LD `FAQPage` en `src/components/JsonLd.astro` con las 6 preguntas visibles; marcado como provisional hasta OK de Mau.
- **Acción:** Confirmar lista y redacción antes de tratar FAQ como definitiva en schema y `llms.txt`.

### 3. Revisor del texto en inglés

- **Estado:** bloquea copy (inglés publicable como «final»).
- **Detalle:** FACTORY entrega traducción fiel marcada como pendiente de revisor humano. No publicar un inglés «más vendedor» que el español.
- **v2 / PR contenido:** Traducción en `src/content/landing/en.yaml` (espejo de `es.yaml`). Pendiente revisor humano antes de considerarla final.
- **Acción:** Mau designa revisor o revisa él mismo.

### 4. Retrato profesional

- **Estado:** no bloquea la revisión visual.
- **Detalle:** Mientras no llegue, usar monograma MD generado en build (estilo v2).
- **Acción:** Mau entrega foto o confirma que solo habrá monograma.

### 5. Ampliación de stack tecnológico en la página pública

- **Estado:** bloquea copy si se quisiera publicar.
- **Detalle:** Hoy **no** deben aparecer en stack, `knowsAbout`, `llms.txt` ni FAQ tecnologías no confirmadas por Mau. Si más adelante Mau confirma ítems adicionales, actualizar `docs/insumos.md` y contenido en un encargo explícito.
- **Acción:** Mau confirma qué puede listarse públicamente (si algo fuera de la tabla actual de insumos).

### 6. Rastreadores de entrenamiento (GPTBot, ClaudeBot, Google-Extended, etc.)

- **Estado:** no bloquea la revisión visual.
- **Detalle:** La v1 ya bloquea entrenamiento. En fase de revisión, v2 puede mantener el bloqueo para no contradecir la v1; Mau puede cambiar la política cuando elija sitio canónico.
- **Acción:** Decisión formal de Mau al pasar a fase canónica (ver migración SEO abajo).

### 7. Analítica

- **Estado:** no bloquea la revisión visual.
- **Detalle:** Cloudflare Web Analytics, GoatCounter u otra sin cookies — sin elección de Mau, no se instala.
- **Acción:** Mau elige herramienta o declina analítica.

### 8. Otros canales y datos no confirmados

- **Estado:** no bloquea la revisión visual (no deben aparecer en UI).
- **Detalle:** Dominio propio, correo, agenda, newsletter, one-pager, chat de IA, testimonios, métricas, horario, SLA, ciudad, Vera Universe, Roblox, X u otras redes — no confirmados: no botones vacíos ni promesas en copy.
- **Acción:** Mau confirma solo lo que quiera publicar en encargos futuros.

### 9. Redacción reutilizada de la v1 (Honduras, mensajes WhatsApp, ausencia de correo/horario)

- **Estado:** no bloquea la revisión visual; bloquea copy si se quiere considerar «aprobado por Mau».
- **Detalle:** Hechos ya publicados en v1 reutilizables como base factual; pendiente visto bueno formal de Mau sobre la redacción exacta.
- **Acción:** OK de Mau en revisión de copy.

### 10. Nombres de instituciones de formación

- **Estado:** no bloquea la revisión visual.
- **Detalle:** BTP en Informática y certificado de un año confirmados; nombres de escuelas **no** publicados.
- **Acción:** Mau autoriza publicar nombres o se mantiene texto genérico.

---

## Migración SEO cuando Mau elija (fase 2 — fuera del encargo actual)

**Contexto:** v1 y v2 describen a la misma persona en el mismo host. Si ambas están en `index,follow` con canónico propio, compiten como duplicado. **Este encargo no toca** el repo `cotitohn/mauricio-diaz`.

### Fase 1 (encargo actual — revisión)

- Todas las páginas HTML de la v2: `<meta name="robots" content="noindex, follow">`.
- `rel="canonical"` de la v2 apunta a su propia URL (sitio listo para cuando Mau elija).
- No enviar sitemap de la v2 a Google, Bing ni IndexNow (workflow en seco, documentado en README).
- No editar `https://cotitohn.github.io/robots.txt` del portafolio.
- Pie con línea discreta: la página pública canónica hoy es `https://cotitohn.github.io/mauricio-diaz/`.

### Fase 2 — solo con OK explícito de Mau

**Si elige la v2 como canónica:**

1. Quitar `noindex` de la v2 y la nota del pie que apunta a v1 como canónica.
2. Activar sitemap e IndexNow de la v2.
3. Planificar cambio **posterior** en el repo de la v1 (canónico hacia v2, `noindex`, o redirección). **Ese cambio en v1 no se hace en este encargo.** Coordinar en un encargo nuevo.

**Si se queda con la v1:**

- La v2 permanece en `noindex` o se despublica, según indique Mau.

**Si más adelante hay dominio propio:**

- Redefinir canónica en encargo nuevo.

**Prohibido en cualquier fase de este encargo:** publicar la v2 en `index,follow`, poner canónico de v2 hacia v1 pidiendo indexación de v2, o «arreglar» la v1 para que apunte a v2 sin encargo explícito.