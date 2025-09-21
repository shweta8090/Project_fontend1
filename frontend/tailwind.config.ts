import type { Config } from 'tailwindcss'


const config: Config = {
darkMode: 'class',
content: [
'./src/app/**/*.{ts,tsx}',
'./src/components/**/*.{ts,tsx}'
],
theme: {
extend: {
colors: {
brand: {
DEFAULT: '#0d9488', // teal-600
50: '#f0fdfa',
100: '#ccfbf1',
200: '#99f6e4',
300: '#5eead4',
400: '#2dd4bf',
500: '#14b8a6',
600: '#0d9488',
700: '#0f766e',
800: '#115e59',
900: '#134e4a'
},
accent: '#4f46e5' // indigo-600
},
boxShadow: {
soft: '0 10px 30px rgba(2, 6, 23, 0.08)'
},
backgroundImage: {
'brand-gradient': 'linear-gradient(135deg, #0d9488 0%, #4f46e5 100%)'
}
}
},
plugins: []
}
export default config;