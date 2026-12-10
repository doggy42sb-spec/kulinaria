# Contexto del proyecto Kulinaria

> Documento inicial construido a partir de `https://kulinariamx.com/` y de la estructura actual del repositorio.
> Este archivo separa lo observado del sitio publicado, las hipótesis y las decisiones pendientes.

## 1. Resumen ejecutivo

Kulinaria es un servicio mexicano de comida saludable y alta cocina adaptada al estilo de vida del cliente. La experiencia combina:

- suscripción de platillos preparados;
- selección semanal de menú;
- entrega a domicilio o recogida en sedes asociadas;
- entrenadores y atletas;
- venta de indumentaria fitness bajo la marca KFW;
- una red de gimnasios partners;
- autenticación por correo sin contraseña;
- compra y cobro digitales.

Actualmente el alcance visible está concentrado en Puebla y su zona metropolitana. La comunicación promete "cero compras, cero cocina y cero estrés".

## 2. Qué existe hoy en el sitio publicado

### 2.1 Propuesta de valor

Mensajes principales:

- "Alta cocina adaptable a tu estilo de vida."
- "Cero compras. Cero cocina. Cero estrés."
- "Elige tu ciclo de 4 semanas y recibe tus platillos frescos directamente en casa."
- Servicio premium adaptado a objetivos, gustos y restricciones alimentarias.
- Cobertura exclusiva: Zona Metropolitana de Puebla y Lomas de Angelópolis.

Diferenciadores visibles:

- platillos de autor;
- cortes y pescados preparados al fuego;
- envases de vidrio reutilizables;
- menú rotativo semanal;
- alergias visibles frente a cada platillo;
- perfil personal de dieta, gustos y alergias;
- pausas de suscripción;
- saldo a favor;
- consulta de ingredientes y alérgenos.

### 2.2 Arquitectura de contenido visible

Las secciones principales son:

1. Hero con carrusel promocional.
2. Introducción y beneficios.
3. Constructor de plan en cuatro pasos.
4. Entrenadores y atletas.
5. Tienda KFW.
6. Red de gimnasios partners.
7. Preguntas frecuentes.
8. Cierre con llamada principal a elegir plan.
9. Contacto y navegación legal.

Rutas observadas o inferidas desde enlaces públicos:

- `/` — inicio.
- `/pages/planes` — planes.
- `/pages/pedido` — armado y selección de pedido.
- `/pages/bienvenida` — bienvenida y cuenta.
- `/pages/embajadores-entrenadores` — entrenadores.
- `/pages/embajadores-gimnasios` — gimnasios.
- `/collections/kulinaria-store` — colección KFW.
- `/pages/terminos` — términos y condiciones.
- `/pages/privacidad` — aviso de privacidad.
- `/customer_authentication/redirect` — entrada con enlace por correo.

Estas rutas deben confirmarse con el equipo antes de usarse como contrato definitivo.
Para el inventario más amplio de rutas, contenido, precios y reglas publicadas —incluidas inconsistencias y puntos de validación— consultar [SHOPIFY_CONTENT_INVENTORY.md](./SHOPIFY_CONTENT_INVENTORY.md).
Para los referentes de producto, patrones de UX y propuesta mobile-first, consultar [PLATFORM_UX_BENCHMARK.md](./PLATFORM_UX_BENCHMARK.md).
La propuesta de componentes móviles y reglas visuales está en [MOBILE_UI_KIT.md](./MOBILE_UI_KIT.md); existe un prototipo aislado en `/mi-semana`, aún sin backend ni persistencia.

## 3. Modelo del producto

### 3.1 Suscripción

El sitio presenta un bloque base de 4 semanas con 20 comidas totales:

- 5 comidas por semana;
- lunes a viernes;
- cada comida contiene 2 tiempos;
- nivel Selecto como base;
- 20 platillos totales;
- precio base observado: $900 MXN por semana;
- equivalencia mostrada: $180 MXN por platillo;
- cobro de 4 semanas mediante un pago inicial.
- cierre de selección: sábado a las 10:00 AM.

Existe una prueba de una semana:

- precio observado: $1,000 MXN en partes de la página de pedido y $1,035 MXN en la página de planes/producto;
- 5 comidas de nivel Selecto;
- cargo diario mostrado: $207 MXN, que equivale a $1,035 por cinco comidas;
- tarifa de prueba con +15%;
- sin compromiso de renovación.

El precio requiere confirmación: Shopify muestra valores contradictorios.

La suscripción debe admitir al menos dos modos:

- 4 semanas;
- prueba de 1 semana.

### 3.2 Niveles de menú

Los niveles visibles en la experiencia son:

- Selecto;
- Exclusivo;
- Signature;
- Reserve.

Selecto está incluido en el presupuesto semanal base. Los niveles superiores permiten mejorar la semana pagando únicamente la diferencia.

Ejemplo observado:

- presupuesto base: $900 MXN;
- 4 comidas Selecto: $720 MXN;
- 1 platillo Reserve: $390 MXN;
- diferencia a pagar: $210 MXN;
- total: $1,110 MXN.

### 3.3 Flujo de pedido

El proceso presentado tiene cuatro pasos:

1. Entra.
2. Plan y dieta.
3. Tu menú.
4. Tu semana.

Piezas funcionales necesarias:

- crear o identificar cuenta;
- iniciar sesión por código enviado al correo;
- elegir suscripción;
- seleccionar perfil nutricional;
- capturar alergias y gustos;
- elegir 5 comidas semanales;
- quitar ingredientes o añadir notas;
- revisar presupuesto incluido y cargos adicionales;
- confirmar el pedido;
- pagar digitalmente;
- conocer el estado de entregas.

### 3.4 Reglas comerciales observadas

- La selección debe cerrarse el sábado a las 10:00 AM.
- Sin selección a tiempo, el pedido se arma con platillos Selecto respetando alergias y gustos.
- Se puede pausar la suscripción.
- Reglas observadas para pausas:
  - jueves y viernes: solicitar pausa hasta el martes a las 10:00 AM;
  - lunes a miércoles: solicitar pausa hasta el viernes a las 7:00 PM.
- Las semanas no entregadas o no preparadas quedan como saldo a favor.
- No se acepta efectivo.
- El cobro se realiza de forma digital.
- Después de liquidada la suscripción no hay cancelación ni reembolso.
- Un envase de vidrio dañado o extraviado genera un cargo mínimo de $100 MXN.
- No es obligatorio lavar los envases.
- Una semana o día vacío no genera entrega.

## 4. Entidades de negocio

### 4.1 Usuario

Campos o conceptos visibles:

- nombre;
- correo;
- perfil nutricional;
- restricciones alimentarias;
- alergias;
- gustos;
- estado de suscripción;
- historial de pedidos;
- saldo a favor;
- método de entrega;
- dirección;
- posibles notas de seguridad o preparación.

### 4.2 Plan

- tipo de bloque;
- duración;
- comidas por semana;
- nivel base;
- precio base;
- fecha de cierre;
- estado;
- renovaciones o pausa.

### 4.3 Pedido semanal

- usuario;
- plan;
- semana;
- lista de comidas;
- cantidad de tiempos;
- costo base;
- diferencias premium;
- dirección o sede de recogida;
- estado;
- notas;
- fecha de corte;
- fecha de entrega.

### 4.4 Platillo

- nombre;
- descripción;
- nivel;
- precio;
- tiempos o componentes;
- imágenes;
- ingredientes;
- alérgenos declarados;
- disponibilidad semanal;
- categoría nutricional;
- restricciones compatibles;
- personalizaciones permitidas.

### 4.5 Entrenador

- nombre;
- credenciales;
- especialidad;
- gimnasio o sede;
- distancia aproximada;
- perfil público;
- logros.

Entrenadores visibles:

- Carla — IFBB Elite Pro — recomposición corporal — Club Lomas — 2.4 km.
- Ramón — Mr. México — preparación física de alto rendimiento — La Vista — 3.5 km.
- Elena — Trainer cert. — entrenamiento funcional y fuerza — Cholula — 5.1 km.
- Fernando — Mr. México — hipertrofia y acondicionamiento — Zavaleta — 4.2 km.
- Jaime — IFBB Elite Pro — atleta de élite y asesoría integral — Angelópolis — 1.8 km.

### 4.6 Gimnasio

- marca;
- sede;
- zona;
- dirección;
- distancia o coordinación geográfica;
- estado de afiliación;
- posibilidad de punto de recogida.

Sedes visibles:

- Sports World: Angelópolis, La Paz y Cholula.
- Empire Fitness: Centro histórico y Zavaleta.
- Smart Fit: La Vista, Atlixcáyotl y Centro histórico.
- Anytime Fitness: Lomas y Angelópolis.
- Prime Fitness: La Paz y Cholula.
- Crownit: Angelópolis.
- Stone Fit: Zavaleta y La Vista.
- Lomas Training: Lomas de Angelópolis.

Red presentada como "más de 15 gimnasios partners".

### 4.7 Productos KFW

Marca: Kulinaria Fitness Wear.

Productos visibles:

- Botella térmica — $399 MXN.
- Gorra — $349 MXN.
- Top deportivo — $499 MXN.
- Joggers — $749 MXN.
- Chamarra deportiva — $1,299 MXN.
- Hoodie oficial — $899 MXN.
- Vaso mezclador premium — $299 MXN.
- Playera oficial — $399 MXN.

Posibles campos:

- SKU;
- variantes;
- talla;
- color;
- inventario;
- precio;
- imágenes;
- colección;
- estado.

## 5. Experiencia y contenido

### 5.1 Estilo visual observado

- estética premium y oscura;
- tipografía editorial para titulares;
- naranja como acento principal;
- contraste alto;
- fotografía gastronómica y deportiva;
- superficies oscuras con bordes suaves;
- presentación de productos en tarjetas;
- carrusel principal;
- lenguaje directo y orientado a resultado;
- diseño responsive.

### 5.2 Autenticación

- acceso mediante correo;
- código de acceso temporal;
- sin contraseña;
- retorno al flujo de pedido después de autenticarse.

### 5.3 Pagos y entrega

- pago 100% digital;
- no se acepta efectivo;
- entrega a domicilio;
- recogida opcional en gimnasio partner;
- cobertura geográfica limitada.

## 6. Estado actual del repositorio local

El repositorio actual es un proyecto Next.js 16.5.1 con React 19.3.1 y Tailwind CSS 4.3.3.

Archivos visibles:

- `app/page.tsx`: home responsive inicial enfocada en el ciclo de alimentación y la selección semanal.
- `app/layout.tsx`: metadata en español y fuentes de marca.
- `app/globals.css`: estilos de la propuesta visual inicial.
- `package.json`: dependencias y scripts base.
- `PROJECT_CONTEXT.md`, `SHOPIFY_CONTENT_INVENTORY.md` y `ARCHITECTURE.md`: contexto, inventario público y arquitectura acordada.
- `README.md`: documentación base del proyecto Next.js.
- `next.config.ts`: permite recursos de imagen del CDN de Shopify usados por la home inicial.
- no hay integración visible con Shopify, pagos, autenticación, base de datos o APIs;
- no hay tests visibles;
- no hay variables de entorno documentadas.

Aunque el sitio publicado usa enlaces de Shopify y recursos bajo `cdn.shop`, esto no prueba que el proyecto local deba utilizar Shopify. Debe confirmarse si el nuevo repositorio reemplazará el sitio actual, lo integrará o migrará desde él.

## 7. Tecnología probada o inferida

Confirmado en el repositorio local:

- Next.js App Router;
- React;
- TypeScript;
- Tailwind CSS;
- Geist y Geist Mono;
- scripts de desarrollo, build, lint y start.

Observado en el sitio publicado:

- dominio propio;
- recursos administrados mediante Shopify CDN;
- rutas de páginas y colecciones;
- autenticación mediante `/customer_authentication/`;
- interacciones de cuenta, pedido y contenido modal;
- contenido altamente dinámico.

Pendiente de confirmar:

- autenticación y autorización;
- proveedor de pagos;
- proveedor de correo;
- API de entrega;
- gestión de inventario;
- estrategia de localización;
- analytics;
- hosting;
- relación temporal entre Shopify y Next.js.

## 8. Riesgos y puntos por validar

### Contenido y operaciones

- confirmar precios vigentes y si pueden cambiar por semana;
- confirmar cobertura exacta y códigos postales;
- confirmar disponibilidad real de sedes;
- confirmar reglas de crédito y saldo a favor;
- confirmar políticas de cancelación, reembolso y pausas;
- confirmar qué sucede si no se eligen platillos antes del cierre;
- confirmar si los niveles exclusivos son semanales o permanentes;
- confirmar si la prueba de una semana puede convertirse en suscripción.

### Producto

- definir roles: cliente, cliente de prueba, entrenador, gimnasio, soporte y administrador;
- definir estados del pedido y sus suscripciones;
- definir validaciones de alergias;
- definir si las sustituciones afectan historial o precio;
- definir inventario y agotados;
- definir manejo de cambios después del corte;
- definir experiencia de reintento y recuperación de pago.

### Técnico

- confirmar si el sitio publicado debe conservarse como referencia visual;
- confirmar si se conservarán URLs;
- confirmar si habrá redirecciones;
- confirmar si se reutilizará contenido o datos existentes;
- confirmar si el login, checkout y colección pueden migrarse;
- definir la fuente de verdad de menú, sedes y productos;
- agregar pruebas antes de implementar reemplazos.

## 9. Preguntas abiertas para el equipo

1. ¿El objetivo es rediseñar el sitio actual, recrearlo en Next.js o integrar Next.js con Shopify?
2. ¿Qué módulos son prioridad para la primera entrega?
3. ¿Qué datos existen en una tienda Shopify o plataforma actual que deban migrarse?
4. ¿Qué usuarios son administrativos y qué puede editar cada rol?
5. ¿Cuál es el alcance geográfico exacto y cómo se valida la dirección?
6. ¿Puedo tener un menú de ejemplo para modelar platillos y alérgenos?
7. ¿Qué proveedores de pago y entrega están autorizados?
8. ¿Cuáles son las reglas definitivas de cortes, pausas, reembolsos y envases?
9. ¿Los entrenadores y gimnasios requieren perfiles con datos administrables?
10. ¿KFW es parte del mismo checkout o un módulo independiente?
11. ¿Qué métricas y eventos deben medirse?
12. ¿Qué marcas, activos y guías de diseño pueden reutilizarse?

## 10. Propuesta de primeras iteraciones

### Iteración 1: fundación

- reemplazar la plantilla por el layout e identidad de Kulinaria;
- crear rutas básicas de inicio, planes y pedido;
- definir tipografía, colores y componentes;
- documentar modelos y reglas de negocio;
- configurar variables de entorno y servicios.

### Iteración 2: alimentación y pedidos

- modelar planes, semanas y platillos;
- implementar selección de menú;
- implementar perfil de alergias y gustos;
- calcular diferencias de nivel;
- mostrar reglas de corte y saldo.

### Iteración 3: cuenta y cobro

- implementar autenticación;
- guardar pedidos y suscripciones;
- integrar pago;
- confirmar entrega o recogida;
- implementar estados de pedido.

### Iteración 4: ecosistema

- perfilar entrenadores;
- administrar gimnasios y sedes;
- integrar catálogo KFW;
- completar FAQ, contacto y legales.

## 11. Contacto público observado

- teléfono: +52 565 030 9656;
- correo: Equipo@kulinariamx.com;
- WhatsApp: https://api.whatsapp.com/send/?phone=525650309656&type=phone_number&app_absent=0;
- Instagram: https://www.instagram.com/kulinariamx;
- Instagram, WhatsApp y teléfono aparecen como canales visibles en el pie.

## 12. Dirección estratégica compartida por el equipo

El equipo recibió este proyecto para ofrecer una solución más enfocada a plataforma propia, dejando atrás Shopify como base de la experiencia. Las decisiones tecnológicas actuales son:

- Next.js para la aplicación y experiencia del cliente;
- Supabase PostgreSQL como base de datos;
- Prisma como ORM y herramienta de migraciones;
- posible WordPress para administrar y publicar productos;
- aprovechar aprendizajes y patrones del proyecto TheTrickest.

Next.js, Supabase PostgreSQL y Prisma son la arquitectura base acordada para continuar. La autenticación, pagos, correo, almacenamiento, hosting y uso de WordPress siguen pendientes. Ver [ARCHITECTURE.md](./ARCHITECTURE.md) para responsabilidades, límites y decisiones por resolver.

## 13. Estudio de TheTrickest y conclusiones

Se revisó localmente `C:\Users\User\trickest`. Es una aplicación Next.js 14 con TypeScript, PostgreSQL alojado en Supabase, Prisma como ORM y WooCommerce GraphQL para consultar productos externos. Incluye una plataforma social de skate, dashboards por rol, APIs, pedidos de productos, analítica e internacionalización.

### 13.1 Aprendizajes aplicables

- **Next.js App Router:** experiencia operativa con páginas, layouts, endpoints y dashboards dentro de una aplicación de producción.
- **PostgreSQL en Supabase:** el esquema Prisma apunta a PostgreSQL y el proyecto también usa Supabase para Storage y Realtime.
- **Validación y control de endpoints:** existen utilidades de validación de solicitudes, límites de tasa y respuestas API.
- **Separación de responsabilidades:** clientes externos, consultas GraphQL, tipos de productos, proveedores React y endpoints se encuentran en módulos distintos.
- **Integración de catálogo:** el adaptador WooCommerce consulta productos, imágenes, categorías, atributos y variaciones, y aplica caché.
- **Experiencia de compra:** hay patrones de carrito persistido en el navegador, drawer de checkout, captura de dirección, resumen y creación de una orden.
- **Interfaces con roles:** hay experiencia construyendo paneles para usuarios y administradores.
- **Prácticas auxiliares:** el repositorio tiene documentación de diseño, analítica, despliegue y algunas pruebas unitarias.

Referencias concretas para consultar cuando se diseñe la implementación:

- `C:\Users\User\trickest\README.md` — resumen de arquitectura e integraciones de TheTrickest.
- `C:\Users\User\trickest\src\lib\woocommerce\graphql-client.ts` — cliente externo con caché y consultas.
- `C:\Users\User\trickest\src\lib\woocommerce\queries.ts` — consultas para catálogo, categorías y variaciones.
- `C:\Users\User\trickest\src\lib\woocommerce\types.ts` — contratos tipados del catálogo.
- `C:\Users\User\trickest\src\components\providers\CartProvider.tsx` — estado y persistencia de carrito.
- `C:\Users\User\trickest\src\components\orbital\CheckoutDrawer.tsx` — formulario y experiencia de checkout.
- `C:\Users\User\trickest\src\app\api\orders\route.ts` — endpoints de consulta y creación de pedidos.
- `C:\Users\User\trickest\prisma\schema.prisma` — modelos de PostgreSQL del proyecto.
- `C:\Users\User\trickest\docs\DESIGN_SYSTEM.md` — documentación visual de Trickest.

### 13.2 Límites de la reutilización

- **No trasladar su identidad visual tal cual.** Trickest usa una estética arcade, colores neón y patrones de gaming; Kulinaria necesita una identidad premium gastronómica, con base oscura cálida y acentos oro/ámbar y fuego.
- **No copiar el modelo de usuario ni el dominio.** Perfiles de skaters, jueces, equipos, rankings y desafíos no representan suscripciones, perfiles alimentarios ni entregas.
- **No asumir que su carrito es un checkout listo para producción.** El README describe pedidos gestionados manualmente por WhatsApp y dice que no hay pasarela de pago real.
- **No tomar Supabase Realtime como requisito.** Trickest lo emplea para notificaciones; Kulinaria debería añadirlo solo si existe una experiencia que requiera actualización en tiempo real.
- **No copiar la estrategia de autenticación sin adaptarla.** Trickest usa NextAuth; Kulinaria eligió Supabase Auth con Google OAuth, email/contraseña y magic link. Los correos de confirmación, magic link y recuperación requieren configurar SMTP.
- **No asumir que WooCommerce o WordPress serán la fuente de verdad de planes y comidas.** La integración encontrada solo demuestra consulta de catálogo WooCommerce; no implementa el ciclo de suscripción y selección semanal de Kulinaria.
- **No heredar dependencias o patrones por defecto.** Trickest usa Next.js 14, Tailwind 3, Prisma, NextAuth y una combinación de integraciones acumulada. El proyecto Kulinaria ya parte de Next.js 16 y Tailwind 4, por lo que las APIs, paquetes y estilos deben evaluarse para la versión destino.

Además, el flujo de pedidos de Trickest parece diseñado para productos físicos y tiene diferencias con el producto principal de Kulinaria: compras de varias semanas, menú recurrente, corte semanal, alergias, niveles y créditos. La interfaz puede inspirar formularios y estados, pero las reglas, el modelo y los cálculos deben diseñarse para Kulinaria.

## 14. Conclusiones de arquitectura para Kulinaria

### Conclusión 1: la plataforma debe centrarse en el ciclo de alimentación

El valor principal no es una tienda de productos, sino el ciclo de servicio:

1. cliente y perfil alimentario;
2. plan y presupuesto;
3. menú semanal disponible;
4. selección y personalización segura;
5. cierre del pedido;
6. pago;
7. preparación y entrega;
8. pausa, saldo e historial.

Este ciclo debe ser el núcleo del producto y de su modelo de datos. KFW, entrenadores y gimnasios son módulos complementarios.

### Conclusión 2: asignar una fuente de verdad por dominio

- **Supabase/PostgreSQL con Prisma:** fuente de verdad inicial para clientes, perfiles alimentarios, planes, semanas, platillos disponibles, selecciones, pedidos, pagos registrados, entregas, pausas y créditos.
- **WordPress/WooCommerce, si se elige:** contenido administrable y catálogo de productos físicos KFW; no duplicar ahí la lógica de suscripciones de comida sin una razón de negocio concreta.
- **Next.js:** interfaz, operaciones de servidor y lógica de aplicación del producto. Supabase Auth administra identidad y sesiones.

Si WordPress termina siendo solo CMS, no se debe asumir que WooCommerce es necesario. Si sí se requiere checkout de KFW, debe decidirse explícitamente cuál sistema es dueño del catálogo, el inventario, el precio y la orden comercial.

### Conclusión 3: Prisma como acceso de servidor a Supabase PostgreSQL

La decisión actual es usar Prisma desde el servidor de Next.js para acceder a Supabase PostgreSQL y gestionar migraciones, y Supabase Auth para identidad y sesiones. El navegador no se conecta directamente a la base de datos. Aún se debe definir:

- estrategia de autorización y roles;
- si se agrega RLS como defensa adicional y cómo se integra con el contexto de identidad de Prisma;
- conexiones separadas adecuadas para runtime y migraciones;
- qué datos pueden exponerse al navegador.

En TheTrickest, Supabase PostgreSQL se consulta principalmente mediante Prisma y la identidad se maneja con NextAuth. Es un precedente de despliegue, no una razón para replicar esa mezcla. Para Kulinaria conviene elegir un camino deliberado y evitar dos sistemas de identidad o dos capas de acceso a datos sin necesidad.

### Conclusión 4: separar plataforma propia de CMS e integraciones

Si WordPress se confirma, tratarlo como un sistema externo mediante un adaptador tipado y contratos claros. La aplicación debería poder mostrar productos aunque el origen del catálogo cambie; las reglas de planes y menú deben permanecer independientes.

El cliente WooCommerce de TheTrickest es una referencia útil para consultas, tipos, variaciones y caché. No constituye por sí mismo una integración completa de inventario, pago, envío o conciliación para producción.

### Conclusión 5: diseñar primero reglas que afectan dinero y seguridad alimentaria

Antes de ampliar el frontend, hay que especificar y probar:

- cálculo del presupuesto incluido y diferencias de nivel;
- disponibilidad y reemplazo de comidas;
- alergias y exclusiones;
- zona y elegibilidad de entrega;
- fecha/hora de cierre y zona horaria;
- pagos duplicados o fallidos;
- cancelaciones, pausas, saldo a favor y reembolsos.

El servidor debe ser la autoridad para precios, elegibilidad, cantidades y estados de pedido; el navegador puede ayudar a presentar cálculos, pero no ser su fuente de verdad.

## 15. Siguiente paso recomendado

Continuar con la arquitectura base Next.js + Supabase PostgreSQL + Prisma y diseñar el primer recorrido vertical antes de ampliar funcionalidades:

1. Crear proyectos/entornos Supabase y decidir conexiones Prisma para runtime y migraciones.
2. Elegir proveedor de autenticación y definir roles/autorización.
3. Confirmar reglas operativas y comerciales, especialmente menú semanal, alergias, precios, pausas y saldo.
4. Diseñar el modelo inicial para usuario, perfil alimentario, platillo, menú semanal, plan, pedido, pago, entrega y crédito.
5. Definir si WordPress será CMS, WooCommerce o no formará parte del MVP; separar KFW si corresponde.
6. Acordar la transición desde Shopify y las redirecciones de URLs.
7. Extraer de TheTrickest patrones genéricos que pasen revisión de diseño y compatibilidad con Next.js 16; no copiar módulos completos.

La reutilización de TheTrickest debe optimizar tiempo y reducir riesgos técnicos, no hacer que Kulinaria adopte accidentalmente su arquitectura, UX o deuda histórica.

El detalle técnico de responsabilidades, seguridad, ambientes y pendientes está en [ARCHITECTURE.md](./ARCHITECTURE.md).

## 16. Línea gráfica propuesta a partir del tema publicado

Fuente inspeccionada: hoja de estilos del tema [kulinaria.css](https://kulinariamx.com/cdn/shop/t/10/assets/kulinaria.css?v=58504964731970516951795841095), fuentes de Google Fonts declaradas por el sitio y variantes de logo configuradas en `window.KULINARIA.logos`.

### 16.1 Logo y uso

El sitio publica un logotipo horizontal con símbolo Kulinaria y lettering, además de variantes de color para distintos fondos. Se encontraron estas variantes:

- **Fuego:** `https://kulinariamx.com/cdn/shop/t/10/assets/logo-fuego.webp` — versión de marca para el tema oscuro.
- **Tinta:** `https://kulinariamx.com/cdn/shop/t/10/assets/logo-black.webp` — versión oscura para fondos claros.
- **Crema:** `https://kulinariamx.com/cdn/shop/t/10/assets/logo-cream.webp` — versión clara para fondos oscuros.
- **Oro:** `https://kulinariamx.com/cdn/shop/t/10/assets/logo.webp` — variante metálica/dorada.
- **Favicon:** `https://kulinariamx.com/cdn/shop/t/10/assets/favicon.png`.

Recomendación de uso:

- usar el logo original, sin redibujarlo, recolorearlo arbitrariamente ni separar sus partes;
- elegir la variante con contraste suficiente para el fondo;
- reservar la versión oro para fondos oscuros o usos premium donde conserve legibilidad;
- no usar una captura del logo: en Next, usar el asset fuente entregado en `public/logo.PNG`, conservar su proporción y transparencia, y no separar símbolo y lettering;
- mantener espacio libre alrededor y evitar efectos, sombras o gradientes que no formen parte del archivo.

Las variantes de Shopify anteriores son referencias históricas; `public/logo.PNG` es el lockup usado actualmente en los encabezados de la página pública y “Mi semana”.

### 16.2 Paleta encontrada en el tema

Los siguientes valores están definidos directamente como variables CSS en el tema publicado:

| Rol | Token / valor | Aplicación sugerida |
|---|---|---|
| Fondo oscuro principal Fuego | `#0D0C0A` | Fondo de página oscuro |
| Superficie elevada Fuego | `#16130F` | Tarjetas, paneles y navegación |
| Fondo profundo Fuego | `#080706` | Hero, footer y contraste |
| Texto principal Fuego | `#F3EBD9` | Titulares y texto principal |
| Texto secundario Fuego | `#BDB29A` | Descripciones y contenido secundario |
| Oro/acento Fuego | `#E2C36B` | Links destacados, iconos y detalles |
| Oro claro | `#F3E2A6` | Hover, foco y acentos de alto contraste |
| Oro medio | `#D0A648` | Bordes y detalles metálicos |
| Ember/fuego | `#C2461F` | Acento cálido de acción, usado con moderación |
| Walnut oscuro | `#1A0F09` / `#2A180D` | Bloques cálidos y superficies temáticas |
| Crema | `#FBF8F1` / `#F3EDE0` | Fondos claros o piezas editoriales |
| Fondo claro Llama | `#F5F4EC` | Modo claro alternativo |
| Verde oliva Llama | `#4F6330` | Acento del tema claro alternativo |

La hoja define también una escala de oro (`#F6EBC3`, `#EDDB9B`, `#E2C36B`, `#D0A648`, `#BC8F2F`, `#97701F`, `#6B4F15`), tintas (`#050505` a `#9A9AA0`) y tonos madera (`#1A0F09` a `#82583A`).

**Contexto:** esta tabla registra los colores encontrados en el tema Shopify y no necesariamente representa la nueva dirección visual de la plataforma. Las referencias compartidas después proponen naranja fuego como acento principal, con una experiencia de producto clara y una presentación editorial oscura; ver la propuesta de la sección 16.6.

### 16.3 Tipografía

La configuración CSS del tema establece:

- **Playfair Display** como tipografía de display y encabezados. Se usa con titulares editoriales de peso regular y variaciones de peso para niveles menores.
- **Montserrat** como tipografía de cuerpo y etiquetas. Se usa en navegación, botones, texto funcional y controles, con pesos entre regular y bold.

Las fuentes cargadas en Google Fonts también incluyen Alegreya, Alegreya Sans y Kaushan Script, pero las variables globales principales asignan Playfair Display y Montserrat. No conviene convertir esas otras fuentes en parte del sistema sin una decisión explícita.

Uso recomendado:

- Playfair Display para titulares principales, frases de marca y encabezados editoriales;
- Montserrat para párrafos, precios, formularios, navegación, botones y etiquetas;
- limitar cursivas y mayúsculas decorativas; privilegiar jerarquía, espaciado y contraste;
- mantener tamaños fluidos y legibles en móvil.

### 16.4 Componentes y lenguaje visual

Rasgos observados que pueden orientar la implementación:

- composición editorial con titulares serif grandes y cuerpo sans-serif;
- fondos carbón, tinta y madera con texto crema;
- oro metálico aplicado como acento, no como relleno dominante;
- botones tipo píldora con mayúsculas y espaciado de letras moderado;
- líneas finas, brillos discretos y bordes cálidos;
- fotografía protagonista de alimentos, ingredientes y fuego;
- aire y márgenes amplios, superficies redondeadas y transiciones suaves;
- reservar texturas de grano, madera y foil para hero, banners o momentos de marca, evitando aplicarlas a cada tarjeta.

### 16.5 Tokens iniciales para traducir al proyecto

Propuesta semántica para cuando se implemente el tema en Next.js; los valores se deben contrastar visualmente con los assets y el equipo antes de tratarlos como definitivos:

```css
:root {
  --color-background: #0D0C0A;
  --color-surface: #16130F;
  --color-surface-deep: #080706;
  --color-foreground: #F3EBD9;
  --color-muted: #BDB29A;
  --color-brand: #E2C36B;
  --color-brand-strong: #D0A648;
  --color-ember: #C2461F;
  --font-display: "Playfair Display", Georgia, serif;
  --font-body: "Montserrat", system-ui, sans-serif;
}
```

Estos valores documentan la paleta Fuego encontrada en el tema Shopify y no son la propuesta vigente de color. La nueva dirección y sus tokens están en la sección 16.6.

### 16.6 Nueva dirección visual a partir de las referencias compartidas

Las imágenes aportadas muestran mockups de interfaz y marca, no una guía oficial ni archivos de color fuente. Se agruparon colores de píxeles de las capturas; el naranja aparece con mayor frecuencia cerca de `#F84800`, con variaciones como `#F84000` y `#F85000`. Los HEX siguientes son aproximaciones afectadas por antialiasing y composición, no valores de un manual oficial. La dirección visual aprobada para el hero suma superficies salvia y hueso al naranja existente. El acento naranja ya se aplica en el header, login y “Mi semana”; las superficies existentes de esas pantallas requieren una revisión visual aparte.

| Rol | Color propuesto | Uso |
|---|---|---|
| Salvia suave | `#C9D9C9` | Superficie editorial para el hero y contenido de nutrición. |
| Hueso | `#F5F2E8` | Tarjetas claras y superficies informativas dentro de composiciones editoriales. |
| Naranja fuego | `#F84800` | CTA del contenido, selección activa y énfasis puntual. |
| Naranja luminoso | `#F85800` | Variante para hover, foco y pequeños resaltados. |
| Carbón | `#080808` | Slides fotográficos, overlays y bloques editoriales oscuros; mantener el header claro. |
| Superficie oscura | `#181818` | Tarjetas de platillo, overlays y contenido sobre fotografía. |
| Blanco cálido | `#F8F8F8` | Fondo principal de la experiencia de selección. |
| Blanco | `#FFFFFF` | Tarjetas, controles y superficies elevadas en la experiencia clara. |
| Tinta | `#101010` | Texto principal sobre fondos claros y texto de CTA naranja. |
| Gris medio | `#77736F` | Texto secundario, metadatos y bordes, validando contraste según tamaño. |

#### Aplicación de la paleta

- **Producto / “Mi semana”:** usar lienzo blanco cálido, texto tinta y CTAs naranjas; reservar tarjetas oscuras para platillos y contenido fotográfico. La primera referencia combina una interfaz clara con controles y tarjetas de comida oscuras.
- **Marketing / marca:** alternar hero editorial salvia/hueso con slides fotográficos carbón; usar fotografía real de platillos y preparación. No convertir toda la experiencia en una pantalla negra.
- **Jerarquía:** el naranja es el único acento cromático de la nueva UI para CTA, estados activos y detalles; el oro queda fuera de esta paleta. Salvia y hueso son superficies, no acentos.
- **Tipografía:** conservar una sans serif legible y de peso alto para navegación, controles y titulares de producto; el logotipo puede mantener su tratamiento serif. No redibujar el logo desde estos mockups.
- **Formas y recursos:** botones redondeados, bordes discretos, diagonales naranjas y degradados solo en momentos de marca o CTA. Mantener el recurso de fuego fuera de cada tarjeta para evitar ruido.
- **Contenido:** tomar de la segunda imagen únicamente el lenguaje visual. Sus textos en inglés y su énfasis en gimnasio/rendimiento no son requisitos funcionales del producto de comidas.

Para CTAs naranjas, preferir texto oscuro como en las referencias. Si se requiere texto blanco, comprobar contraste y oscurecer el naranja cuando sea necesario. La paleta debe validarse con los assets oficiales y criterios de accesibilidad antes de reemplazar los tokens existentes.
