# Insumos confirmados — Landing Mauricio Diaz v2

Cada dato publicable debe coincidir con esta tabla. **No ampliar** ni «corregir» tildes del nombre. Fuente primaria: respuestas de Mauricio Diaz y brief de Goji (2026-12-01). Hechos ya en v1 aparecen con salvedad de redacción (visto bueno formal pendiente — ver `docs/pendientes.md`).

| Campo | Valor exacto a usar | Fuente |
| --- | --- | --- |
| Nombre público | Mauricio Diaz | Mau / brief §2 |
| Título | Ingeniero de producto | Mau / brief §2 |
| Formación | BTP en Informática, más un certificado de una academia de programadores de un año, con conocimientos sólidos de backend, bases de datos y frontend. Los nombres de las instituciones no están publicados. | Mau / brief §2 |
| Stack publicable | Flutter y Dart (móvil); React y el ecosistema TypeScript (web, «últimamente»); PostgreSQL; Docker | Mau / brief §2 |
| Servicios | Consultoría, desarrollo de software a medida y servicios con agentes de IA | Mau / brief §2 |
| Mercado | Todos los países, incluidos los de habla inglesa y Europa | Mau / brief §2 |
| Qué busca | Proyectos y consultoría | Mau / brief §2 |
| Contacto principal | WhatsApp +504 3395-7261 — enlace `https://wa.me/50433957261` | Mau / brief §2 |
| LinkedIn | `https://www.linkedin.com/in/mauriciodiazhn/` | Mau / brief §2 |
| GitHub | `https://github.com/cotitohn` (cuenta personal) | Mau / brief §2 |
| Casos / portafolio de clientes | No hay casos publicables. Trabajo en repos privados con política de privacidad firmada (NDA). La página lo dice con honestidad. No anonimizar casos inventados. | Mau / brief §2 |
| Estudio | Fundador de CotitoHN. Nombre ya usado en v1/portafolio: «CotitoHN Autonomous Digital Studio». URL estudio: `https://cotitohn.github.io/`. No inventar razón social, logo, dirección ni correo del estudio. | Mau / brief §2 + v1 publicada |
| Retrato | Todavía no hay. Monograma MD en build (estilo v2). | Mau / brief §2 |
| Idiomas del sitio | Español e inglés | Mau / brief §2 |
| Alojamiento | GitHub Pages, sin dominio propio por ahora | Mau / brief §2 |
| URL v2 (objetivo) | `https://cotitohn.github.io/mauricio-diaz-v2/` — español `/es/`, inglés `/en/`, raíz selector de idioma | Brief §0 |
| Base de despliegue Astro (futuro) | `/mauricio-diaz-v2/` | Brief §0, §8 |
| Nacionalidad visible | Honduras. No publicar ciudad sin confirmación de Mau. | Mau / brief §2 |
| Correo, formulario, horario | No hay correo ni formulario; no hay horario publicado | Hecho v1 / brief §2 (redacción pendiente OK Mau) |
| Mensaje WhatsApp prellenado (es) | «Hola Mauricio Diaz, quiero hablar de un proyecto o de consultoría.» | Hecho v1 / brief §2 (redacción pendiente OK Mau) |
| Mensaje WhatsApp prellenado (en) | «Hello Mauricio Diaz, I want to talk about a project or consulting.» | Hecho v1 / brief §2 (redacción pendiente OK Mau) |
| CTA principal | Un solo CTA principal: WhatsApp (no agendar, no correo, no newsletter en este encargo) | Mau / brief §0, §2, §6 |
| Repos públicos citables en bitácora (si hay entradas en build) | Al menos `cotitohn/demos-locales` y `cotitohn/cotitohn.github.io`; no son casos de clientes | Brief §6 |
| Fase SEO actual de v2 | `noindex, follow` en HTML hasta que Mau elija canónica | Brief §11 |
| Canónica pública hoy (mientras revisión) | v1: `https://cotitohn.github.io/mauricio-diaz/` | Brief §11 |

## Fuente de verdad del copy (v2)

- Colección Astro `landing`: `src/content/landing/es.yaml` y `src/content/landing/en.yaml` (esquema en `src/content.config.ts`).
- El HTML de `/es/` y `/en/` se genera desde esos archivos. PR 5 derivará gemelos `.md`, `llms.txt` y JSON-LD del mismo origen.

## Uso en producción

- HTML, JSON-LD, Open Graph, `llms.txt`, FAQ y datos rápidos: solo filas de esta tabla.
- Si falta un dato para una sección, **no renderizar** la sección o dejar el mínimo factual ya confirmado.
- Tecnologías no listadas en «Stack publicable» no van en copy ni schema hasta nuevo OK de Mau (registrar en `docs/pendientes.md`).