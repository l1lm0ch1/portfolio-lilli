/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                night: {
                    DEFAULT: '#0c0a09',
                    deep: '#110d0b',
                    panel: '#16110e',
                    raised: '#1c1510',
                },
                bronze: {
                    DEFAULT: '#4a3a28',
                    soft: '#2a2018',
                    bright: '#8a6a3f',
                },
                parchment: {
                    DEFAULT: '#e8dcc4',
                    muted: '#a8977a',
                    soft: '#c7a76c',
                },
                gold: {
                    DEFAULT: '#d4af6a',
                    light: '#ecd29a',
                    fill: '#b8893d',
                    bg: '#2a1f12',
                },
                arcane: '#24507e',
                rarity: {
                    uncommon: '#3cc764',
                    rare: '#33b4f0',
                    'very-rare': '#e0399a',
                    legendary: '#d29d2f',
                },
            },
            fontFamily: {
                display: ['"Alegreya SC"', 'serif'],
                serif: ['Alegreya', 'serif'],
                sans: ['"Alegreya Sans"', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
