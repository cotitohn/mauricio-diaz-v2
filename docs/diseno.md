# Diseño — Landing Mauricio Diaz v2

Documento de dirección de arte antes de maquetar. Fuente: brief de producción v2 (Goji, 2026-12-01) y Guía anti-slop 2026.

## Cliente, rubro, público y objetivo

| Campo | Valor |
| --- | --- |
| Cliente | Mauricio Diaz |
| Rubro | Ingeniería de producto / consultoría y desarrollo a medida |
| Ubicación visible | Honduras (sin ciudad hasta confirmación de Mau) |
| Público | Clientes en cualquier país que buscan proyectos o consultoría |
| Objetivo de la web | Que encuentren a Mauricio Diaz, entiendan qué ofrece y escriban por WhatsApp (`https://wa.me/50433957261`) |

## Tres adjetivos de marca

**Preciso, responsable, sobrio.**

Encajan con el oficio (revisar y entregar producto) y con el mensaje hacia clientes: un ingeniero de producto que responde por el resultado, con servicios con agentes de IA y revisión humana.

## Concepto: «Pase de revisión»

La página es el **pase de revisión** de una entrega. Mauricio Diaz diseña, construye y responde por el resultado. Lo que lo distingue no es un tablero de agentes ni una consola: es que un humano revisa. El visitante baja por un documento que se va revisando, con un resaltado que recorre el texto y comentarios al margen, como en una revisión de código o en una prueba de imprenta.

### Por qué este concepto (y no dark + bento + terminal)

- Nace del oficio, no de una moda de portfolios.
- Pasa la prueba de intercambio (ver sección final de este documento).
- Es claramente distinto de la v1 («Plano vivo»: papel claro, nodos, pulso en un trazado).
- Evita CLI falso, grid de habilidades y feed de agentes inventado.

### Capa de mensaje en la home (única capa hacia clientes)

Ingeniero de producto responsable; consultoría, software a medida y servicios con agentes de IA; trabajo de encargo no publicado por confidencialidad; canal WhatsApp; proyectos en cualquier país.

## Cómo se distingue de la v1

Referencia viva (comprobada 2026-12-01): [https://cotitohn.github.io/mauricio-diaz/](https://cotitohn.github.io/mauricio-diaz/).

| v1 («Plano vivo») | v2 («Pase de revisión») |
| --- | --- |
| Plano de sistema con nodos y cajas que se trazan | Documento editorial con margen de comentarios |
| Papel claro `#f3f0e6`, `color-scheme: light` | Superficie oscura cálida |
| Bricolage Grotesque, Newsreader, IBM Plex Mono | Familias distintas (ver tipografía) |
| CTA con estética de sello sobre plano | CTA único a WhatsApp, sin segundo botón |
| Hero: nombre sobre papel, cotas, monograma crema | Hero: lectura oscura, monograma MD v2, resaltado ámbar |
| Pulso que viaja por el trazado (interacción v1) | Resaltado de revisión al hacer scroll (interacción v2) |

Un visitante que abra las dos URLs debe notar en el primer pantallazo que no es un cambio de color de la misma página.

### Lo heredado de la v1 (factual, ya probado)

Honestidad sobre NDA; un solo CTA a WhatsApp; i18n `/es/` y `/en/` sin truco; datos rápidos; FAQ con el nombre «Mauricio Diaz»; bitácora solo con repos públicos; monograma generado en build; cero JS por defecto como meta; SEO y GEO estáticos cuando corresponda la fase canónica.

## Interacción firma (una sola)

**El resaltado de revisión.**

- Con el scroll, una franja o un gutter de «líneas revisadas» avanza por la columna de lectura.
- Al llegar a cada bloque, aparece un comentario breve en el margen (escritorio) o debajo del bloque (móvil), con un dato real del build o una etiqueta corta y honesta (por ejemplo fecha de actualización, o «Sin casos públicos por NDA»).
- No es personaje, no es terminal, no es pulso sobre plano (eso es v1).
- Con `prefers-reduced-motion: reduce`: todos los comentarios visibles desde el inicio; el resaltado no viaja.
- Sin JavaScript: todo el texto, enlaces y comentarios en el HTML; la animación es capa, nunca la puerta al contenido.

**Identidad viva:** monograma MD generado en cada build con regla fija y semilla de dato público real (por ejemplo el id público de `github.com/cotitohn`, como en la v1). Sin ese dato, semilla fija. Nunca se calcula en el cliente. Estilo v2: superficie oscura, trazo del acento ámbar (no recorte del monograma claro de la v1).

## Referencias y anti-referencias

### Tres referencias (dirección, no copia)

1. [rauno.me](https://rauno.me/) — Contención tipográfica y ritmo editorial; pocas piezas, mucho aire.
2. [emilkowal.ski](https://emilkowal.ski/) — Claridad de estructura en un portfolio de ingeniero; jerarquía legible sin dashboard.
3. Metáfora de documento anotado / revisión (imprenta o diff), no URL única: lectura en columna + anotaciones al margen.

### Dos anti-referencias obligatorias

1. **v1 de Mau** ([cotitohn.github.io/mauricio-diaz](https://cotitohn.github.io/mauricio-diaz/)) — No repetir plano claro, nodos ni pulso.
2. **Cliché dark + bento + Inter/Geist + verde terminal** o plantillas tipo Brittany Chiang en azul marino — No es la identidad de este cliente.

## Tipografía

**Reglas:** fuentes con licencia que permita subir archivos a un repo público (OFL u otra verificada). Autohospedadas en woff2; subset con ñ, tildes, ¿ y ¡; `font-display: swap`; precarga solo la del hero; escala fluida con `clamp()`.

**Prohibidas como principales:** Inter, Roboto, Arial, fuentes del sistema, y las tres de la v1 (Bricolage Grotesque, Newsreader, IBM Plex Mono). Fontshare: no redistribuir ficheros en repo público.

**Candidatas OFL / redistribuibles en repo (elegir en el PR de andamiaje y justificar aquí):**

| Rol | Candidatas | Notas |
| --- | --- | --- |
| Display / titulares | Fraunces (OFL), Anybody (OFL, variable) | Carácter editorial, distinto de la v1 |
| Texto | Recursive (OFL, variable sans) | Sobria, legible en párrafos largos |
| Mono (solo anotaciones) | Fragment Mono (OFL), JetBrains Mono (OFL) | Fechas de build, etiquetas de margen |

**Elección confirmada en PR 2 (andamiaje):**

| Rol | Familia | Licencia | Archivo en repo |
| --- | --- | --- | --- |
| Display / hero | **Fraunces** (variable) | SIL Open Font License 1.1 | `src/assets/fonts/fraunces-latin-ext.woff2` · `public/fonts/licenses/Fraunces-OFL.txt` |
| Texto | **Recursive** (variable sans) | SIL Open Font License 1.1 | `src/assets/fonts/recursive-latin-ext.woff2` · `public/fonts/licenses/Recursive-OFL.txt` |
| Mono (anotaciones, pie) | **Fragment Mono** | SIL Open Font License 1.1 | `src/assets/fonts/fragment-mono-latin-ext.woff2` · `public/fonts/licenses/FragmentMono-OFL.txt` |

Subconjunto **latin-ext** (ñ, vocales con tilde, ¿, ¡). Autohospedadas en woff2; sin CDN. Precarga solo Fraunces en las homes `/es/` y `/en/`.

## Paleta (OKLCH)

Sin logo ni fotos de cliente: paleta derivada del concepto (superficie de revisión oscura, tinta cálida, resaltado de marcador).

| Token propuesto | Rol | Dirección OKLCH |
| --- | --- | --- |
| `--paper` | Fondo | Near-black cálido (no `#000`, no azul frío de plantilla) |
| `--ink` | Texto | Off-white cálido, contraste AA |
| `--accent` | Resaltado de revisión | Ámbar u ocre (no verde terminal) |
| `--muted` | Metadatos, bordes suaves | Gris cálido bajo luminancia |

Prohibido: degradado índigo-violeta, glow, orbes, glass sobre texto, aurora. El modo claro no es obligatorio en v2 (la v1 ya cubre lectura clara).

## Layout, tokens y movimiento

- **Layout:** columna de lectura + margen ancho para comentarios (escritorio); en móvil, columna propia con comentarios bajo cada bloque. Ritmo desigual; prohibido triplete de cards idénticas y bento como sistema.
- **Tokens:** radio, borde, espaciado y sombra propios; cero look por defecto de shadcn/Tailwind.
- **Fotografía:** no hay retrato ni stock; monograma y tipografía cargan el hero.
- **Nivel de diseño elegido:** **A (editorial)** — CSS nativo, scroll-driven dentro de `@supports`, View Transitions si aportan. GSAP solo si CSS no alcanza la interacción firma (PR aparte, con aviso si implica arquitectura). Sin WebGL, sin Lenis en táctil, sin cursor personalizado en táctil, sin sonido.
- **Movimiento:** 2 curvas de easing y 3 duraciones en todo el sitio; solo `transform` y `opacity`; escritorio ≤ 0,6 s, móvil ≤ 0,3 s.

## Copy (dirección)

Concreto; el nombre «Mauricio Diaz» en frases citables solas. Prohibido copy genérico («soluciones integrales», «nuestro equipo», etc.). Redacciones provisionales de marketing van en `docs/pendientes.md` hasta OK de Mau.

## Checklist anti-slop (10 señales)

Marcado en **PR 6 (QA)** según `docs/qa.md` (QA inicial en producción `040e592` + re-verificación de bloqueantes en build local).

| # | Señal | Cumplimiento esperado en v2 | Resultado QA (PR 6) |
| --- | --- | --- | --- |
| 1 | Degradado índigo-violeta, glow, orbes | No | **Pasa** — paleta OKLCH cálida, sin aurora ni orbes (`docs/qa.md` §10) |
| 2 | Inter/Roboto/Arial/sistema como principal | No | **Pasa** — Fraunces, Recursive, Fragment Mono |
| 3 | Hero centrado con píldora «Nuevo» y dos CTAs | No; un CTA WhatsApp | **Pasa** |
| 4 | Triplete de cards idénticas | No; bloques desiguales | **Pasa** (servicios desiguales, sin íconos) |
| 5 | Glass decorativo, oscuro por cliché | No | **Pasa** |
| 6 | Emojis o iconos de línea como UI | No | **Pasa** |
| 7 | Defaults shadcn/Tailwind visibles | No; tokens propios | **Pasa** (matiz menor en `--radius-md`) |
| 8 | ETIQUETAS 01/02/03, fade-up en todo | No | **Pasa** |
| 9 | Copy genérico | No; hechos de `docs/insumos.md` | **Pasa** |
| 10 | Prueba de intercambio fallida | No (ver abajo) | **Pasa justito** — concepto anclado al pase de revisión |

**Interacción firma (criterio transversal del checklist):** **Pasa** tras corrección CSS y verificación Playwright (`docs/qa.md` §11 B1).

## Prueba de intercambio

**Criterio:** si se sustituye «Mauricio Diaz» por otro profesional genérico, ¿el concepto sigue teniendo sentido?

- **Pase de revisión:** encaja con ingeniero de producto que entrega y revisa; **no** encaja con un diseñador gráfico aleatorio ni con un portfolio «dark SaaS» genérico → **aprobada en concepto**.
- **Validación visual (PR 6):** según `docs/qa.md` §10 y capturas del QA inicial — el hero solo no basta; **gutter de revisión, notas al margen y resaltado al scroll** distinguen la pieza. Juicio: **pasa justito** (no es inconfundible cambiando solo el monograma, pero la metáfora de revisión sí se lee en el primer pantallazo en escritorio). Revisión humana Mau/Goji sigue recomendada antes de fase canónica.

## Contenido real que falta

Ver `docs/pendientes.md` (retrato, copy provisional, revisor de inglés, etc.).