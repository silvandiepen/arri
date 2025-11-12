// src/plugins/colorVars.ts
import type { App } from 'vue';
import { BaseColor, TokenName, TokenValue } from '@/types/Colors';

export function generateColorCSS(): string {
  const lines = [':root {'];

  // Emit base variables
  for (const [k, v] of Object.entries(BaseColor)) {
    lines.push(`  --color-${k.toLowerCase()}: ${v};`);
  }

  // Emit tokens using their hex values directly
  (Object.keys(TokenName) as Array<keyof typeof TokenName>).forEach(key => {
    const varName = TokenName[key];          // 'primary', 'background', ...
    const hex = TokenValue[key];             // '#66CDAA', etc.
    lines.push(`  --color-${varName}: ${hex};`);
  });

  // Derived variables
  // Accent is a mix of background and foreground (20% foreground)
  lines.push(`  --color-accent: color-mix(in srgb, var(--color-background), var(--color-foreground) 20%);`);

  lines.push('}');

  // Theme switching (match colormode.scss behavior)
  // Defaults at :root (light)
  lines.push(':root {');
  lines.push(`  --color-background: ${TokenValue.BACKGROUND};`);
  lines.push(`  --color-foreground: ${TokenValue.FOREGROUND};`);
  lines.push('}');

  // Explicit dark theme via data-theme attribute
  lines.push(`[data-theme='dark'] {`);
  lines.push(`  --color-background: ${TokenValue.DARK};`);
  lines.push(`  --color-foreground: ${TokenValue.LIGHT};`);
  lines.push('}');

  // Respect system preference if app doesn't override
  lines.push('@media (prefers-color-scheme: dark) {');
  lines.push('  html {' );
  lines.push(`    --color-background: ${TokenValue.DARK};`);
  lines.push(`    --color-foreground: ${TokenValue.LIGHT};`);
  lines.push('  }');
  lines.push('}');

  return lines.join('\n');
}

export interface ColorVarsOptions {
  id?: string;
  getCSS?: () => string;
  target?: Document | ShadowRoot;
}

function ensureStyle(id: string, target: Document | ShadowRoot) {
  let el = target.querySelector<HTMLStyleElement>(`style#${id}`);
  if (!el) {
    el = document.createElement('style');
    el.id = id;
    (target as Document).head
      ? (target as Document).head.appendChild(el)
      : target.appendChild(el);
  }
  return el;
}

export function colorVars(options: ColorVarsOptions = {}) {
  const id = options.id ?? 'color-vars';
  const getCSS = options.getCSS ?? generateColorCSS;
  const target = options.target ?? document;

  return {
    install(app: App) {
      const styleEl = ensureStyle(id, target);
      const update = () => (styleEl.textContent = getCSS());
      update();
      app.config.globalProperties.$colorVars = { update };

      if (import.meta.hot) {
        import.meta.hot.accept(['/src/types/Colors.ts'], () => update());
      }
    },
  };
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $colorVars: { update: () => void };
  }
}
