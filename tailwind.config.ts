
import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['PT Sans', 'sans-serif'],
        headline: ['Playfair Display', 'serif'],
        title: ['Press Start 2P', 'cursive'],
        code: ['monospace'],
        merriweather: ['Merriweather', 'serif'],
        lobster: ['Lobster', 'cursive'],
        'indie-flower': ['"Indie Flower"', 'cursive'],
        'press-start': ['"Press Start 2P"', 'cursive'],
        pacifico: ['Pacifico', 'cursive'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
        dropdown: {
          DEFAULT: 'hsl(var(--dropdown-background))',
          foreground: 'hsl(var(--dropdown-foreground))',
          border: 'hsl(var(--dropdown-border))',
          input: {
            DEFAULT: 'hsl(var(--dropdown-input-background))',
            foreground: 'hsl(var(--dropdown-input-foreground))',
            border: 'hsl(var(--dropdown-input-border))',
          },
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-in-up': 'slide-in-up 0.5s ease-out forwards',
      },
      typography: (theme: (path: string) => string) => ({
        DEFAULT: {
          css: {
            color: theme('colors.foreground'),
            a: {
              color: theme('colors.primary.DEFAULT'),
              '&:hover': {
                color: theme('colors.primary.DEFAULT'),
                opacity: '0.8',
              },
            },
            'h1, h2, h3, h4': {
              color: theme('colors.foreground'),
            },
          },
        },
        invert: { 
          css: {
            color: theme('colors.foreground'),
             a: {
              color: theme('colors.primary.DEFAULT'), 
              '&:hover': {
                color: theme('colors.primary.DEFAULT'),
                opacity: '0.8',
              },
            },
            'h1, h2, h3, h4': {
              color: theme('colors.foreground'), 
            },
          },
        },
        nightcoder: {
          css: {
            '--tw-prose-body': 'hsl(var(--accent))',
            '--tw-prose-headings': 'hsl(var(--accent))',
            '--tw-prose-lead': 'hsl(var(--accent))',
            '--tw-prose-links': 'hsl(var(--accent))',
            '--tw-prose-bold': 'hsl(var(--accent))',
            '--tw-prose-counters': 'hsl(var(--accent))',
            '--tw-prose-bullets': 'hsl(var(--accent))',
            '--tw-prose-hr': 'hsl(var(--accent) / 0.3)',
            '--tw-prose-quotes': 'hsl(var(--accent))',
            '--tw-prose-quote-borders': 'hsl(var(--accent) / 0.5)',
            '--tw-prose-captions': 'hsl(var(--accent))',
            '--tw-prose-code': 'hsl(var(--accent))',
            '--tw-prose-pre-code': 'hsl(var(--accent) / 0.9)',
            '--tw-prose-pre-bg': 'hsl(var(--background))', // Use night theme's dark background for code blocks
            '--tw-prose-th-borders': 'hsl(var(--accent) / 0.4)',
            '--tw-prose-td-borders': 'hsl(var(--accent) / 0.2)',
            // Ensuring anchor tags within nightcoder prose are also accent colored
            'a': { color: 'hsl(var(--accent))', '&:hover': { opacity: '0.8' } },
            'code::before': { content: '""' }, // Keep ShadCN's removal of backticks
            'code::after': { content: '""' },
          },
        },
      }),
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    require('@tailwindcss/typography')
  ],
} satisfies Config;

