import { ref, watchEffect } from 'vue';
import { useColorMode, type ColorMode } from './useColorMode';

export type ListViewMode = 'tile' | 'list';

const LIST_MODE_KEY = 'ui-list-mode';

function getStoredListMode(): ListViewMode | null {
  try {
    const v = localStorage.getItem(LIST_MODE_KEY);
    if (v === 'tile' || v === 'list') return v;
  } catch {}
  return null;
}

function setStoredListMode(mode: ListViewMode) {
  try { localStorage.setItem(LIST_MODE_KEY, mode); } catch {}
}

let singleton: ReturnType<typeof createUi> | null = null;

function createUi() {
  const color = useColorMode();
  const listMode = ref<ListViewMode>(getStoredListMode() ?? 'tile');

  watchEffect(() => setStoredListMode(listMode.value));

  const setListMode = (mode: ListViewMode) => { listMode.value = mode; };
  const toggleListMode = () => { listMode.value = listMode.value === 'tile' ? 'list' : 'tile'; };

  const setColorMode = (mode: ColorMode) => color.mode.value = mode;
  const toggleColorMode = () => color.toggle();

  return {
    // list view
    listMode,
    setListMode,
    toggleListMode,
    // color mode passthrough
    colorMode: color.mode,
    resolvedColorMode: color.resolved,
    setColorMode,
    toggleColorMode,
  };
}

export function useUi() {
  if (!singleton) singleton = createUi();
  return singleton;
}

