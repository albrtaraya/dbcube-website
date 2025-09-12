---
seo:
  title: DBCube - Kit de Herramientas de Base de Datos Moderno para JavaScript y TypeScript
  description: ORM y constructor de consultas poderoso y ligero que combina la experiencia del desarrollador JavaScript con el rendimiento de Rust. Compatible con MySQL, PostgreSQL, SQLite y MongoDB con una API unificada.
---

::u-page-hero
#title
El Kit de Herramientas de Base de Datos Moderno para JavaScript y TypeScript

#description
DBCube es un ORM y constructor de consultas poderoso y ligero que combina la experiencia del desarrollador JavaScript con el rendimiento de Rust. :br
Compatible con MySQL, PostgreSQL, SQLite y MongoDB con una API unificada.

#links
  :::u-button
  ---
  color: neutral
  size: xl
  to: es/getting-started/introduction
  trailing-icon: i-lucide-arrow-right
  ---
  Comenzar
  :::

  :::u-button
  ---
  color: neutral
  icon: simple-icons-github
  size: xl
  to: https://github.com/Dbcube/query-builder
  variant: outline
  ---
  Star en GitHub
  :::

#headline
  :::u-button{size="sm" to="/es/getting-started/installation" variant="outline"}
  Versión 1.1.65 →
  :::
::

::u-page-section
  :::u-page-grid
    ::::u-page-card
    ---
    spotlight: true
    class: group col-span-2 lg:col-span-1
    target: _blank
    to: https://rust-lang.org
    ---
      :::::floating-nuxt
      :::::
    
    #title
    Impulsado por [Motor Rust]{.text-primary}
    
    #description
    Arquitectura híbrida que combina la experiencia del desarrollador JavaScript con el rendimiento de Rust. Ejecución de consultas ultrarrápida con pool de conexiones y optimización.
    ::::
  
    ::::u-page-card
    ---
    spotlight: true
    class: col-span-2
    target: _blank
    to: /guides/schemas
    ---
      :::::u-color-mode-image
      ---
      height: 320
      width: 859
      alt: Beautiful visual powered by UI Pro
      class: w-full h-80 object-cover rounded-lg
      dark: /landing/dark/templates-ui-pro.webp
      light: /landing/light/templates-ui-pro.webp
      ---
      :::::
    
    #title
    [Definición de Esquemas]{.text-primary} Visual
    
    #description
    Hermosos archivos .cube para definir esquemas de base de datos, relaciones y triggers. Completo con extensión VS Code para resaltado de sintaxis, validación y soporte IntelliSense.
    ::::
  
    ::::u-page-card
    ---
    spotlight: true
    class: col-span-2
    target: _blank
    ---
      :::::tabs
        ::::::tabs-item{.mt-5 icon="i-lucide-eye" label="Constructor de Consultas"}
          :::::::div{.flex.flex-col.gap-4}
            ::::::::note{.my-0}
            ```typescript
            const users = await db.table('users')
              .select(['id', 'name', 'email'])
              .where('active', true)
              .orderBy('created_at', 'desc')
              .limit(10)
              .get();
            ```
            ::::::::
          
            ::::::::tip{.my-0}
            ```typescript
            await db.table('posts')
              .join('users', 'posts.user_id', '=', 'users.id')
              .where('posts.status', 'published')
              .select(['posts.title', 'users.name'])
              .get();
            ```
            ::::::::
          
            ::::::::warning{.my-0}
            ```typescript
            await db.transaction(async (trx) => {
              const user = await trx.table('users').insert({...});
              await trx.table('profiles').insert({user_id: user.id});
            });
            ```
            ::::::::
          :::::::
        ::::::
      
        ::::::tabs-item
        ---
        class: mt-5 mb-2 text-xs overflow-x-auto
        icon: i-lucide-code
        label: Esquema
        ---
        ```cube
        @database("myapp");
        
        @columns({
          id: {
            type: "int";
            options: ["primary", "autoincrement"];
          };
          name: {
            type: "varchar";
            length: "255";
            options: ["not null"];
          };
          email: {
            type: "varchar";
            length: "255";
            options: ["not null", "unique"];
          };
        });
        ```
        ::::::
      :::::
    
    #title
    API Fluida con [Seguridad de Tipos]{.text-primary}
    
    #description
    Constructor de consultas moderno con soporte completo de TypeScript. Escribe consultas de base de datos limpias y legibles con auto-completado inteligente y validación en tiempo de compilación.
    ::::
  
    ::::u-page-card
    ---
    spotlight: true
    class: col-span-2 md:col-span-1
    target: _blank
    ---
      :::::div{.bg-elevated.rounded-lg.p-3.overflow-x-auto}
      ```ts [dbcube.config.js]
      module.exports = (dbcube) => {
        dbcube.addDatabase({
          name: 'myapp',
          engine: 'mysql',
          host: 'localhost',
          database: 'myapp_db',
          username: 'root',
          password: 'password'
        });
      };
      ```
      :::::
    
    #title
    [Configuración]{.text-primary} Multi-Base de Datos
    
    #description
    Configuración única para MySQL, PostgreSQL, SQLite y MongoDB. Cambia entre bases de datos sin modificar el código de tu aplicación.
    ::::
  
    ::::u-page-card
    ---
    spotlight: true
    class: col-span-2 md:col-span-1 min-h-[450px]
    target: _blank
    ---
      :::::color-mode-switch
      :::::
    
    #title
    [Herramientas CLI]{.text-primary} incluidas
    
    #description
    Potente interfaz de línea de comandos para gestión de base de datos, migraciones de esquemas, seeding de datos y flujos de trabajo de desarrollo.
    ::::
  
    ::::u-page-card
    ---
    spotlight: true
    class: col-span-2
    target: _blank
    ---
      :::::u-color-mode-image
      ---
      height: 554
      width: 859
      alt: Built-in navigation and full-text search
      class: rounded-lg
      dark: /landing/dark/command-menu.png
      format: webp
      light: /landing/light/command-menu.png
      loading: lazy
      ---
      :::::
    
    #title
    [Experiencia de Desarrollador]{.text-primary} Completa
    
    #description
    Extensión VS Code con resaltado de sintaxis, documentación completa, ejemplos y soporte de la comunidad para desarrollo productivo de bases de datos.
    ::::
  
    ::::u-page-card
    ---
    spotlight: true
    class: col-span-2
    target: _blank
    ---
      :::::browser-frame
      :video{.rounded-md controls loop playsinline src="https://res.cloudinary.com/nuxt/video/upload/v1747230893/studio/wzt9zfmdvk7hgmdx3cnt.mp4"}
      :::::
    
    #title
    Construido para [Rendimiento]{.text-primary}
    
    #description
    Motor de consultas impulsado por Rust ofrece rendimiento excepcional manteniendo la simplicidad de JavaScript. Pool de conexiones, optimización de consultas y manejo eficiente de datos incluidos.
    ::::
  
    ::::u-page-card
    ---
    spotlight: true
    class: col-span-2 lg:col-span-1
    target: _blank
    to: https://github.com/Dbcube/query-builder
    ---
      :::::div{.flex-1.flex.items-center.justify-center}
        ::::::u-color-mode-image
        ---
        alt: Nuxt Image visual
        class: w-[30%] lg:w-[70%] my-12 lg:my-0
        dark: /landing/dark/nuxt-image.svg
        light: /landing/light/nuxt-image.svg
        ---
        ::::::
      :::::
    
    #title
    [Código Abierto]{.text-primary} y Comunidad
    
    #description
    Licencia MIT e impulsado por la comunidad. Contribuye, reporta problemas y ayuda a dar forma al futuro del desarrollo de bases de datos.
    ::::
  :::
::