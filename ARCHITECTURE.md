# Arquitectura base de Kulinaria

> Decisión de trabajo acordada el 7 de diciembre de 2026: construir la plataforma con Next.js, Supabase PostgreSQL y Prisma. Este documento define la base técnica para comenzar; integraciones y reglas aún no aprobadas se mantienen como pendientes.

## 1. Decisiones actuales

| Área | Decisión de trabajo | Alcance |
|---|---|---|
| Aplicación | Next.js App Router y TypeScript | Una aplicación web para experiencia del cliente y, posteriormente, herramientas internas. |
| Base de datos | PostgreSQL administrado por Supabase | Fuente de verdad de los datos transaccionales de Kulinaria. |
| ORM y migraciones | Prisma 7 | Esquema tipado y migraciones versionadas junto al código. |
| Identidad y sesiones | Supabase Auth | Google OAuth, email/contraseña y magic link; Auth conserva identidad y sesión. |
| Forma de despliegue inicial | Propuesta: monolito modular | Mantener UI, lógica de aplicación e integraciones en una aplicación; evitar microservicios hasta que exista una necesidad concreta. |
| Prioridad del producto | Ciclo de alimentación semanal | Clientes, perfil alimentario, planes, menú, selecciones, pagos, entregas, pausas y saldo. |

Prisma se conectará a Supabase PostgreSQL desde el entorno de servidor. El navegador no tendrá acceso directo a la conexión de base de datos ni a credenciales privilegiadas.

## 2. Vista general

```text
Navegador
   │ HTTPS
   ▼
Next.js (App Router)
   ├── páginas y componentes de interfaz
   ├── operaciones de servidor y validación de entrada
   ├── reglas de negocio y autorización
   └── adaptadores externos (a definir)
          │
          ▼
       Prisma
          │ conexión de servidor
          ▼
Supabase PostgreSQL
```

Pagos, correo, entrega, almacenamiento de imágenes y CMS se conectarán como integraciones externas cuando se elijan. Ninguno se considera decidido por el hecho de usar Supabase.

## 3. Responsabilidades por capa

### Next.js

- Renderizar la experiencia pública y autenticada.
- Mantener en servidor las operaciones que consultan o modifican información protegida.
- Validar los datos recibidos y comprobar identidad, permisos y propiedad antes de cada operación.
- Orquestar los casos de uso sin convertir componentes de interfaz en fuente de verdad de precios o estados.
- Usar los patrones vigentes de Next.js instalado; confirmar la guía local antes de implementar cada patrón de servidor.

### Dominio y aplicación

Organizar la lógica por capacidades del producto, no por proveedores:

- clientes y perfiles alimentarios;
- planes y suscripciones;
- platillos y menús por semana;
- selección de comidas y cierre semanal;
- pagos y diferencias de nivel;
- preparación, entrega y recogida;
- pausas, saldo y envases;
- KFW y programas de referidos, en fases posteriores.

Las reglas de precio, elegibilidad, corte semanal, alergias y saldo deben vivir en operaciones verificables del servidor. La interfaz puede mostrar estimaciones, pero el servidor recalcula y valida antes de confirmar.

### Prisma y PostgreSQL

- Prisma será la capa de acceso tipada desde el servidor y la herramienta de migración del esquema.
- El esquema de base de datos y las migraciones vivirán en el repositorio y se revisarán como cambios de código.
- PostgreSQL almacenará la información relacional y transaccional del producto; usar transacciones para operaciones que deban cambiar varios registros de forma atómica.
- Definir índices, restricciones, claves foráneas y unicidad para reforzar integridad, además de las validaciones de aplicación.
- Mantener credenciales y URLs de conexión en variables de entorno gestionadas por cada entorno. No incluirlas en el código, logs ni bundles del navegador.
- Configurar conexiones de runtime y de migración según el modo de conexión disponible en Supabase y la versión de Prisma seleccionada. No asumir que una URL de pool es adecuada para ejecutar migraciones.
- Mantener una URL de pool para el runtime y una URL directa para migraciones; no exponer ninguna al navegador.

## 4. Límites de seguridad y datos

- Todo acceso con Prisma ocurre en servidor. No importar el cliente Prisma en componentes cliente ni exponer credenciales de base de datos.
- Aplicar autorización en cada operación: verificar usuario, rol y acceso al recurso concreto; no confiar en IDs enviados por el navegador.
- Mantener secretos separados por entorno y usar el mínimo privilegio compatible con la operación.
- Supabase Auth administra identidad y sesiones; la tabla `public.users` solo guarda el perfil de Kulinaria y usa el mismo UUID que `auth.users`.
- El acceso inicial contempla Google OAuth, email/contraseña, magic link y recuperación de contraseña. El envío de confirmaciones, enlaces y recuperación requiere SMTP personalizado antes de abrir el registro a clientes.
- La tabla `public.users` tiene RLS habilitado y una política de lectura del perfil propio. Las operaciones de servidor con Prisma deben seguir validando la sesión y la propiedad del recurso, porque Prisma usa una conexión privilegiada que no aplica automáticamente las políticas RLS por usuario.
- RLS puede evaluarse como defensa adicional, pero no se considerará automáticamente aplicada a consultas Prisma. Si se usa, comprobar cómo se establece la identidad de base de datos por solicitud y probar las políticas con el patrón de conexión real.
- Tratar alergias y restricciones alimentarias como información sensible: recopilar solo lo necesario, limitar acceso y evitar incluir esos datos en logs, analítica o mensajes de error.
- Las restricciones alimentarias no deben validarse solo en el cliente. Definir controles del lado de servidor y procesos operativos/cocina antes de publicar recomendaciones de seguridad.

## 5. Datos y responsabilidades de sistemas

### Fuente de verdad inicial

Supabase PostgreSQL, gestionado mediante Prisma, será la fuente de verdad propuesta para:

- perfiles de Kulinaria asociados al UUID de Supabase Auth; email, proveedor de identidad y sesiones permanecen en Supabase Auth;
- preferencias, restricciones y alergias;
- planes, ciclos, estados y renovaciones;
- platillos, ingredientes, alérgenos y disponibilidad por semana;
- selecciones, pedidos y cambios de estado;
- registros de pagos y referencias del proveedor;
- entregas/recogidas, pausas, créditos y movimientos de saldo.

Esto no implica guardar datos de tarjeta. Los pagos deberán delegarse a un proveedor y conservar solo identificadores, estados y datos permitidos para conciliación.

### Sistemas todavía no elegidos

- **Autenticación:** Supabase Auth con Google OAuth, email/contraseña y magic link. Configurar Google OAuth y un proveedor SMTP para confirmación, magic link y recuperación por email.
- **CMS y catálogo KFW:** WordPress/WooCommerce sigue siendo opcional. Si se incorpora, definir un adaptador tipado y dejar explícito qué sistema es dueño de contenido, precio, inventario y órdenes.
- **Pagos:** proveedor, webhooks, idempotencia, reembolsos y conciliación pendientes.
- **Correo y notificaciones:** proveedor y mensajes transaccionales pendientes.
- **Imágenes y archivos:** Supabase Storage, CDN u otro proveedor pendiente.
- **Entrega y operación:** integración externa o gestión interna pendiente.
- **Analítica y hosting:** por decidir.

Shopify queda como referencia del contenido y comportamiento actuales durante el diseño. No debe seguir siendo fuente operativa de la plataforma nueva salvo que se acuerde explícitamente una coexistencia temporal.

## 6. Modelo de dominio inicial

El esquema concreto se diseñará con el negocio, pero debe poder representar al menos:

1. **Cliente y perfil alimentario:** preferencias, alergias y datos de entrega.
2. **Plan y ciclo:** duración, presupuesto, fechas, estado y renovaciones.
3. **Platillo y menú semanal:** información editorial/nutricional y disponibilidad asociada a una semana.
4. **Selección semanal:** comidas elegidas por cliente, notas válidas, precio y estado de confirmación.
5. **Pedido:** importe base, diferencias, pago y estados de preparación/entrega.
6. **Saldo y pausas:** movimientos auditables, motivo, fecha efectiva y vencimiento definido.
7. **Pagos:** proveedor, referencia externa, importe, moneda y estado; nunca almacenar datos sensibles de tarjeta.

Cada entidad debe tener estados y transiciones acordados. Los precios deben conservar una instantánea en el pedido confirmado, para que un cambio futuro del catálogo no reescriba una compra pasada.

## 7. Organización del código

La estructura inicial debe seguir las convenciones del repositorio y evitar abstracciones prematuras. Como guía lógica:

```text
app/                    Rutas, layouts y UI de Next.js
src/
  features/              Capacidades de negocio y validaciones
  server/
    db/                  Cliente Prisma y acceso de servidor
    integrations/        Adaptadores externos
prisma/
  schema.prisma          Modelo de datos
  migrations/            Historial versionado del esquema
```

Si el repositorio mantiene `app/` en la raíz, no es necesario moverlo solo para ajustarse a este esquema. Antes de crear archivos o elegir APIs concretas, consultar las guías de Next.js incluidas en la versión instalada.

## 8. Entornos y cambios de esquema

- **Local:** PostgreSQL de desarrollo en Supabase u otra instancia aislada; secretos en un archivo local ignorado por Git.
- **Pruebas/preview:** base separada de producción, con datos ficticios.
- **Producción:** credenciales protegidas por el proveedor de despliegue y acceso limitado.
- Aplicar migraciones de forma explícita y controlada; no cambiar el esquema de producción manualmente sin reflejarlo en Prisma.
- No copiar datos reales de clientes a desarrollo o pruebas.
- Definir respaldo y recuperación con las capacidades disponibles en Supabase antes de operar pedidos reales.

Prisma 7 está instalado. `DATABASE_URL` se reserva para el runtime con pool de conexiones y `DIRECT_URL` para migraciones; ambas se configuran localmente a partir de `.env.example`.

## 9. Estrategia inicial de pruebas

- Unit tests para reglas de negocio con impacto en dinero, cierres semanales, alergias y saldo.
- Pruebas de integración para operaciones de servidor contra una base aislada y migraciones aplicadas.
- Pruebas de autorización: usuario propio, acceso cruzado denegado y roles autorizados.
- Validar cálculos de importes en servidor e idempotencia antes de integrar pagos.
- No usar datos de clientes ni secretos de producción en pruebas.

## 10. Pendientes antes de una primera funcionalidad con datos

1. Configurar los proyectos/entornos Supabase y las conexiones locales para runtime y migraciones.
2. Implementar Supabase Auth con Google OAuth, email/contraseña y magic link; validar las sesiones en las operaciones de servidor.
3. Definir roles y autorización para las capacidades de la plataforma, además de las políticas RLS iniciales.
4. Aprobar las reglas del ciclo semanal, incluyendo los valores comerciales contradictorios registrados en [SHOPIFY_CONTENT_INVENTORY.md](./SHOPIFY_CONTENT_INVENTORY.md).
5. Elegir pagos, correo y almacenamiento antes de implementar sus integraciones.
6. Confirmar WordPress/WooCommerce o mantener catálogo inicial en la plataforma propia.

La primera implementación de datos comienza con `public.users`, enlazada por UUID a `auth.users` y creada mediante un trigger al registrarse. Las migraciones se aplican solo después de configurar las URLs de conexión del entorno Supabase correcto. Después, implementar menú y selecciones con validación de esquema, autorización y pruebas antes de añadir checkout o renovación automática.

## Referencias internas

- [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md): contexto de negocio, decisiones estratégicas y estado del proyecto.
- [SHOPIFY_CONTENT_INVENTORY.md](./SHOPIFY_CONTENT_INVENTORY.md): rutas, contenido publicado, precios y cuestiones por validar.
