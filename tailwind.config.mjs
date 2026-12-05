import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  // The site is light only. Tailwind's default media mode turned on the learn
  // pages' dark: classes for visitors on a dark OS while the page stayed white.
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Inter Fallback', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'Inter Fallback', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Brand purple, taken from the 4 in the real logo (public/logo-w4t.png):
        // #6F2872 is the logo's own purple and sits at 700. 600 is the button and
        // link colour (7.1:1 on white), 500 the lighter accent (5.1:1).
        brand: {
          50:  '#faf5fa',
          100: '#f4e8f4',
          200: '#e8d0e9',
          300: '#d5abd7',
          400: '#bd7fc0',
          500: '#a04ea4',
          600: '#86388a',
          700: '#6f2872',
          800: '#5a2160',
          900: '#461b4b',
          950: '#2a0f2e',
        },
        accent: {
          50:  '#e5f7f7',
          100: '#bfeceb',
          200: '#7fd9d7',
          300: '#33bfbc',
          400: '#00a09d',
          500: '#008785',
          600: '#006e6c',
          700: '#005654',
          800: '#003e3d',
          900: '#002827',
        },
        // Ink, the navy of the W and T in the logo: #0B254D is 900, the dark
        // sections and body text. Greys below it carry the same blue cast so
        // text, borders and dark bands read as one family with the logo.
        ink: {
          50:  '#f5f7fb',
          100: '#e9eef6',
          200: '#d3dbe9',
          300: '#a9b6cd',
          400: '#7f90ae',
          500: '#5a6b8c',
          600: '#45567a',
          700: '#2f4064',
          800: '#1a2f55',
          900: '#0b254d',
          950: '#061936',
        },
      },
      maxWidth: {
        '8xl': '88rem',
      },
      // `prose-ink` is used by blog, guide and overlay bodies. Without this entry
      // the typography plugin fell back to its own gray scale, so long-form text
      // used a different grey from the rest of the site.
      typography: ({ theme }) => ({
        ink: {
          css: {
            '--tw-prose-body': theme('colors.ink.700'),
            '--tw-prose-headings': theme('colors.ink.900'),
            '--tw-prose-lead': theme('colors.ink.600'),
            '--tw-prose-links': theme('colors.brand.700'),
            '--tw-prose-bold': theme('colors.ink.900'),
            '--tw-prose-counters': theme('colors.ink.500'),
            '--tw-prose-bullets': theme('colors.brand.300'),
            '--tw-prose-hr': theme('colors.ink.100'),
            '--tw-prose-quotes': theme('colors.ink.900'),
            '--tw-prose-quote-borders': theme('colors.brand.200'),
            '--tw-prose-captions': theme('colors.ink.500'),
            '--tw-prose-code': theme('colors.ink.900'),
            '--tw-prose-pre-code': theme('colors.ink.100'),
            '--tw-prose-pre-bg': theme('colors.ink.950'),
            '--tw-prose-th-borders': theme('colors.ink.200'),
            '--tw-prose-td-borders': theme('colors.ink.100'),
            // Inline code as a tinted chip, without the plugin's literal
            // backticks. Blog and guides set this with prose-code:* utilities;
            // here it reaches every prose-ink body, the learn lessons included.
            code: {
              color: theme('colors.brand.700'),
              backgroundColor: theme('colors.brand.50'),
              padding: '0.125rem 0.3rem',
              borderRadius: '0.25rem',
              fontWeight: '600',
              // Long URLs and module paths in running text wrap instead of
              // pushing the column wider than a phone screen.
              overflowWrap: 'anywhere',
            },
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
            // Code inside a block keeps the block's own colours.
            'pre code': {
              color: 'inherit',
              backgroundColor: 'transparent',
              padding: '0',
              borderRadius: '0',
              fontWeight: 'inherit',
              overflowWrap: 'normal',
            },
            'a code': { color: 'inherit' },
          },
        },
      }),
      backgroundImage: {
        'odoo-gradient': 'linear-gradient(135deg, #6f2872 0%, #3a1640 100%)',
        'odoo-accent': 'linear-gradient(135deg, #00A09D 0%, #86388a 100%)',
      },
    },
  },
  plugins: [typography],
};
