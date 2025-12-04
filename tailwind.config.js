/** @type {import('tailwindcss').Config} */

// ✨ Neo-Brutalism Design System ✨
// Bold colors, high contrast, thick borders, playful shadows
const colors = {
  // Brand colors - Vibrant and energetic for motivation
  primary: {
    DEFAULT: 'hsl(280, 100%, 65%)',  // Electric purple
    light: 'hsl(285, 100%, 75%)',
    dark: 'hsl(275, 100%, 55%)',
  },
  secondary: {
    DEFAULT: 'hsl(45, 100%, 55%)',   // Bright yellow
    light: 'hsl(50, 100%, 65%)',
    dark: 'hsl(40, 100%, 45%)',
  },
  accent: {
    DEFAULT: 'hsl(335, 100%, 60%)',  // Hot pink
    light: 'hsl(340, 100%, 70%)',
    dark: 'hsl(330, 100%, 50%)',
  },
  teal: {
    DEFAULT: 'hsl(180, 85%, 50%)',   // Vibrant teal
    light: 'hsl(180, 85%, 60%)',
    dark: 'hsl(180, 85%, 40%)',
  },
  orange: {
    DEFAULT: 'hsl(25, 100%, 60%)',   // Energetic orange
    light: 'hsl(30, 100%, 70%)',
    dark: 'hsl(20, 100%, 50%)',
  },

  // Text colors - Maximum contrast for neo-brutalism
  text: {
    primary: 'hsl(0, 0%, 5%)',       // Almost black
    secondary: 'hsl(0, 0%, 20%)',
    muted: 'hsl(0, 0%, 45%)',
    inverse: 'hsl(0, 0%, 100%)',     // Pure white
  },

  // Surface colors - Clean backgrounds
  surface: {
    DEFAULT: 'hsl(0, 0%, 100%)',     // Pure white
    elevated: 'hsl(0, 0%, 98%)',
    tinted: 'hsl(280, 100%, 98%)',   // Subtle purple tint
  },
  border: {
    DEFAULT: 'hsl(0, 0%, 5%)',       // Thick black borders
    light: 'hsl(0, 0%, 80%)',
  },

  // Status colors - Extra vibrant
  success: {
    DEFAULT: 'hsl(145, 80%, 50%)',
    bg: 'hsl(145, 80%, 95%)',
  },
  warning: {
    DEFAULT: 'hsl(40, 100%, 55%)',
    bg: 'hsl(40, 100%, 95%)',
  },
  danger: {
    DEFAULT: 'hsl(0, 90%, 60%)',
    bg: 'hsl(0, 90%, 95%)',
  },
  info: {
    DEFAULT: 'hsl(200, 100%, 50%)',
    bg: 'hsl(200, 100%, 95%)',
  },
};

module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./config/**/*.{js,jsx,ts,tsx}",
    "./utils/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      /*
       * Design System - Semantic Color Tokens
       *
       * Usage:
       * - Text: text-text-primary, text-text-secondary, text-text-muted
       * - Surface: bg-surface, bg-surface-elevated
       * - Brand: bg-primary, bg-secondary, bg-primary-light, bg-primary-dark
       * - Status: bg-success, bg-warning, bg-danger, bg-info
       * - Borders: border-border
       *
       * ⚠️ NEVER use direct colors: text-white, bg-white, text-black, bg-black
       * ⚠️ Use semantic tokens only for maintainability and theme consistency
       */
      colors: colors,

      // Neo-brutalism thick borders
      borderWidth: {
        '3': '3px',
        '4': '4px',
        '5': '5px',
        '6': '6px',
      },

      // Neo-brutalism bold shadows
      boxShadow: {
        'brutal-sm': '3px 3px 0px hsl(0, 0%, 5%)',
        'brutal': '5px 5px 0px hsl(0, 0%, 5%)',
        'brutal-lg': '8px 8px 0px hsl(0, 0%, 5%)',
        'brutal-xl': '12px 12px 0px hsl(0, 0%, 5%)',
        'brutal-primary': '6px 6px 0px hsl(280, 100%, 55%)',
        'brutal-secondary': '6px 6px 0px hsl(40, 100%, 45%)',
        'brutal-accent': '6px 6px 0px hsl(330, 100%, 50%)',
      },

      // Aliases for AI's common mistake: bg-bg-primary -> bg-primary
      backgroundColor: {
        'bg-primary': colors.primary.DEFAULT,
        'bg-primary-light': colors.primary.light,
        'bg-primary-dark': colors.primary.dark,
        'bg-secondary': colors.secondary.DEFAULT,
        'bg-secondary-light': colors.secondary.light,
        'bg-secondary-dark': colors.secondary.dark,
        'bg-accent': colors.accent.DEFAULT,
        'bg-accent-light': colors.accent.light,
        'bg-accent-dark': colors.accent.dark,
        'bg-teal': colors.teal.DEFAULT,
        'bg-teal-light': colors.teal.light,
        'bg-teal-dark': colors.teal.dark,
        'bg-orange': colors.orange.DEFAULT,
        'bg-orange-light': colors.orange.light,
        'bg-orange-dark': colors.orange.dark,
        'bg-surface': colors.surface.DEFAULT,
        'bg-surface-elevated': colors.surface.elevated,
        'bg-surface-tinted': colors.surface.tinted,
        'bg-danger': colors.danger.DEFAULT,
        'bg-warning': colors.warning.DEFAULT,
        'bg-success': colors.success.DEFAULT,
        'bg-info': colors.info.DEFAULT,
      },

      // Aliases for AI's common mistake: text-text-primary -> text-text-primary
      textColor: {
        'text-primary': colors.text.primary,
        'text-secondary': colors.text.secondary,
        'text-muted': colors.text.muted,
        'text-inverse': colors.text.inverse,
      },

      // Border aliases
      borderColor: {
        'border-border': colors.border.DEFAULT,
        'border-light': colors.border.light,
      },
    },
  },
  plugins: [],
}
