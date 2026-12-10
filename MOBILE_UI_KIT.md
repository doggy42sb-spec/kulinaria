# Kit de componentes móvil — Kulinaria

> Propuesta de interfaz para la plataforma de clientes, derivada del benchmark de comida preparada, suscripción y guías de diseño accesible. No es una copia de marcas ni una implementación de producción. Revisar visualmente con el equipo antes de convertir estos patrones en componentes de código.

## Dirección de diseño

Diseñar una experiencia de producto móvil con la identidad de Kulinaria, no una landing encogida ni una imitación literal de una app nativa.

- **Cálida y premium:** naranja fuego, carbón y blanco cálido; el naranja concentra la energía de marca.
- **Superficies con intención:** el flujo de selección usa un lienzo claro, mientras las tarjetas de platillos pueden ser oscuras; los heroes editoriales sí pueden partir de carbón.
- **Orientada a tareas:** el cliente debe poder saber qué falta para terminar su semana sin buscar en varias secciones.
- **Fotografía primero:** la comida es el elemento principal de descubrimiento.
- **Operación transparente:** cortes, precio y compatibilidad se muestran antes de confirmar.
- **Mobile-first real:** controles cómodos al tacto, jerarquía vertical y acciones persistentes solo cuando ayudan.

La tipografía serif de marca puede usarse en títulos y momentos editoriales. Para controles, navegación, etiquetas, precios y estados, priorizar Montserrat y una jerarquía breve y legible.

## Header del sitio público

- En escritorio, colocar el logotipo a la izquierda, navegación centrada y una acción naranja a la derecha, integrado sobre el fondo claro del hero.
- Marcar la página o sección activa con una línea naranja fina, sin convertir toda la navegación en botones.
- En móvil y tablet, cambiar los enlaces por un menú hamburguesa accesible y mantener la acción principal dentro del panel.
- Usar texto oscuro y verificar que el logotipo conserve contraste sobre el fondo claro.

## Hero carrusel

- Abrir con una composición editorial: copy alineado a la izquierda, collage de comida y cocina a la derecha, fondo salvia y texto tinta. En móvil, apilar copy y collage.
- Para slides con fotografía vertical de chef, usar una composición dividida en escritorio y apilar la imagen sobre el copy en móvil.
- Para nutrición, aprovechar el espacio negativo de la foto horizontal para ubicar el copy a la izquierda y al profesional a la derecha.
- Usar naranja fuego `#F84800` como único color de acción para CTA y estados activos; usar su variante luminosa `#F85800` para hover y foco. No usar oro en la nueva UI.
- Mantener cada slide como contenido independiente para poder incorporar copy e imágenes aprobados sin rehacer el layout.
- Mostrar flechas y un indicador para cambiar de slide; avanzar automáticamente cada 7 segundos cuando haya más de uno.
- Pausar el avance al pasar el cursor, enfocar el carrusel o dejar la pestaña; respetar `prefers-reduced-motion` y no mostrar controles inactivos si solo hay un slide.

## Carrusel de programas

- En escritorio, mostrar varias tarjetas oscuras en una fila con controles circulares de anterior/siguiente.
- En pantallas táctiles, conservar el desplazamiento horizontal y el ajuste por tarjeta; los controles también deben funcionar con teclado.
- Mantener íconos lineales naranjas, títulos cortos en mayúsculas y descripciones legibles. Las tarjetas informativas no deben aparentar ser enlaces si aún no tienen un destino.

## Componentes priorizados

| Prioridad | Componente | Referente/patrón | Adaptación Kulinaria |
|---|---|---|---|
| P0 | App shell de cliente | Navegación inferior de apps de suscripción | Cuatro destinos: Inicio, Menú, Mi semana y Cuenta. Solo dentro del área de cliente; la página pública conserva su header editorial. |
| P0 | Tarjeta “Tu semana” | Flujo semanal de CookUnity, HelloFresh y Territory | Semana activa, corte del sábado, progreso de selección, estado y una acción principal contextual. |
| P0 | Tarjeta de platillo | Descubrimiento por menú de CookUnity y filtros de Territory | Foto, nombre, breve descripción, nivel/precio y acción de selección claramente separada de abrir detalles. |
| P0 | Resumen fijo de selección | Constructor de caja/menú semanal | Progreso `n de 5`, total o diferencia estimada y CTA. Se muestra mientras sea útil y nunca tapa contenido. |
| P1 | Filtros en chips | Filtros por metas y categorías | Categorías y preferencias activables; las alergias deben tener controles explícitos y no compartir el mismo tratamiento visual que un filtro casual. |
| P1 | Detalle de platillo | Ficha con información completa | Ingredientes, alérgenos/trazas, nutrición, porción y personalizaciones; hoja inferior en móvil solo para información secundaria y si resulta accesible. |
| P1 | Selector de plan | Configuración guiada de bistroMD | Comparar prueba y bloque con número de comidas, precio total, renovación y condiciones; no mostrar opciones ambiguas o precios contradictorios. |
| P1 | Estado de entrega | Seguimiento mencionado por Territory y Factor | Fecha, dirección/sede, estado operativo y canal de ayuda. Mostrar información útil, no un mapa decorativo si no hay tracking real. |
| P2 | Gestión de pausa y saldo | Gestión de suscripción de Factor/Home Chef y saldo de Manzana Verde | Acción desde Cuenta/Mi semana, con ventana límite, efecto, saldo y confirmación explícitos. |
| P2 | Selección asistida | Elección propia o selección del chef en Trifecta | Ofrecer completar la semana como alternativa voluntaria y explicar criterios; nunca insinuar que reemplaza controles de cocina para alergias. |

## Especificación visual y funcional

### 1. App shell del cliente

- Header compacto con marca, contexto de pantalla y acceso a cuenta/ayuda.
- Barra inferior con cuatro destinos etiquetados e iconos sencillos: Inicio, Menú, Mi semana, Cuenta.
- Marcar el destino actual con icono, texto y estado semántico; no depender únicamente del color.
- Considerar el área segura inferior de iOS/Android y reservar espacio para que la barra no tape formularios ni acciones.
- En escritorio, convertir la navegación en una barra superior y el resumen de selección en un panel lateral; no estirar la barra móvil a todo el ancho como menú de desktop.
- En tablet y escritorio, ampliar el contenedor y usar una cuadrícula de platillos de dos o tres columnas según el espacio disponible, manteniendo las tarjetas y controles legibles.

### 2. Tarjeta “Tu semana”

Orden recomendado de lectura:

1. etiqueta de contexto: `Semana del 14 al 18 de diciembre`;
2. estado: `Selección abierta`;
3. acción/fecha límite: `Confirma antes del sábado · 10:00 AM`;
4. progreso: `3 de 5 comidas`;
5. acción principal: `Continuar eligiendo` o `Revisar mi selección`.

Estados mínimos: selección pendiente, completa, cerrada, pedido confirmado, semana pausada y sin plan activo. El CTA y el texto cambian según el estado; no mostrar countdowns falsos ni fechas sin zona horaria definida.

### 3. Tarjeta de platillo

- Foto horizontal o cuadrada consistente dentro de un listado de una columna.
- Nombre visible en dos líneas como máximo en resumen; descripción breve opcional.
- Nivel, precio y macro/dato nutricional solo cuando existan datos verificados.
- Acción `Agregar`/`Quitar` grande, con estado accesible; el resto de la tarjeta abre detalles.
- Alergias: presentar aviso textual claro con motivo y acción; no usar solo rojo/verde, emoji o tooltip.
- Disponibilidad: distinguir `Disponible`, `Próximamente` y `Agotado`; “próximamente” no debe parecer seleccionable.

### 4. Filtros de menú

- Chips horizontales desplazables para categoría, preferencia o nivel cuando las opciones sean pocas.
- Indicar filtro activo con texto/icono y estado seleccionado accesible.
- Mantener una acción `Limpiar` cuando haya filtros activos.
- Evitar presentar una dieta como garantía médica. Las alergias viven en el perfil y requieren reglas de seguridad independientes de filtros comerciales.

### 5. Resumen fijo inferior

- En selección, mostrar `3/5 comidas`, diferencia/importe estimado y botón `Revisar semana`.
- Usar una única acción principal; evitar dos botones primarios compitiendo.
- Ocultarlo en pantallas donde no aplique, como detalle completo de alergias o cuenta.
- Añadir espacio inferior equivalente al componente más safe-area para no cubrir el último elemento.
- Mantener el importe final y las condiciones visibles en el paso de confirmación; un resumen compacto no reemplaza el desglose.

### 6. Detalle del platillo

En móvil puede abrir como pantalla dedicada para tareas importantes o como hoja inferior para consulta breve. Contenido en este orden:

1. nombre, foto y nivel;
2. descripción y tamaño/porción;
3. ingredientes;
4. alérgenos y advertencia de trazas;
5. nutrición, unidad y fuente si aplica;
6. personalizaciones permitidas;
7. precio y acción de agregar/quitar.

Si la hoja inferior no permite navegación por teclado/lector de pantalla, scroll interno claro o botón de cierre accesible, usar una página normal en vez de forzar el patrón.

### 7. Plan y confirmación

El selector debe comparar pocas opciones con precio total y condiciones equivalentes. Antes de confirmar, resumir:

- plan y semana/ciclo;
- comidas seleccionadas y nivel por comida;
- presupuesto incluido y diferencia a pagar;
- zona/dirección o sede de entrega;
- fecha de entrega y corte;
- regla de selección automática, pausa y renovación aplicable.

No usar precio “desde” como única referencia en el momento de pago. Resolver primero los valores contradictorios documentados en el [inventario Shopify](./SHOPIFY_CONTENT_INVENTORY.md).

## Tokens iniciales de interfaz

Propuesta visual derivada de los mockups compartidos; los HEX son aproximados y deben validarse con los assets oficiales y el prototipo antes de fijarlos. La paleta anterior de oro documentada en el [contexto del proyecto](./PROJECT_CONTEXT.md) corresponde al tema Shopify observado.

| Token | Valor inicial | Uso |
|---|---|---|
| Fondo de producto | `#F8F8F8` | Canvas principal de selección. |
| Superficie primaria | `#FFFFFF` | Tarjetas de contenido y controles. |
| Superficie de platillo | `#181818` | Tarjetas oscuras con fotografía de comida. |
| Fondo editorial | `#080808` | Hero y bloques de marca, no toda la aplicación. |
| Texto principal | `#101010` | Titulares y contenido sobre fondos claros. |
| Texto secundario | `#77736F` | Ayuda y metadatos; verificar contraste para tamaños pequeños. |
| Acción principal | `#F84800` | CTA y selección activa; preferir texto oscuro encima. |
| Borde | `rgba(25, 24, 23, 0.16)` | Separación discreta sobre fondos claros. |
| Radio de control | `12–16 px` (propuesta) | Campos y botones; evitar hacer cada superficie una píldora. |
| Radio de tarjeta | `16–20 px` (propuesta) | Tarjetas de producto e información. |
| Área interactiva | `48 × 48 CSS px` recomendada | Botones, iconos, filtros y elementos de navegación táctiles. |
| Separación entre controles | `8 px` o más | Reducir toques accidentales. |

No asignar significado operativo a un color por sí solo. Añadir icono/etiqueta, texto de estado, foco visible y estados disabled/pressed. Los valores propuestos de radio/superficie son una dirección estética, no requisitos de una guía externa.

## Qué adoptar y qué evitar

### Adoptar

- zona/cobertura antes de invertir tiempo en el registro;
- selección de menú basada en una semana concreta;
- avance persistente y acción contextual;
- filtros rápidos con información útil sin abrir cada ficha;
- estado de suscripción y próxima entrega accesibles en pocos toques;
- panel inferior resumido que acompaña una tarea de selección;
- estados vacíos que expliquen el siguiente paso.

### Evitar

- copiar colores, iconografía, composición o microcopy de marcas competidoras;
- una navegación inferior en toda página pública/marketing;
- colocar una barra fija sobre inputs, precios o las últimas tarjetas;
- exceso de chips, carruseles automáticos y scroll horizontal sin indicar que hay contenido;
- esconder la acción de añadir dentro de una zona clicable que también abre detalle;
- usar color, texto de hover o tooltip como único indicador de alergia o estado;
- imitar un dashboard con estadísticas que no ayuden a completar una acción;
- declarar filtros o recomendaciones como garantía de seguridad alimentaria.

## Guía de interacción y accesibilidad

- Aplicar un mínimo recomendado de **48 × 48 CSS px** a controles táctiles principales, con al menos **8 px** entre objetivos próximos. El área visual del icono puede ser menor si el hit area incluye padding.
- Mantener foco visible, labels asociados y nombres accesibles para botones con icono.
- No depender de hover; todo debe funcionar con tacto, teclado y lector de pantalla.
- Respetar `prefers-reduced-motion` y evitar animaciones que compitan con el contenido.
- Usar contraste suficiente para texto pequeño, estados deshabilitados y CTA; validar una vez definidos los tonos y el fondo finales.
- Para un resumen inferior fijo, asegurar que el usuario puede llegar al contenido que queda detrás y que el zoom no hace perder el botón.

## Primer prototipo que conviene validar

Una pantalla “Mi semana” móvil con:

- semana y fecha de corte;
- progreso `3/5`;
- filtros de categoría;
- tres tarjetas de platillo con estados distintos;
- resumen fijo con importe estimado;
- barra inferior de cuatro secciones.

Evaluar con el equipo si, en menos de unos segundos, se entiende qué falta, cuánto podría costar y cómo evitar un platillo no apto. Los precios y textos deben usar datos ficticios claramente marcados hasta validar las reglas comerciales y de alergias.

## Fuentes

- [Benchmark de plataformas y tendencias](./PLATFORM_UX_BENCHMARK.md).
- [Identidad visual y contexto del proyecto](./PROJECT_CONTEXT.md).
- [Inventario público Shopify y asuntos por validar](./SHOPIFY_CONTENT_INVENTORY.md).
- [Material Design 3: navigation bar](https://m3.material.io/components/navigation-bar/guidelines) — navegación para cambiar de vista en pantallas pequeñas.
- [Material Design 3: cards](https://m3.material.io/components/cards/guidelines) — tarjetas como agrupación de contenido y acciones de un tema.
- [Material Design 3: chips](https://m3.material.io/components/chips/guidelines) — selección, filtros y sugerencias.
- [Material Design 3: bottom sheets](https://m3.material.io/components/bottom-sheets/guidelines) — contenido secundario anclado al borde inferior.
- [web.dev: Accessible tap targets](https://web.dev/articles/accessible-tap-targets) — recomienda objetivos táctiles de alrededor de 48 píxeles independientes y 8 píxeles de separación.
