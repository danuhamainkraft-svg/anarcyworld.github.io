@import "tailwindcss" source(none);
@source "../src";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --font-pixel: "Press Start 2P", system-ui, sans-serif;
}

:root {
  --radius: 1rem;
  --background: oklch(0.08 0.02 300);
  --foreground: oklch(0.97 0.01 300);
  --card: oklch(0.14 0.04 300 / 0.7);
  --card-foreground: oklch(0.97 0.01 300);
  --popover: oklch(0.12 0.03 300);
  --popover-foreground: oklch(0.97 0.01 300);
  --primary: oklch(0.65 0.28 310);
  --primary-foreground: oklch(0.99 0 0);
  --secondary: oklch(0.22 0.06 300);
  --secondary-foreground: oklch(0.97 0.01 300);
  --muted: oklch(0.2 0.04 300);
  --muted-foreground: oklch(0.7 0.04 300);
  --accent: oklch(0.75 0.2 145);
  --accent-foreground: oklch(0.1 0 0);
  --destructive: oklch(0.6 0.25 25);
  --destructive-foreground: oklch(0.98 0 0);
  --border: oklch(0.3 0.08 295 / 0.5);
  --input: oklch(0.2 0.04 300);
  --ring: oklch(0.65 0.28 310);

  --gradient-primary: linear-gradient(135deg, oklch(0.68 0.27 310), oklch(0.5 0.28 300));
  --gradient-hero: radial-gradient(ellipse 70% 50% at 50% -10%, oklch(0.5 0.25 305 / 0.5), transparent 70%);
  --shadow-glow: 0 0 30px oklch(0.65 0.28 310 / 0.4), 0 0 60px oklch(0.5 0.28 300 / 0.2);
  --shadow-card: 0 20px 50px oklch(0 0 0 / 0.5);
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px oklch(0.65 0.28 310 / 0.3), 0 0 40px oklch(0.5 0.28 300 / 0.15); }
  50% { box-shadow: 0 0 30px oklch(0.65 0.28 310 / 0.5), 0 0 60px oklch(0.5 0.28 300 / 0.25); }
}

@keyframes shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}

@layer base {
  * {
    border-color: var(--color-border);
  }
  body {
    background-color: var(--color-background);
    color: var(--color-foreground);
    background-image:
      radial-gradient(ellipse 80% 40% at 50% 0%, oklch(0.45 0.22 305 / 0.4), transparent),
      radial-gradient(ellipse 50% 30% at 20% 80%, oklch(0.55 0.2 145 / 0.12), transparent),
      radial-gradient(ellipse 50% 30% at 80% 80%, oklch(0.5 0.18 310 / 0.1), transparent);
    min-height: 100vh;
  }
}

@layer utilities {
  .font-pixel { font-family: var(--font-pixel); }
  .text-glow {
    text-shadow: 0 0 15px oklch(0.65 0.28 310 / 0.9), 0 0 30px oklch(0.5 0.28 300 / 0.6), 0 0 60px oklch(0.5 0.28 300 / 0.3);
  }
  .text-glow-strong {
    text-shadow: 0 0 20px oklch(0.65 0.28 310 / 1), 0 0 40px oklch(0.5 0.28 300 / 0.8), 0 0 80px oklch(0.5 0.28 300 / 0.5), 0 0 120px oklch(0.5 0.28 300 / 0.2);
  }
  .shadow-glow { box-shadow: var(--shadow-glow); }
  .gradient-primary { background: var(--gradient-primary); }
  .card-glass {
    background: oklch(0.14 0.04 300 / 0.6);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid oklch(0.5 0.15 305 / 0.25);
  }
  .card-glow-border {
    position: relative;
    background: oklch(0.14 0.04 300 / 0.6);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid oklch(0.5 0.15 305 / 0.3);
    transition: all 0.3s ease;
  }
  .card-glow-border::before {
    content: "";
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(135deg, oklch(0.65 0.28 310 / 0.6), oklch(0.5 0.28 300 / 0.2), oklch(0.65 0.28 310 / 0.6));
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    opacity: 0.5;
    transition: opacity 0.3s ease;
    pointer-events: none;
  }
  .card-glow-border:hover::before {
    opacity: 1;
  }
  .card-glow-border:hover {
    transform: translateY(-6px) scale(1.02);
    box-shadow: 0 0 30px oklch(0.65 0.28 310 / 0.35), 0 0 60px oklch(0.5 0.28 300 / 0.2), 0 20px 50px oklch(0 0 0 / 0.4);
    border-color: oklch(0.65 0.28 310 / 0.5);
  }
  .animate-float { animation: float 4s ease-in-out infinite; }
  .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
  .shimmer-text {
    background: linear-gradient(90deg, var(--color-foreground) 0%, oklch(0.65 0.28 310) 50%, var(--color-foreground) 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer 3s linear infinite;
  }
}
