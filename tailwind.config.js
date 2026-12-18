/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            // Mapa tokenów Creu → Tailwind. Wartości to zmienne CSS z creu.css,
            // więc klasy (bg-creu-bg, text-creu-fg, ...) przełączają się razem
            // z atrybutem data-theme — dark i light bez duplikowania klas.
            colors: {
                creu: {
                    bg: 'var(--creu-bg)',
                    surface: 'var(--creu-surface)',
                    'surface-raised': 'var(--creu-surface-raised)',
                    'surface-inset': 'var(--creu-surface-inset)',
                    fg: 'var(--creu-fg)',
                    'fg-muted': 'var(--creu-fg-muted)',
                    border: 'var(--creu-border)',
                    'border-strong': 'var(--creu-border-strong)',
                    accent: 'var(--creu-accent)',
                    'accent-hover': 'var(--creu-accent-hover)',
                    'accent-fg': 'var(--creu-accent-fg)',
                    'accent-soft': 'var(--creu-accent-soft)',
                    ring: 'var(--creu-ring)',
                    destructive: 'var(--creu-destructive)',
                },
            },
            // ABeeZee — font marki Creu, self-hosted (patrz main.tsx).
            fontFamily: {
                sans: ['"ABeeZee"', 'ui-sans-serif', 'sans-serif', 'system-ui'],
                mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
            },
            // Stare keyframes/animacje ery "game/neon" (glitch, scanline, pixelate,
            // glow, rainbowScroll, neonowe cienie) usunięte w fazie 12 redesignu
            // (issue #109) — żaden żywy kod ich nie używał. Guard: tests/neon.guard.test.ts.
        },
    },
    plugins: [],
}