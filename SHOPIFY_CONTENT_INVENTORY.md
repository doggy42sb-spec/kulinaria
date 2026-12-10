# Inventario público de contenido Shopify — Kulinaria

> Referencia de contenido y comportamiento visible en `kulinariamx.com` para planear la migración a una plataforma propia. No es una exportación de Shopify ni confirma reglas comerciales aprobadas. Precios, políticas, textos y rutas deben verificarse con el equipo antes de implementarse.

## Alcance y cómo leer este documento

El inventario resume páginas públicas, colecciones, productos y enlaces de navegación de Shopify. No incluye datos privados de clientes, configuración del administrador, pedidos reales, inventario interno ni contratos de proveedores.

- **Observado:** el contenido o comportamiento aparece en las páginas públicas consultadas.
- **Por validar:** hay versiones contradictorias, información incompleta o una decisión operativa pendiente.
- **No asumir:** una página o ruta encontrada en el sitemap no demuestra que sea una función activa o una regla vigente.

Las colecciones de menú pueden repetir platillos porque los agrupan por temporada o nivel. Las páginas de cuenta y pedido parecen compartir plantillas y dependen de autenticación; un sitemap extenso no equivale a una lista de pantallas funcionales.

## 1. Mapa de áreas y rutas

| Área | Rutas/enlaces observados | Contenido o función |
|---|---|---|
| Descubrimiento | `/` | Propuesta de valor, beneficios, pasos de compra, entrenadores, KFW, gimnasios y FAQ. |
| Planes | `/pages/planes`, `/collections/planes-semanales` | Bloque de cuatro semanas, semana de prueba, niveles, calendario y políticas destacadas. La colección de planes también muestra productos de menú. |
| Pedido | `/pages/pedido` | Acceso con código por correo, selección de plan, perfil/dieta, menú de cinco comidas, presupuesto y confirmación. Algunas secciones requieren sesión. |
| Menú | `/collections/menu-semanal`, `/collections/temporada` | Platillos, nivel/precio, descripción, datos nutricionales disponibles, filtros de compatibilidad y adelantos de semanas futuras. |
| Perfil y cuenta | `/pages/perfil`, `/pages/cuenta`, acceso Shopify `/customer_authentication/redirect` | Perfil alimentario, alergias y control de plan; la cuenta requiere iniciar sesión. |
| Ayuda y bienvenida | `/pages/ayuda`, `/pages/bienvenida` | FAQ, políticas, contacto y entrada posterior al registro. |
| KFW | `/collections/kulinaria-store` | Catálogo de indumentaria y accesorios Kulinaria Fitness Wear. |
| Experiencias privadas | `/pages/carta-kulinaria`, `/pages/carta-chef-privado`, `/pages/carta-cenas-romanticas`, `/pages/carta-cotizacion` | Chef a domicilio, cenas románticas y eventos; solicitud de cotización, sin precios ni carrito. |
| Embajadores y partners | `/pages/embajadores-entrenadores`, `/pages/embajadores-gimnasios` | Captación y beneficios para entrenadores y gimnasios. |
| Marca y eventos | Páginas de marca, servicios privados y eventos identificadas desde sitemap/enlaces | Historia, contenido de marca y experiencias; algunas páginas repiten contenido o muestran placeholders. |
| Legales | `/pages/terminos`, `/pages/privacidad`, política de privacidad Shopify | Términos, privacidad y políticas de servicio. Requieren revisión legal antes de reutilizar. |
| Integración de comercio | `/.well-known/ucp`, `/api/ucp/mcp` (anunciados en `/agents.md`) | Shopify declara soporte UCP para descubrimiento de productos, carrito y checkout. Es una capacidad de Shopify, no un requisito para la plataforma nueva. |

### Acceso de cuenta y rutas no verificadas

El sitemap y las páginas enlazan capacidades como semana activa, pausas, saldo/monedero, perfil, referidos, pedidos y entregas. Sin sesión no se puede confirmar su flujo real ni sus permisos. En la consulta directa, `/pages/pausas` y `/pages/monedero` respondieron 404; no deben tratarse como rutas públicas válidas. Documentar estas capacidades como requisitos por validar, no como pantallas ya implementadas.

## 2. Oferta, planes y precios publicados

### Bloque de cuatro semanas

- Suscripción presentada como bloque de cuatro semanas, con renovación.
- Cinco comidas por semana, de lunes a viernes; veinte comidas en el bloque.
- Nivel Selecto como referencia/base: $180 MXN por comida.
- Precio base indicado: $900 MXN por semana o $3,600 MXN por cuatro semanas.
- La selección semanal cierra el sábado a las 10:00 AM.
- Si el cliente no elige a tiempo, el sitio anuncia una selección automática basada en plan, historial y perfil/alergias.
- El cliente puede elegir niveles superiores y pagar la diferencia sobre el presupuesto Selecto de esa semana.

Ejemplo publicado: cuatro comidas Selecto ($720) y una Reserve ($390) suman $1,110; sobre el presupuesto de $900, la diferencia es $210.

### Semana de prueba y conflicto de precio

La página de planes y el producto `Plan semanal Selecto` muestran **$1,035 MXN** por cinco comidas. La página de pedido también expresa **$207 MXN por día**, que equivale a $1,035. En otras secciones del propio pedido se muestra **$1,000 MXN** por semana y un ejemplo con **$207/día**.

**Por validar antes de migrar:** el precio aplicable, su relación con el nivel seleccionado, si la prueba es de compra única, si puede convertirse a bloque y qué significa el cargo diario. No unificar silenciosamente estos valores.

### Niveles de menú

| Nivel | Precio publicado por comida | Diferencia al nivel anterior | Descripción publicada |
|---|---:|---:|---|
| Selecto | $180 MXN | — | Menú base diario y de alta rotación. |
| Exclusivo | $250 MXN | $70 MXN | Cocciones lentas y elaboraciones sofisticadas. |
| Signature | $320 MXN | $70 MXN | Recetas de autor con cortes premium. |
| Reserve | $390 MXN | $70 MXN | Prime y mariscos selectos. |

En contenido comercial, Selecto forma el presupuesto incluido y la diferencia de niveles se cobra aparte. Confirmar si existen excepciones por semana, categoría o producto.

## 3. Ciclo semanal y reglas de operación

### Calendario que muestra Shopify

1. **Sábado, 10:00 AM:** cierre de selección; el sitio indica que puede generarse el pedido automático si no hubo selección.
2. **Lunes a miércoles:** primera ventana de entregas. Para pausar esta parte, el sitio indica un límite de viernes a las 7:00 PM.
3. **Martes, 10:00 AM:** límite indicado para pausar entregas de jueves y viernes.
4. **Jueves y viernes:** segunda ventana de entrega; viernes a las 7:00 PM aparece también como corte de renovación.

### Perfil, menú y compatibilidad

El flujo visible se explica en cuatro pasos: entrar, elegir plan/dieta, seleccionar menú y confirmar la semana. Incluye:

- perfil alimentario y gustos;
- declaración de alergias;
- selección de cinco comidas;
- opción de quitar ingredientes o añadir una nota;
- resumen de comidas elegidas, plan, importe cubierto y diferencia por pagar;
- indicación de compatibilidad del platillo con el perfil;
- selección automática si vence el corte sin selección manual.

La colección puede marcar un platillo como “No apto para tu perfil” cuando detecta una alergia declarada. Debe definirse la regla de seguridad: coincidencia de ingredientes, contaminación cruzada/trazas, severidad, bloqueos y mensajes; nunca inferir que el filtro actual sustituye controles operativos de cocina.

Las fichas pueden contener nombre, descripción, fotografía, nivel, precio, ingredientes, alérgenos, calorías/carbohidratos y notas de preparación. La información nutricional no está completa en todos los productos. Una ficha también advierte que puede haber trazas y que el peso de proteína se expresa antes de cocción; verificar cada ficha y estandarizar unidades.

## 4. Entrega, pausas, saldo y envases

Contenido publicado en planes y ayuda:

- entregas de lunes a viernes a domicilio; se menciona recogida acordada en sede/gimnasio asociado;
- cobertura comunicada para Zona Metropolitana de Puebla y Lomas de Angelópolis;
- pago digital, sin efectivo;
- pausa dentro de ventanas específicas; lo que no se prepara queda como saldo a favor;
- si no se reanuda dentro de 30 días después de pausar, el plan se cancela y el saldo se pierde;
- una vez liquidada la suscripción no hay cancelación ni reembolso;
- cinco minutos de cortesía en una entrega; después, el repartidor continúa la ruta y se puede acordar recogida;
- cargo mínimo de $100 MXN por envase de vidrio dañado o extraviado; lavarlo es opcional;
- una comida/día vacío no genera entrega.

**Por validar:** qué significa exactamente “no preparado” y cuándo se convierte en saldo; caducidad y aplicación del saldo; renovación, cancelación y reembolsos; plazos de pausa por tipo de entrega; cobertura y sedes vigentes; excepciones de entrega; valor por envase y procedimiento de devolución. Hay diferencias entre página comercial, FAQ y términos.

## 5. Menú, temporada y catálogo

El menú semanal combina comidas activas y adelantos de semanas próximas. Los ejemplos observados incluyen platos fuertes, ensaladas, desayunos, bebidas, sopas, postres, opciones veganas y opciones infantiles. Algunos productos se repiten en colecciones de temporada y planes.

Ejemplos listados como próximos en las colecciones: nuggets de pollo al horno para peques, smoothie de mango y cúrcuma, ensalada de espinaca con fresas y nuez, camarones al ajillo, hotcakes de avena y plátano, chilaquiles verdes con pollo, bowl vegano de garbanzo y tahini, arrachera al carbón, omelette de claras, bowl de res con quinoa y pollo a las hierbas.

También se publican productos estacionales como chiles en nogada, pan de calabaza, bebidas, sopas y platos fuertes. Algunos aparecen con texto “Próximamente” o datos parciales, por lo que la ficha publicada no garantiza disponibilidad real.

### Datos sugeridos para migrar por platillo

- identificador/slug y nombre;
- descripción y texto corto;
- imagen y texto alternativo;
- categoría y etiquetas (temporada, infantil, desayuno, etc.);
- nivel y precio;
- disponibilidad y semana(s) de menú;
- ingredientes y alérgenos, incluidas trazas;
- información nutricional con unidad y fuente;
- peso/porción, aclarando crudo o cocido;
- personalizaciones permitidas y sustituciones;
- estado editorial (borrador, próximo, disponible, agotado, archivado).

No usar productos Shopify como fuente válida de disponibilidad ni copiar como hechos datos incompletos/placeholder.

## 6. KFW y venta minorista

La colección se titula “Kulinaria Store” y la describe como Fit Apparel. Productos y precios visibles:

| Producto | Precio observado |
|---|---:|
| Botella térmica KFW | $399 MXN |
| Gorra KFW | $349 MXN |
| Top deportivo KFW | $499 MXN |
| Joggers KFW | $749 MXN |
| Chamarra deportiva KFW | $1,299 MXN |
| Hoodie oficial KFW | $899 MXN |
| Vaso mezclador premium | $299 MXN |
| Playera oficial Kulinaria | $399 MXN |

La lista procede de las rutas y precios públicos; en la colección consultada algunos encabezados de producto llegaron vacíos aunque la ruta del producto sí tenía un handle. No se verificaron tallas, colores, SKU, stock ni envío. Confirmar si KFW comparte checkout, inventario y fiscalidad con comida o si será un módulo separado.

## 7. Experiencias a cotización

La sección “Carta Kulinaria” ofrece:

- chef privado a domicilio para eventos;
- cenas románticas de sábado, con ambientación, menú y servicio;
- eventos íntimos, como cumpleaños, aniversarios y reuniones.

No muestra precios ni carrito: cada experiencia se cotiza de forma privada. El formulario público solicita nombre, correo, teléfono/WhatsApp, tipo de experiencia, fecha, número de invitados y detalles del evento. El texto invita a incluir alergias y preferencias. Confirmar disponibilidad geográfica, capacidad, campos obligatorios, canal de seguimiento y tratamiento de datos.

## 8. Entrenadores, gimnasios y referidos

La comunicación del sitio incluye:

- programa de embajadores para entrenadores, con beneficios para entrenador y crédito interno para clientes;
- programa para gimnasios con comisiones y bono por volumen;
- código de referencia propio asociado a los bloques y al monedero;
- red anunciada como de más de 15 gimnasios partners;
- “Círculo privado” para clientes con bloque activo, con clases anunciadas a $600 MXN.

Estas reglas se repiten en páginas de marca/embajadores y algunas incluyen placeholders de fundador o perfiles. Validar elegibilidad, cálculo y vencimiento de comisiones/créditos, atribución de referidos, reglas antifraude, sedes participantes y vigencia de precios antes de convertirlos en funcionalidad.

## 9. Marca, contacto y contenido legal

### Contacto público observado

- Teléfono: +52 565 030 9656.
- Correo: Equipo@kulinariamx.com.
- WhatsApp: `https://api.whatsapp.com/send/?phone=525650309656&type=phone_number&app_absent=0`.
- Instagram: `https://www.instagram.com/kulinariamx`.

El endpoint `/pages/contact` devolvió contenido mínimo en la consulta. Conviene acordar una página de contacto canónica y validar que canales y horarios estén vigentes.

### Riesgos de contenido/legal

- Términos y textos legales descritos previamente en Shopify se identifican como borradores pendientes de revisión y contienen campos por completar.
- Los textos legales mencionan Mérida/Yucatán, mientras la oferta comercial anuncia Puebla/Lomas de Angelópolis; validar domicilio legal, jurisdicción y operación.
- La política Shopify consultada contiene lenguaje genérico de “Mi tienda” y fecha de actualización “3 de diciembre de 2026”. Revisar identidad, fecha y cumplimiento legal; no copiarla automáticamente al nuevo sitio.
- `/pages/privacidad` y la política estándar Shopify pueden ser documentos distintos. Definir cuál es la fuente legal autorizada.
- Páginas de marca y rutas hijas repiten contenido y pueden contener perfiles o datos de ejemplo. Revisar cada texto antes de publicar.

## 10. Decisiones de producto que deja el inventario

1. ¿Cuál es el precio aprobado de la semana de prueba: $1,000 o $1,035 MXN? ¿El precio cambia según nivel?
2. ¿Cuál es la regla oficial para una semana sin selección y cómo se construye ese pedido automático?
3. ¿Cómo se calculan y vencen el saldo, pausas, renovaciones, cancelaciones y créditos de referidos?
4. ¿Qué significa “dos tiempos” por comida y cómo se representa en menú, cocina y ficha nutricional?
5. ¿Cuáles son las reglas aprobadas para alergias, trazas, sustituciones e ingredientes que se pueden quitar?
6. ¿Cuáles son la cobertura, sedes, horarios de entrega, tarifas y controles de dirección actuales?
7. ¿KFW será catálogo editorial, ecommerce separado o parte del mismo checkout?
8. ¿Qué programas de embajadores, gimnasios y Círculo privado siguen activos?
9. ¿Qué textos legales y datos de contacto están aprobados para la nueva plataforma?
10. ¿Qué rutas antiguas se preservan con redirección y cuáles se retiran?

## 11. Fuente de verdad propuesta para la migración

Tratar este documento como un mapa de descubrimiento, no como un contrato funcional. Antes de importar contenido:

1. solicitar exportación autorizada de productos, colecciones, páginas, archivos e inventario desde Shopify;
2. obtener validación comercial de precios, calendario, políticas y programas;
3. obtener validación de operaciones/cocina para alérgenos, trazas, gramajes y disponibilidad;
4. obtener revisión legal de términos, privacidad, pagos y promociones;
5. asignar propietario y sistema de origen por dominio: menú y pedidos, catálogo KFW, CMS y activos;
6. conservar los handles/URLs aprobados o diseñar redirecciones para SEO y enlaces existentes.

Las decisiones de arquitectura y el estado del proyecto se mantienen en [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md).
