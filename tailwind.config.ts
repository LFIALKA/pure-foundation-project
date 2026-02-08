
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: '#2a3d35', // Verde mais suave e sofisticado
					foreground: '#FFFFFF'
				},
				secondary: {
					DEFAULT: '#c9a45c', // Dourado mais elegante
					foreground: '#2a3d35'
				},
				accent: {
					DEFAULT: '#e8f5e8', // Verde muito claro e clean
					foreground: '#2a3d35'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				// Cores específicas da Referência Capital
				'rc-primary': '#224239',
				'rc-secondary': '#BA9356', 
				'rc-accent': '#D4FFE0',
				'rc-background': '#FFFFFF',
				'rc-type': '#232323',
				// Consortium Premium Colors
				'consortium-dark': 'hsl(var(--consortium-dark))',
				'consortium-gold': 'hsl(var(--consortium-gold))',
				'consortium-gold-light': 'hsl(var(--consortium-gold-light))',
				'consortium-mint': 'hsl(var(--consortium-mint))',
				'consortium-gray': 'hsl(var(--consortium-gray))'
			},
			fontFamily: {
				'manrope': ['Manrope', 'sans-serif'],
			},
			fontSize: {
				'h1': ['46px', { lineHeight: '120%', fontWeight: '700' }],
				'h2': ['38px', { lineHeight: '120%', fontWeight: '700' }],
				'h3': ['20px', { lineHeight: '120%', fontWeight: '700' }],
				'body': ['16px', { lineHeight: '120%', fontWeight: '400' }],
				'tagline': ['11px', { lineHeight: '120%', fontWeight: '600' }],
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
			'fade-in': {
				'0%': { opacity: '0', transform: 'translateY(20px)' },
				'100%': { opacity: '1', transform: 'translateY(0)' }
			},
		'scale-in': {
			'0%': { opacity: '0', transform: 'scale(0.95)' },
			'100%': { opacity: '1', transform: 'scale(1)' }
		},
			'jarvis-pulse': {
				'0%, 100%': { transform: 'scale(1)', opacity: '0.7' },
				'50%': { transform: 'scale(1.05)', opacity: '1' }
			},
			'jarvis-rotate': {
				'0%': { transform: 'rotate(0deg)' },
				'100%': { transform: 'rotate(360deg)' }
			},
			'jarvis-glow': {
				'0%, 100%': { boxShadow: '0 0 40px rgba(0,212,255,0.6)' },
				'50%': { boxShadow: '0 0 80px rgba(0,212,255,0.9)' }
			},
			'jarvis-scan': {
				'0%': { transform: 'translateY(-96px)' },
				'100%': { transform: 'translateY(96px)' }
			},
			'jarvis-orbit': {
				'0%': { transform: 'rotate(0deg) translateX(var(--orbit-radius, 96px)) rotate(0deg)' },
				'100%': { transform: 'rotate(360deg) translateX(var(--orbit-radius, 96px)) rotate(-360deg)' }
			},
			'jarvis-blink': {
				'0%, 100%': { opacity: '1' },
				'50%': { opacity: '0' }
			},
			'jarvis-boot-ring-1': {
				'0%': { transform: 'scale(0)', opacity: '0' },
				'100%': { transform: 'scale(1)', opacity: '1' }
			},
			'jarvis-boot-ring-2': {
				'0%, 30%': { transform: 'scale(0)', opacity: '0' },
				'100%': { transform: 'scale(1)', opacity: '1' }
			},
			'jarvis-boot-ring-3': {
				'0%, 50%': { transform: 'scale(0)', opacity: '0' },
				'100%': { transform: 'scale(1)', opacity: '1' }
			},
			'jarvis-boot-core': {
				'0%, 60%': { transform: 'scale(0)', opacity: '0' },
				'80%': { transform: 'scale(1.2)', opacity: '1' },
				'100%': { transform: 'scale(1)', opacity: '1' }
			},
			'jarvis-float': {
				'0%, 100%': { transform: 'translateY(0)' },
				'50%': { transform: 'translateY(-8px)' }
			}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.6s ease-out',
				'scale-in': 'scale-in 0.2s ease-out forwards'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
