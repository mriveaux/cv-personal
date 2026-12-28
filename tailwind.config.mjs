import colors from 'tailwindcss/colors';
import plugin from 'tailwindcss/plugin';

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

/** Builds a scale where 400 is the dark-theme accent and 600 the light-theme one. */
const scale = (c, strong) => ({
  50: c[50], 100: c[100], 200: c[200], 300: c[300], 400: c[300],
  500: c[strong - 100], 600: c[strong], 700: c[strong + 100],
  800: c[Math.min(strong + 100, 900)], 900: c[900], 950: c[950],
});

// `indigo` and `violet` in the markup are the accent and its gradient partner.
const PALETTES = {
  terracotta: [scale(colors.orange, 800)],
  teal: [scale(colors.teal, 700)],
  blue: [scale(colors.blue, 700)],
  indigo: [colors.indigo, colors.violet],
};

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');

const variables = ([accent, partner = accent]) =>
  Object.fromEntries(
    SHADES.flatMap((n) => [
      [`--accent-${n}`, channels(accent[n])],
      [`--accent2-${n}`, channels(partner[n])],
    ]),
  );

const themed = (name) =>
  Object.fromEntries(SHADES.map((n) => [n, `rgb(var(--${name}-${n}) / <alpha-value>)`]));

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts}'],
  darkMode: 'class',
  // Hover styles only on devices that can hover, so they never stick after a tap.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: { indigo: themed('accent'), violet: themed('accent2') },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ':root': variables(PALETTES.terracotta),
        ...Object.fromEntries(
          Object.entries(PALETTES).map(([id, palette]) => [`:root[data-palette='${id}']`, variables(palette)]),
        ),
      });
    }),
  ],
};
