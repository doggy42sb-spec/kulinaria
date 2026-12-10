# Benchmark UX: plataformas de comida y suscripción

> Investigación exploratoria realizada el 7 de diciembre de 2026. Es una selección de referentes por similitud y valor de UX, no un ranking global de ingresos ni una recomendación de proveedores. Los referentes internacionales pueden no operar en Puebla o México. Se revisó contenido público; los flujos completos de algunas apps requieren cuenta y no se auditaron de punta a punta.

## Conclusión rápida

Kulinaria no necesita parecer una app móvil nativa ni abandonar su identidad editorial. Sí conviene separar dos experiencias:

1. **Sitio público:** explica la propuesta y ayuda a empezar.
2. **Plataforma del cliente:** resuelve una tarea concreta de un vistazo: elegir el menú, confirmar la semana, revisar una entrega o pausar.

La home existente es responsive, pero conserva la estructura de una landing: header de navegación, hero editorial alto, imagen protagonista, bloques explicativos y CTA de ancla. En móvil la navegación principal se oculta y no hay navegación persistente de producto. Por eso puede sentirse como “web de escritorio reducida” aunque las columnas se apilen correctamente.

La oportunidad principal es diseñar primero **“Mi semana”** como pantalla móvil de uso recurrente, no añadir más secciones promocionales a la home.

## Cómo se seleccionaron los diez referentes

Se combinaron el resumen editorial de servicios probados por CNET en 2026 con páginas públicas de producto y “cómo funciona”. Se añadieron Trifecta y Manzana Verde por la personalización nutricional, el componente de app y la cercanía de mercado latinoamericano. Cada punto describe patrones observados en el sitio público o en una página oficial; no implica que se haya probado personalmente un pedido.

| # | Plataforma | Modelo | Qué vale la pena observar para Kulinaria |
|---:|---|---|---|
| 1 | [CookUnity](https://www.cookunity.com/our-menu) | Comida preparada semanal de chefs | Menú semanal, filtro/recomendación por estilo de vida, identificación por código postal y relato de chef asociado a cada platillo. |
| 2 | [Factor](https://www.factor75.com/about/app) | Comida preparada por suscripción | La app se presenta alrededor de gestionar comidas, pedidos y entregas; variedad de menú y vías claras para saltar o pausar semanas. |
| 3 | [Territory Foods](https://www.territoryfoods.com/get-started) | Comida preparada saludable | Validación de zona antes de ofrecer disponibilidad, filtros dietarios, elección de platillos, pedido único o suscripción y seguimiento de entrega. |
| 4 | [Trifecta](https://www.trifectanutrition.com/how-trifecta-meal-delivery-works) | Comida preparada + programa fitness | Separación entre comida, plan personalizado y acompañamiento; elección propia o selección del chef y app ligada a objetivos. |
| 5 | [HelloFresh](https://www.hellofresh.com/about/how-it-works) | Kit semanal para cocinar | Gran amplitud de menú, posibilidad de intercambiar/sustituir recetas y gestionar la suscripción desde la app. Benchmark de selección semanal, aunque no sea comida lista para calentar. |
| 6 | [Home Chef](https://www.homechef.com/how-it-works) | Kit semanal y recetas rápidas | Gestión explícita de saltar una semana y elección por tiempo/preparación; útil para estudiar estados de calendario y flexibilidad. |
| 7 | [bistroMD](https://www.bistromd.com/pages/order) | Comida preparada organizada por programa nutricional | Selector guiado de programa, número de comidas, preferencias y filtros; muestra cómo estructurar una oferta compleja sin presentar todo como un catálogo plano. |
| 8 | [Daily Harvest](https://daily-harvest.com/) | Comidas y productos congelados por categoría | Descubrimiento por colecciones, necesidades y formato (“Build your box”); referencia para filtros y agrupación visual en móvil. |
| 9 | [Manzana Verde](https://manzanaverde.la/colombia) | Comida saludable y planes de saldo en Latinoamérica | Dos intenciones visibles: pedir ahora o planear; muestra calorías/proteína, verifica cobertura local y presenta planes como saldo/beneficios sin renovación automática en la página consultada. La ruta consultada fue Colombia, no México. |
| 10 | [Blue Apron](https://www.blueapron.com/) | Kits y comidas con opción fuera de suscripción | Referencia para reducir fricción de entrada mediante compra puntual; CNET lo incluye en su comparativa de 2026 como opción sin suscripción. |

### Lo que no se debe concluir

- No son “las diez mejores apps” en una clasificación objetiva: cada una resuelve un modelo distinto.
- Los sitios de EE. UU. sirven para estudiar patrones, no para asumir cobertura, precios, procesos legales o logística disponibles en México.
- La presencia de una app no garantiza que debamos hacer una app nativa. Una web móvil/PWA bien pensada puede cubrir el primer producto.
- En las páginas públicas se ve sobre todo marketing y descubrimiento; algunas funciones requieren entrar a una cuenta. Esos pasos se marcan como promesas del producto, no como una auditoría de la app privada.

## Patrones de producto que se repiten

### 1. La zona de entrega condiciona el menú

CookUnity pide código postal y Territory comienza por nombre, correo y código postal para encontrar comidas disponibles. Manzana Verde muestra cobertura por zona antes de confirmar el servicio.

**Aplicación a Kulinaria:** permitir consultar cobertura de Puebla/Lomas antes de crear cuenta o iniciar el pago. No bloquear al usuario con el formulario entero: pedir código postal o colonia primero y decir con claridad si hay servicio, entrega o recogida.

### 2. Menú semanal como tarea principal, no como contenido secundario

CookUnity, HelloFresh y Territory organizan la decisión alrededor de una semana y un conjunto limitado de elecciones. En Kulinaria, el número de comidas y el corte del sábado ya son reglas centrales.

**Aplicación a Kulinaria:** mostrar semana activa, fecha/hora de cierre y avance `3 de 5 comidas` de forma persistente. El próximo paso debe ser obvio, incluso si el cliente vuelve desde una notificación.

### 3. Filtros legibles antes de abrir cada ficha

Territory destaca filtros por necesidades dietarias y macronutrientes; bistroMD estructura primero por programa y después por número de comidas. CookUnity habla de recomendaciones basadas en preferencias.

**Aplicación a Kulinaria:** usar chips de dieta/preferencia para explorar, pero separar claramente las alergias de filtros de gusto. Una alergia requiere estado de seguridad y explicación visible, no solo una etiqueta estética.

### 4. Personalización con grados de ayuda

Trifecta anuncia elección propia o selección del chef; Kulinaria ya comunica selección automática al vencer el corte.

**Aplicación a Kulinaria:** ofrecer “elegir yo” y una alternativa de “ayúdame a completar la semana”, mostrando qué criterio usará. Nunca sugerir que la selección automática sustituye la validación de alergias de cocina.

### 5. Flexibilidad y control de suscripción visibles

Factor, Home Chef, HelloFresh y Trifecta dan presencia a saltar, pausar o gestionar semanas. Las condiciones varían entre servicios.

**Aplicación a Kulinaria:** poner pausa, saldo y renovación dentro de la cuenta en un lugar predecible, con fecha límite y consecuencia explicadas antes de confirmar. No ocultar estas acciones en FAQ o pie de página.

### 6. Recomendación contextual en lugar de un muro de opciones

Daily Harvest separa productos en colecciones; bistroMD reduce opciones mediante programas; Manzana Verde muestra objetivos nutricionales junto a los platillos.

**Aplicación a Kulinaria:** empezar por una pregunta breve (por ejemplo, tipo de alimentación o objetivo), luego ofrecer un menú filtrado con la posibilidad de quitar filtros. Evitar cuestionarios largos antes de mostrar valor.

## Flujo móvil recomendado para Kulinaria

### Alta inicial

1. **Descubrir:** explicar en una pantalla breve qué incluye el servicio y ver un menú de ejemplo sin iniciar sesión.
2. **Comprobar zona:** código postal/colonia y opciones reales de entrega o recogida.
3. **Elegir cómo empezar:** bloque de cuatro semanas o prueba de una semana, con precio total, número de comidas y condiciones consistentes.
4. **Perfil alimentario:** preferencias, restricciones y alergias; explicar por qué se solicitan y cómo se usan.
5. **Elegir menú:** cinco selecciones, diferencias de nivel y saldo disponible en tiempo real.
6. **Revisar y confirmar:** pedido, importe, dirección, corte, política de no selección y entrega; después, autenticación/pago según el proveedor elegido.

No pedir registro completo antes de permitir explorar el menú. Crear cuenta cuando aporte valor (guardar perfil, selección o pedido), no como primera barrera.

### Uso semanal con cuenta

La pantalla inicial autenticada debería responder rápido:

- ¿Qué semana estoy viendo?
- ¿Cuándo cierra mi selección?
- ¿Cuántas comidas llevo elegidas?
- ¿Cuándo y dónde recibo el próximo pedido?
- ¿Qué acción debo hacer ahora?

Si la selección está completa, cambiar el CTA a revisar/editar. Si la semana ya cerró, mostrar el estado y la próxima fecha; no dejar un botón que parezca disponible pero ya no permita cambios.

## Componentes para adaptar primero

Prioridad sugerida para una primera exploración de interfaz móvil:

1. **App shell móvil para clientes:** encabezado compacto y navegación inferior para `Inicio`, `Menú`, `Mi semana` y `Cuenta`. Mantener la navegación inferior solo en el área autenticada; para marketing basta un header simple.
2. **Tarjeta de estado de semana:** fecha, cuenta regresiva/corte, progreso de comidas y CTA principal.
3. **Tarjeta de platillo:** fotografía, nombre, nivel/precio, dieta/macros cuando existan y estado de alergia; área táctil clara para añadir/quitar.
4. **Filtros en chips desplazables:** categoría y preferencias no críticas; alergias con tratamiento visual y semántico más fuerte.
5. **Panel fijo inferior de selección:** `3/5 comidas`, diferencia de precio y acción `Continuar`; no debe tapar las últimas tarjetas ni controles.
6. **Ficha de platillo en hoja inferior o pantalla dedicada:** ingredientes, alérgenos, trazas, nutrición, porción y personalizaciones.
7. **Resumen de confirmación:** comidas, nivel, entrega, precio total, monto incluido y diferencia a pagar.
8. **Acciones de ciclo:** pausar/retomar, saldo y pedido siguiente con reglas y fechas visibles.

Estos son patrones a diseñar y probar, no componentes para copiar directamente de las marcas. Conservar logo, paleta, tipografía y fotografía aprobada de Kulinaria; adaptar jerarquía, densidad y comportamiento al flujo real.
La especificación priorizada de componentes, estados, tamaños táctiles y tokens iniciales está en [MOBILE_UI_KIT.md](./MOBILE_UI_KIT.md).

## Recomendación sobre la home actual

La home ya se adapta a móvil con media queries, pero mantiene un patrón de landing:

- el hero usa una composición editorial grande;
- la navegación principal se oculta a menos de 700 px;
- el CTA superior lleva a una sección de la misma página;
- el contenido baja por bloques informativos;
- no hay entrada inmediata al estado de semana, menú real o cuenta.

No es un defecto para una página de presentación. El cambio recomendado es añadir, cuando existan datos y autenticación, una experiencia distinta bajo “Mi cuenta / Mi semana”. La página pública puede seguir contando la marca, pero el cliente recurrente debe llegar a la tarea activa con pocos toques.

## Fuentes consultadas

### Comparativa editorial

- [CNET — 11 Best Meal Delivery Services in 2026](https://www.cnet.com/health/nutrition/best-meal-kit-delivery-service/) — artículo actualizado el 12 de noviembre de 2026; combina comida preparada y kits, y publica su metodología de prueba. Se usa para seleccionar categorías, no para atribuir un ranking propio.
- [Business Insider — Best meal delivery services and kits of 2026](https://www.businessinsider.com/guides/kitchen/best-meal-kit-delivery-service) — comparativa actualizada el 20 de mayo de 2026; advierte que algunos enlaces son afiliados.

### Páginas de producto y ayuda

- [CookUnity: menú](https://www.cookunity.com/our-menu) y [cómo funciona](https://www.cookunity.com/).
- [Factor: app](https://www.factor75.com/about/app) — descripción pública de gestión de comidas, pedidos y entregas.
- [Territory Foods: inicio de compra y flujo](https://www.territoryfoods.com/get-started).
- [Trifecta: cómo funciona](https://www.trifectanutrition.com/how-trifecta-meal-delivery-works).
- [HelloFresh: cómo funciona](https://www.hellofresh.com/about/how-it-works) — página bloqueada para lectura automatizada; se revisó el resultado público del buscador sobre su app y se contrastó el modelo con CNET.
- [Home Chef: cómo funciona](https://www.homechef.com/how-it-works) — lectura automatizada bloqueada; el resultado público del buscador describe la gestión para saltar una semana.
- [bistroMD: selector de programa y pedido](https://www.bistromd.com/pages/order).
- [Daily Harvest: tienda](https://daily-harvest.com/).
- [Manzana Verde: servicio para Colombia](https://manzanaverde.la/colombia) — la página redirigió a la experiencia Colombia; no se extrapolan sus precios a México.
- [Blue Apron](https://www.blueapron.com/) y la [comparativa CNET](https://www.cnet.com/health/nutrition/best-meal-kit-delivery-service/).
- [Material Design: navigation bar](https://m3.material.io/components/navigation-bar/guidelines) — referencia para navegación compacta en dispositivos pequeños.
- [web.dev: Accessible tap targets](https://web.dev/articles/accessible-tap-targets) — referencia para objetivos táctiles y separación.

### Documentación del proyecto

- [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md)
- [SHOPIFY_CONTENT_INVENTORY.md](./SHOPIFY_CONTENT_INVENTORY.md)
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [MOBILE_UI_KIT.md](./MOBILE_UI_KIT.md)
