import { computed, ref, watchEffect, onMounted } from 'vue';

export type ColorMode = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'color-mode';

function getStoredMode(): ColorMode | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === 'light' || v === 'dark' || v === 'system') return v;
  } catch {}
  return null;
}

function setStoredMode(mode: ColorMode) {
  try { localStorage.setItem(STORAGE_KEY, mode); } catch {}
}

function getSystemPreference(): 'light' | 'dark' {
  if (typeof window === 'undefined' || !('matchMedia' in window)) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useColorMode() {
  const initial = (typeof window !== 'undefined' ? getStoredMode() : null) ?? 'system';
  const mode = ref<ColorMode>(initial);
  const resolved = computed<'light' | 'dark'>(() => (mode.value === 'system' ? getSystemPreference() : mode.value));

  // Apply to body[data-theme]
  const apply = (val: 'light' | 'dark') => {
    if (typeof document === 'undefined') return;
    const el = document.body || document.documentElement;
    if (val === 'dark') {
      el.setAttribute('data-theme', 'dark');
    } else {
      // keep explicit for clarity; colorVars only styles [data-theme='dark']
      el.setAttribute('data-theme', 'light');
      // If you prefer removing it for light: el.removeAttribute('data-theme')
    }
  };

  // React to changes
  watchEffect(() => {
    setStoredMode(mode.value);
    apply(resolved.value);
  });

  // Track changes to system preference when in system mode
  onMounted(() => {
    if (!('matchMedia' in window)) return;
    const mm = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => { if (mode.value === 'system') apply(resolved.value); };
    // Modern browsers
    mm.addEventListener?.('change', handler);
    // Fallback
    // @ts-expect-error older safari
    mm.addListener?.(handler);
  });

  function setMode(next: ColorMode) { mode.value = next; }
  function toggle() { mode.value = resolved.value === 'dark' ? 'light' : 'dark'; }

  return {
    mode,
    resolved,
    setMode,
    toggle,
  };
}

