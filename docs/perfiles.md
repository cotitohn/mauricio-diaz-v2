# Perfiles y sameAs — Mauricio Diaz

Texto y enlaces para consistencia de entidad (HTML, JSON-LD `Person.sameAs`, pie de página, y para que Mau copie luego en GitHub, LinkedIn, etc.). **Bio provisional:** armada solo con `docs/insumos.md`; no es copy de marketing aprobado.

## Identidad núcleo

| Campo | Valor |
| --- | --- |
| Nombre | Mauricio Diaz |
| Título | Ingeniero de producto |
| Nacionalidad (schema/copy factual) | Honduras |

## Perfiles `sameAs` confirmados

| Red | URL | Uso en v2 |
| --- | --- | --- |
| LinkedIn | https://www.linkedin.com/in/mauriciodiazhn/ | Enlace en pie con `rel="me"`; entrada en `Person.sameAs` en JSON-LD cuando exista la página |
| GitHub | https://github.com/cotitohn | Enlace en pie con `rel="me"`; `Person.sameAs`; cuenta personal (no confundir con org del estudio si aplica en otro contexto) |

**No incluir** en `sameAs` ni en pie: X, correo, Cal.com, Roblox, Vera Universe u otras URLs hasta confirmación en `docs/pendientes.md`.

## Relación con CotitoHN (entidad relacionada, no sustituto de `sameAs` personal)

| Campo | Valor |
| --- | --- |
| Rol | Fundador de CotitoHN |
| Nombre visible (como en v1/portafolio) | CotitoHN Autonomous Digital Studio |
| URL del estudio | https://cotitohn.github.io/ |

En JSON-LD (PR posterior): `Organization` CotitoHN con esa URL y `founder` → `Person` Mauricio Diaz. Los perfiles personales siguen siendo LinkedIn y GitHub arriba.

## Bio corta (~160 caracteres, provisional)

> Mauricio Diaz, ingeniero de producto en Honduras. Consultoría, software a medida y agentes de IA. Contacto: WhatsApp.

- **Caracteres aproximados:** dentro de límite típico de bio (revisar al pegar en cada red).
- **Estado:** provisional hasta OK de Mau (ver `docs/pendientes.md` §1).
- **No incluir:** stack no confirmado, casos, correo, métricas, «senior» u otros títulos no confirmados.

## Texto sugerido para «Acerca de» (GitHub u otros, provisional)

Mauricio Diaz es ingeniero de producto, fundador de CotitoHN. Ofrece consultoría, desarrollo de software a medida y servicios con agentes de IA para clientes en cualquier país. Stack publicable: Flutter/Dart, React/TypeScript, PostgreSQL, Docker. Proyectos de encargo no se publican por confidencialidad (NDA). Contacto principal: WhatsApp +504 3395-7261.

Ajustar longitud según el campo de cada plataforma; no publicar como definitivo sin visto bueno de Mau.

## Coherencia entre v1, v2 y portafolio

- Mismo nombre público, mismo título, mismos enlaces LinkedIn y GitHub que la v1 publicada.
- Mientras v2 esté en revisión (`noindex`), la **URL canónica de la persona en buscadores** sigue siendo la v1; la v2 puede enlazar al estudio y a estos perfiles sin competir en indexación (ver `docs/pendientes.md`, migración SEO).