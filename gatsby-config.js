require('dotenv').config({
  path: '.env',
})

/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-config/
 */

/**
 * @type {import('gatsby').GatsbyConfig}
 */
// import { useLocale } from '../../../hooks/use-locale'
// import { useLocale } from '/src/hooks/use-locale'
// const { locale } = useLocale()

module.exports = {
  siteMetadata: {
    title: 'ZOAM Intl.',
    description: '',
    author: '@wecreate',
    siteUrl: 'https://zo-fund-wecreate.netlify.app',
  },
  plugins: [
    'gatsby-plugin-image',
    'gatsby-plugin-postcss',
    'gatsby-transformer-sharp',
    'gatsby-plugin-netlify',
    'gatsby-plugin-sharp',
    'gatsby-plugin-smoothscroll',
    // {
    //   resolve: 'gatsby-plugin-breakpoints',
    //   options: {
    //     queries: myCustomQueries,
    //   },
    // },
    {
      resolve: 'gatsby-plugin-layout',
      options: {
        component: `${__dirname}/src/components/layout/layout.js`,
      },
    },
    {
      resolve: 'gatsby-plugin-react-svg',
      options: {
        rule: {
          include: /icons/,
        },
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'images',
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'Zo asset management intl',
        short_name: 'Zo-Fund',
        start_url: '/',
        background_color: '#fff',
        // This will impact how browsers show your PWA/website
        // https://css-tricks.com/meta-theme-color-and-trickery/
        theme_color: '#274461',
        display: 'standalone',
        icon: 'src/images/fav-icon.png', // This path is relative to the root of the site.
      },
    },
    {
      resolve: 'gatsby-plugin-google-fonts',
      options: {
        fonts: [
          'Material+Symbols+Outlined\:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200',
        ],
        display: 'swap',
      },
    },
    {
      resolve: 'gatsby-plugin-htaccess',
      options: {
        DisallowSymLinks: true,
        custom: `
          RewriteEngine On

          # Redirect all requests to index.html except for existing files and directories
          RewriteCond %{REQUEST_FILENAME} !-f
          RewriteCond %{REQUEST_FILENAME} !-d
          RewriteRule ^.*$ /index.html [L,QSA]
        `
      }
    }
  ],
}
