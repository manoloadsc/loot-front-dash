/** @type {import('tailwindcss').Config} */
module.exports = {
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
  		fontFamily: {
  			aspekta: [
  				'Aspekta',
  				'sans-serif'
  			]
  		},
  		animation: {
  			rotate: 'rotate 12s linear infinite',
  			'rotate-alt': 'rotate 15s linear infinite -5s',
  			'rotate-third': 'rotate 18s linear infinite -3s',
  			'rotate-fourth': 'rotate 20s linear infinite -7s',
  			'rotate-sixth': 'rotate 12s linear infinite -7.8s',
  			'rotate-eighth': 'rotate 12s linear infinite -2.4s',
  			'accordion-down': 'accordion-down 0.4s ease-out',
  			'accordion-up': 'accordion-up 0.4s ease-out',
  			'float-1': 'float1 20s ease-in-out infinite',
  			'float-2': 'float2 24s ease-in-out infinite',
  			'float-3': 'float3 28s ease-in-out infinite',
  			'float-4': 'float4 22s ease-in-out infinite'
  		},
  		keyframes: {
  			rotate: {
  				'0%': {
  					transform: 'rotate(0deg)'
  				},
  				'100%': {
  					transform: 'rotate(360deg)'
  				}
  			},
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			},
  			float1: {
  				'0%, 100%': {
  					transform: 'translate(0, 0) rotate(0deg)'
  				},
  				'20%': {
  					transform: 'translate(25%, -30%) rotate(90deg)'
  				},
  				'23%': {
  					transform: 'translate(25%, -30%) rotate(90deg)'
  				},
  				'45%': {
  					transform: 'translate(-20%, 25%) rotate(180deg)'
  				},
  				'48%': {
  					transform: 'translate(-20%, 25%) rotate(180deg)'
  				},
  				'70%': {
  					transform: 'translate(-25%, -20%) rotate(270deg)'
  				},
  				'73%': {
  					transform: 'translate(-25%, -20%) rotate(270deg)'
  				}
  			},
  			float2: {
  				'0%, 100%': {
  					transform: 'translate(0, 0) rotate(0deg)'
  				},
  				'20%': {
  					transform: 'translate(-30%, 25%) rotate(-90deg)'
  				},
  				'23%': {
  					transform: 'translate(-30%, 25%) rotate(-90deg)'
  				},
  				'45%': {
  					transform: 'translate(25%, -25%) rotate(-180deg)'
  				},
  				'48%': {
  					transform: 'translate(25%, -25%) rotate(-180deg)'
  				},
  				'70%': {
  					transform: 'translate(15%, 30%) rotate(-270deg)'
  				},
  				'73%': {
  					transform: 'translate(15%, 30%) rotate(-270deg)'
  				}
  			},
  			float3: {
  				'0%, 100%': {
  					transform: 'translate(0, 0) rotate(0deg)'
  				},
  				'20%': {
  					transform: 'translate(30%, 30%) rotate(90deg)'
  				},
  				'23%': {
  					transform: 'translate(30%, 30%) rotate(90deg)'
  				},
  				'45%': {
  					transform: 'translate(-25%, -20%) rotate(180deg)'
  				},
  				'48%': {
  					transform: 'translate(-25%, -20%) rotate(180deg)'
  				},
  				'70%': {
  					transform: 'translate(-15%, 25%) rotate(270deg)'
  				},
  				'73%': {
  					transform: 'translate(-15%, 25%) rotate(270deg)'
  				}
  			},
  			float4: {
  				'0%, 100%': {
  					transform: 'translate(0, 0) rotate(0deg)'
  				},
  				'20%': {
  					transform: 'translate(-20%, -30%) rotate(-90deg)'
  				},
  				'23%': {
  					transform: 'translate(-20%, -30%) rotate(-90deg)'
  				},
  				'45%': {
  					transform: 'translate(30%, 15%) rotate(-180deg)'
  				},
  				'48%': {
  					transform: 'translate(30%, 15%) rotate(-180deg)'
  				},
  				'70%': {
  					transform: 'translate(25%, -25%) rotate(-270deg)'
  				},
  				'73%': {
  					transform: 'translate(25%, -25%) rotate(-270deg)'
  				}
  			}
  		},
  		colors: {
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			background: 'hsl(var(--background))',
  			background2: 'hsl(var(--background2))',
  			background3: 'hsl(var(--background3))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
