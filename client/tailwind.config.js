/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Brand typefaces. The logo itself is set in Roundex (a commercial font,
      // used only inside the logo artwork); Nunito echoes its rounded forms for
      // headings, Nunito Sans carries body text. Existing `font-serif` headings
      // map to the display face so pages need no edits.
      fontFamily: {
        sans: ['"Nunito Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Melio Bay brand orange (#F59729) replaces Tailwind's orange, so every
        // existing orange-* class follows the brand.
        orange: {
          50: '#fef6ec',
          100: '#fde9d0',
          200: '#fbd3a1',
          300: '#f9bc70',
          400: '#f7a94b',
          500: '#f59729',
          // 600+ are text shades: dark enough to read on cream (600 is about 4.8:1).
          600: '#a9590c',
          700: '#8c4c0f',
          800: '#6f3d10',
          900: '#55300d',
          950: '#3d200a',
        },
        maroon: {
          DEFAULT: '#680f16',
          50: '#fbeeef',
          100: '#f3d4d6',
          600: '#8a1a23',
          700: '#680f16',
          800: '#4f0b11',
          900: '#36070b',
        },
        // Warm greys in place of Tailwind's cold zinc, so older dark surfaces
        // match the brand's warm near-black (950 = #15100f).
        zinc: {
          50: '#faf8f6',
          100: '#f2eeea',
          200: '#e4ddd6',
          300: '#cfc5bc',
          400: '#a2958b',
          500: '#776a61',
          600: '#5a4f48',
          700: '#3f3632',
          800: '#2f2624',
          900: '#1d1716',
          950: '#15100f',
        },
        cream: '#f9f8f4',
        ink: '#15100f',
        // Melio brand orange. Prefer these tokens over raw orange-* / hex values
        // so the brand colour can change in one place.
        brand: {
          50: '#fef6ec',
          100: '#fde9d0',
          200: '#fbd3a1',
          300: '#f9bc70',
          400: '#f7a94b',
          500: '#f59729',
          600: '#dc7d12',
          700: '#b5620e',
          800: '#8c4c0f',
          900: '#6f3d10',
        },
        // `primary` was an unused blue; it now means the brand colour.
        primary: {
          50: '#fef6ec',
          100: '#fde9d0',
          500: '#f59729',
          600: '#dc7d12',
          700: '#b5620e',
        },
        // Neutral surfaces used by the staff app (light / dark).
        surface: {
          DEFAULT: '#f9f8f4',
          card: '#ffffff',
          dark: '#15100f',
          'dark-card': '#1d1716',
        },
      },
      keyframes: {
        'shiny-text': {
          '0%, 90%, 100%': {
            'background-position': 'calc(-100% - var(--shiny-width, 0px)) 0',
          },
          '30%, 60%': {
            'background-position': 'calc(100% + var(--shiny-width, 0px)) 0',
          },
        },
      },
      animation: {
        'shiny-text': 'shiny-text 8s infinite',
      },
    },
  },
  plugins: [],
}
