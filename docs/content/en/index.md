---
seo:
  title: DBCube - Modern Database Toolkit for JavaScript & TypeScript
  description: Powerful, lightweight ORM and query builder that combines JavaScript developer experience with Rust performance. Supporting MySQL, PostgreSQL, SQLite, and MongoDB with a unified API.
---

::u-page-hero
#title
The Modern Database Toolkit for JavaScript & TypeScript

#description
DBCube is a powerful, lightweight ORM and query builder that combines JavaScript developer experience with Rust performance. :br
Supporting MySQL, PostgreSQL, SQLite, and MongoDB with a unified API.

#links
  :::u-button
  ---
  color: neutral
  size: xl
  to: en/getting-started/introduction
  trailing-icon: i-lucide-arrow-right
  ---
  Get started
  :::

  :::u-button
  ---
  color: neutral
  icon: simple-icons-github
  size: xl
  to: https://github.com/Dbcube/query-builder
  variant: outline
  ---
  Star on GitHub
  :::

#headline
  :::u-button{size="sm" to="/en/getting-started/installation" variant="outline"}
  Version 1.1.65 →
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
    Powered by [Rust Engine]{.text-primary}
    
    #description
    Hybrid architecture combining JavaScript developer experience with Rust performance. Lightning-fast query execution with connection pooling and optimization.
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
    Visual [Schema Definition]{.text-primary}
    
    #description
    Beautiful .cube files for defining database schemas, relationships, and triggers. Complete with VS Code extension for syntax highlighting, validation, and IntelliSense support.
    ::::
  
    ::::u-page-card
    ---
    spotlight: true
    class: col-span-2
    target: _blank
    ---
      :::::tabs
        ::::::tabs-item{.mt-5 icon="i-lucide-eye" label="Query Builder"}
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
        label: Schema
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
    Fluent API with [Type Safety]{.text-primary}
    
    #description
    Modern query builder with full TypeScript support. Write clean, readable database queries with intelligent auto-completion and compile-time validation.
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
    Multi-Database [Configuration]{.text-primary}
    
    #description
    Single configuration for MySQL, PostgreSQL, SQLite, and MongoDB. Switch between databases without changing your application code.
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
    [CLI Tools]{.text-primary} included
    
    #description
    Powerful command-line interface for database management, schema migrations, data seeding, and development workflows.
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
    Complete [Developer Experience]{.text-primary}
    
    #description
    VS Code extension with syntax highlighting, comprehensive documentation, examples, and community support for productive database development.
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
    Built for [Performance]{.text-primary}
    
    #description
    Rust-powered query engine delivers exceptional performance while maintaining JavaScript simplicity. Connection pooling, query optimization, and efficient data handling included.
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
    [Open Source]{.text-primary} & Community
    
    #description
    MIT licensed and community-driven. Contribute, report issues, and help shape the future of database development.
    ::::
  :::
::