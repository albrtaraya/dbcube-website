export default defineAppConfig({
  docus: {
    title: 'DBCube Documentation',
    description: 'The modern database toolkit for JavaScript & TypeScript',
    image: '/cover.jpg',
    socials: {
      github: 'Dbcube/query-builder',
    },
    github: {
      dir: 'docs/content',
      branch: 'main',
      repo: 'query-builder',
      owner: 'Dbcube',
      edit: true,
    },
    aside: {
      level: 0,
      collapsed: false,
      exclude: []
    },
    main: {
      padded: true,
      fluid: true
    },
    header: {
      logo: true,
      showLinkIcon: true,
      exclude: [],
      fluid: true
    },
    footer: {
      credits: {
        icon: 'IconDocus',
        text: 'Powered by DBCube',
        href: 'https://github.com/Dbcube/query-builder'
      }
    }
  },
  ui: {
    primary: 'blue',
    gray: 'slate',
    colors: {
      primary: {
        50: '#eff6ff',
        100: '#dbeafe',
        200: '#bfdbfe',
        300: '#93c5fd',
        400: '#60a5fa',
        500: '#3b82f6',
        600: '#2563eb',
        700: '#1d4ed8',
        800: '#1e40af',
        900: '#1e3a8a'
      }
    }
  }
})