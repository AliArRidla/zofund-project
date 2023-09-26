/* eslint-disable quote-props */
/* eslint-disable global-require */
/* eslint-disable import/no-extraneous-dependencies */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,jsx,ts,tsx}',
    './src/templates/**/*.{js,jsx,ts,tsx}',
    './src/components/**/*.{js,jsx,ts,tsx}',
  ],
  purge: {
    // content: [
    //   './src/**/*.html',
    //   './src/**/*.{js,jsx,ts,tsx}',
    //   './src/**/*.{js,jsx,ts,tsx}',
    //   './src/**/*.{js,jsx,ts,tsx}',
    // ],
    safelist: [
      {
        pattern: /bg-(primary|secondary|muted)/,
        variants: ['hover'],
      },
      {
        pattern: /bg-(primary|secondary|muted)-(DEFAULT|light|darker|text|lightest|product)/,
        variants: ['hover'],
      },
      {
        pattern: /text-(primary|secondary|muted)-(DEFAULT|light|darker|text|lightest|product)/,
        variants: ['hover'],
      },
      {
        pattern: /text-(primary|secondary|muted)-(DEFAULT|light|darker|text|lightest|product)/,
        variants: ['hover'],
      },
    ],
  },
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '976px',
      xl: '1440px',
    },
    fontFamily: {
      'inter': ['Inter', 'sans-serif'],
      'canela': ['Canela Trial', ' serif'],
      'canelaLight': ['Canela Trial light', ' serif'],
    },
    extend: {
      fontSize: {
        base: '0.938',
        '45xl': ['42px', { lineHeight: '50px', letterSpacing: '-0.02em', fontWeight: 300 }],
        xl: '19px',
      },
      spacing: {
        128: '32rem',
        144: '36rem',
      },
      borderRadius: {
        DEFAULT: '2px',
      },
      colors: {
        rose: '#B72927',
        primary: {
          DEFAULT: '#274461',
          text: '#FFFFFF',
          lightest: '#CEDAEA',
        },
        secondary: {
          DEFAULT: '#A38A68',
          text: '#FFFFFF',
          lighter: 'rgba(163, 138, 104, 0.2)',
          lightest: 'rgba(163, 138, 104, 0.75)',
        },
        text: {
          DEFAULT: '#33404E',
          lightest: '#DCDCDC',
          primary: '#454545',
        },
        border: {
          DEFAULT: '#C0C0C0',
        },
        muted: {
          DEFAULT: '#8e8e8e',
          light: '#F8F8F8',
          darker: '#D1D5DB',
          text: '#454545',
          lightest: '#C0C0C0',
          medium: '#dcdcdc',
          tag: '#a1a1a1',
          product: '#EBEBEB',
        },
        chartOne: '#DBDBCD',
        chartTwo: '#94C4D2',
        chartThree: '#0086BB',
        chartFour: '#00427E',
        chartFive: '#001B46',
        chartSix: '#77BFBB',
        chartSeven: '#CCDCDB',
        chartEight: '#DAC1A2',
        chartNine: '#E3B172',
        chartTen: '#EDC68D',
        chartEleven: '#A38A68',
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            maxWidth: '770px',
            margin: '0 auto',
            width: '100%',
            color: theme('colors.gray.700'),
            h1: {
              color: theme('colors.primary'),
              fontFamily: 'Canela Trial light',
              fontStyle: 'normal',
              fontWeight: 400,
              fontSize: '42px',
              lineHeight: '50px',
              textTransform: 'capitalize',
            },
            h2: {
              color: theme('colors.primary'),
              fontFamily: 'Canela Trial light',
              fontStyle: 'normal',
              fontWeight: 400,
              fontSize: '45px',
              lineHeight: '49px',
              textTransform: 'capitalize',
            },
            h3: {
              color: theme('colors.primary'),
              fontFamily: 'Canela Trial light',
              fontSize: '1.3rem',
              fontWeight: 400,
            },
            h4: {
              color: theme('colors.primary'),
              fontFamily: 'Canela Trial light',
              fontSize: '24px',
              lineHeight: '32px',
              fontWeight: 400,
            },
            strong: {
              color: theme('colors.gray.800'),
            },
            a: {
              color: theme('colors.green.500'),
              '&:hover': {
                color: theme('colors.green.600'),
              },
            },
            li: {
              color: '#454545',
            },
          },
        },
      }),
    },
  },
  corePlugins: {
    aspectRatio: false,
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
  safelist: [
    {
      pattern: /(bg|text|border)-(rose|primary|secondary|muted|text|border)-(lightest)/,
      variants: ['hover'],
    },
    {
      pattern: /(bg|text|border)-chart(One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven)/,
      variants: ['hover'],
    },
  ],
}
