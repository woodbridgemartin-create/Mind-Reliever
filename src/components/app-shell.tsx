
@import "tailwindcss" source(none);
@source "../src";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --radius-sm: calc(var(--radius) - 6px);
  --radius-md: calc(var(--radius) - 3px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 6px);
  --radius-2xl: calc(var(--radius) + 12px);
  --radius-3xl: calc(var(--radius) + 20px);

  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary-soft: var(--primary-soft);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-sage: var(--sage);
  --color-sage-foreground: var(--sage-foreground);
  --color-sand: var(--sand);
  --color-sand-foreground: var(--sand-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);

  --font-sans: "Manrope", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Newsreader", Georgia, serif;

  --shadow-soft: 0 2px 8px rgba(23, 27, 61, 0.035), 0 18px 48px -30px rgba(38, 35, 92, 0.18);
  --shadow-lifted: 0 24px 65px -28px rgba(88, 74, 190, 0.32);

  --animate-enter: enter 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
  --animate-breathe-in: breathe-in 4s linear both;
  --animate-breathe-out: breathe-out 4s linear both;
}

:root {
  color-scheme: light;

  --radius: 1.15rem;

  /* Main application surfaces */
  --background: #f4f4fb;
  --foreground: #20243d;
  --card: #ffffff;
  --card-foreground: #20243d;
  --popover: #ffffff;
  --popover-foreground: #20243d;

  /* Main brand identity */
  --primary: #5145b5;
  --primary-foreground: #ffffff;
  --primary-soft: #eeebff;

  /* Secondary surfaces */
  --secondary: #ecebfa;
  --secondary-foreground: #49418d;
  --muted: #f0f0f7;
  --muted-foreground: #777991;
  --accent: #e8e3ff;
  --accent-foreground: #5145a5;

  /* Supporting semantic colours */
  --sage: #e1f3eb;
  --sage-foreground: #24664b;
  --sand: #fff2df;
  --sand-foreground: #805a28;

  --destructive: #d94a5b;
  --destructive-foreground: #ffffff;
  --success: #27966b;
  --success-foreground: #ffffff;

  /* Borders and focus */
  --border: #e5e5f0;
  --input: #dcdceb;
  --ring: #8276e8;
}

/* Shared application navigation colours */
.internal-theme {
  --color-navigation: #11172f;
  --color-navigation-foreground: #ffffff;
  --color-navigation-muted: #a7acc9;
  --color-navigation-active: #293253;
  --color-navigation-accent: #c3b5ff;
}

@layer base {
  * {
    border-color: var(--color-border);
  }

  html {
    scroll-behavior: smooth;
    background: var(--background);
  }

  body {
    min-width: 320px;
    background-color: var(--background);
    color: var(--foreground);
    font-family: var(--font-sans);
    font-feature-settings: "ss01", "ss02";
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  button,
  a,
  input,
  textarea,
  select {
    -webkit-tap-highlight-color: transparent;
  }

  button,
  a {
    touch-action: manipulation;
  }

  button {
    cursor: pointer;
  }

  ::selection {
    background: #ded9ff;
    color: #30276f;
  }

  :focus-visible {
    outline: 3px solid color-mix(in oklab, var(--ring) 55%, transparent);
    outline-offset: 3px;
  }

  h1,
  h2,
  h3,
  h4 {
    letter-spacing: -0.035em;
  }
}

@utility font-display {
  font-family: var(--font-display);
}

@utility shadow-soft {
  box-shadow: var(--shadow-soft);
}

@utility shadow-lifted {
  box-shadow: var(--shadow-lifted);
}

@utility surface-card {
  border: 1px solid color-mix(in srgb, var(--border) 85%, transparent);
  background: var(--card);
  box-shadow: var(--shadow-soft);
}

@utility safe-bottom {
  padding-bottom: max(0.65rem, env(safe-area-inset-bottom));
}

@utility no-scrollbar {
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

@utility input-calm {
  width: 100%;
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background: var(--card);
  padding: 0.85rem 1rem;
  color: var(--foreground);
  transition: border-color 180ms ease, box-shadow 180ms ease;

  &::placeholder {
    color: var(--muted-foreground);
    opacity: 0.75;
  }

  &:hover {
    border-color: #b9b4dd;
  }

  &:focus {
    border-color: var(--ring);
    box-shadow: 0 0 0 4px rgba(130, 118, 232, 0.12);
    outline: none;
  }
}

@utility range-calm {
  width: 100%;
  height: 1.5rem;
  appearance: none;
  background: transparent;
  cursor: pointer;

  &::-webkit-slider-runnable-track {
    height: 0.35rem;
    border-radius: 999px;
    background: var(--secondary);
  }

  &::-webkit-slider-thumb {
    appearance: none;
    width: 1.25rem;
    height: 1.25rem;
    margin-top: -0.45rem;
    border: 4px solid var(--card);
    border-radius: 999px;
    background: var(--primary);
    box-shadow: 0 0 0 1px var(--primary);
  }

  &::-moz-range-track {
    height: 0.35rem;
    border-radius: 999px;
    background: var(--secondary);
  }

  &::-moz-range-thumb {
    width: 1rem;
    height: 1rem;
    border: 4px solid var(--card);
    border-radius: 999px;
    background: var(--primary);
  }
}

/* Reusable premium interface surfaces */
@utility panel-dark {
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: var(--radius-xl);
  background: linear-gradient(135deg, #171e3d 0%, #20244b 55%, #30265f 100%);
  color: #ffffff;
  box-shadow: 0 22px 55px -30px rgba(22, 20, 65, 0.5);
}

@utility panel-glass {
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.07);
  backdrop-filter: blur(18px);
}

@utility gradient-brand {
  background: linear-gradient(120deg, #7667e8 0%, #9275e8 48%, #65b8d8 100%);
}

@utility text-gradient-brand {
  background: linear-gradient(110deg, #8274ed 0%, #a18bed 55%, #65b8d8 100%);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

@utility card-interactive {
  transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: #d2ccf4;
    box-shadow: 0 16px 40px -24px rgba(74, 65, 157, 0.28);
  }
}

@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes breathe-in {
  from {
    transform: scale(0.72);
  }

  to {
    transform: scale(1);
  }
}

@keyframes breathe-out {
  from {
    transform: scale(1);
  }

  to {
    transform: scale(0.72);
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
