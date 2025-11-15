import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch, type Ref } from "vue";
import type { Dog } from "@/types";

export type PageButton = number | "ellipsis";

interface UseDogPaginationOptions {
  items: Ref<Dog[]>;
  isTileMode: Ref<boolean>;
  defaultPageSize?: number;
}

export const DEFAULT_PAGE_SIZE = 12;
const LAZY_MULTIPLIER_INITIAL = 2;
const LAZY_MULTIPLIER_BATCH = 1;

export function useDogPagination(options: UseDogPaginationOptions) {
  const { items, isTileMode, defaultPageSize = DEFAULT_PAGE_SIZE } = options;

  const pageSize = ref(defaultPageSize);
  const currentPage = ref(1);
  const isLazyMode = ref(false);
  const lazyVisible = ref(0);
  const sentinel = ref<HTMLElement | null>(null);
  const gridContainer = ref<HTMLElement | null>(null);
  const scrollTarget = ref<HTMLElement | null>(null);
  let observer: IntersectionObserver | null = null;

  const totalPages = computed(() =>
    Math.max(1, Math.ceil(Math.max(1, items.value.length) / pageSize.value))
  );
  const paginatedItems = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value;
    return items.value.slice(start, start + pageSize.value);
  });
  const lazyVisibleClamped = computed(() => {
    if (!isLazyMode.value) return 0;
    if (!items.value.length) return 0;
    return Math.min(items.value.length, Math.max(0, lazyVisible.value));
  });
  const visibleItems = computed(() =>
    isLazyMode.value ? items.value.slice(0, lazyVisibleClamped.value) : paginatedItems.value
  );
  const showLazySentinel = computed(
    () =>
      isLazyMode.value &&
      lazyVisibleClamped.value > 0 &&
      lazyVisibleClamped.value < items.value.length
  );
  const hasItems = computed(() => items.value.length > 0);
  const shouldShowPagination = computed(() => !isLazyMode.value && totalPages.value > 1);
  const shouldShowFooter = computed(
    () => hasItems.value && (shouldShowPagination.value || isLazyMode.value)
  );
  const canGoPrevious = computed(() => currentPage.value > 1);
  const canGoNext = computed(() => currentPage.value < totalPages.value);
  const canUseLazyMode = computed(() => items.value.length > pageSize.value);
  const pageButtons = computed<PageButton[]>(() =>
    buildPagination(currentPage.value, totalPages.value)
  );

  watch(
    items,
    () => {
      currentPage.value = 1;
      if (isLazyMode.value) {
        resetLazyVisibility();
      }
    },
    { deep: false }
  );

  watch(
    totalPages,
    (total) => {
      if (currentPage.value > total) currentPage.value = total;
    },
    { immediate: true }
  );

  watch(isLazyMode, async (enabled) => {
    if (enabled) {
      await resetLazyVisibility();
      setupIntersectionObserver();
    } else {
      teardownIntersectionObserver();
      lazyVisible.value = 0;
    }
  });

  watch(sentinel, () => {
    if (isLazyMode.value) setupIntersectionObserver();
  });

  watch(isTileMode, () => {
    if (isLazyMode.value) {
      resetLazyVisibility();
    }
  });

  onMounted(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("resize", handleResize);
    }
  });

  onBeforeUnmount(() => {
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", handleResize);
    }
    teardownIntersectionObserver();
  });

  /**
   * Handles viewport resizes to recalculate lazy-mode visibility counts.
   */
  function handleResize() {
    if (isLazyMode.value) {
      resetLazyVisibility();
    }
  }

  /**
   * Recomputes how many cards should be visible in lazy mode based on the current layout.
   */
  async function resetLazyVisibility() {
    await nextTick();
    const limit = computeInitialLazyCount();
    lazyVisible.value = Math.min(items.value.length, limit);
  }

  /**
   * Updates the page index and scrolls the list back into view.
   * @param page - The page number to display (1-indexed).
   */
  function goToPage(page: number) {
    currentPage.value = page;
    scrollIntoView();
  }

  /**
   * Moves one page backward if possible.
   */
  function goToPrevious() {
    if (canGoPrevious.value) goToPage(currentPage.value - 1);
  }

  /**
   * Moves one page forward if possible.
   */
  function goToNext() {
    if (canGoNext.value) goToPage(currentPage.value + 1);
  }

  /**
   * Enables lazy loading mode so items expand as the user scrolls.
   */
  function enableLazyLoad() {
    if (isLazyMode.value) return;
    isLazyMode.value = true;
    scrollIntoView();
  }

  /**
   * Disables lazy loading mode and returns to paginated view.
   */
  function disableLazyLoad() {
    if (!isLazyMode.value) return;
    isLazyMode.value = false;
  }

  /**
   * Smoothly scrolls the list container back into the viewport.
   */
  function scrollIntoView() {
    if (scrollTarget.value) {
      scrollTarget.value.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /**
   * Builds a reduced set of page buttons with ellipses for large totals.
   * @param current - Active page number.
   * @param total - Total number of pages.
   */
  function buildPagination(current: number, total: number): PageButton[] {
    const buttons: PageButton[] = [];
    if (total <= 7) {
      for (let i = 1; i <= total; i += 1) buttons.push(i);
      return buttons;
    }
    buttons.push(1);
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    if (start > 2) buttons.push("ellipsis");
    for (let i = start; i <= end; i += 1) buttons.push(i);
    if (end < total - 1) buttons.push("ellipsis");
    buttons.push(total);
    return buttons;
  }

  /**
   * Creates the IntersectionObserver used to grow the lazy list when the sentinel becomes visible.
   */
  function setupIntersectionObserver() {
    if (!isLazyMode.value) return;
    if (!sentinel.value) return;
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      loadMoreLazyItems();
    });
    observer.observe(sentinel.value);
  }

  /**
   * Disconnects the IntersectionObserver if it exists.
   */
  function teardownIntersectionObserver() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  /**
   * Expands the number of visible lazy items when the sentinel is intersecting.
   */
  function loadMoreLazyItems() {
    if (!isLazyMode.value) return;
    const increment = computeLazyBatchSize();
    lazyVisible.value = Math.min(items.value.length, lazyVisible.value + increment);
  }

  /**
   * Determines the initial batch of cards to show when entering lazy mode.
   */
  function computeInitialLazyCount() {
    if (!items.value.length) return 0;
    const estimated = estimateCardsPerView(LAZY_MULTIPLIER_INITIAL);
    return Math.max(pageSize.value, estimated);
  }

  /**
   * Determines the number of cards to append each time the sentinel is reached.
   */
  function computeLazyBatchSize() {
    const estimated = estimateCardsPerView(LAZY_MULTIPLIER_BATCH);
    return Math.max(pageSize.value, estimated);
  }

  /**
   * Derives an approximate number of cards that fill the viewport, scaled by the multiplier.
   * @param multiplier - How many viewport heights worth of cards to include.
   */
  function estimateCardsPerView(multiplier: number) {
    if (typeof window === "undefined") return pageSize.value;
    const viewportHeight = window.innerHeight || 800;
    const containerWidth = gridContainer.value?.clientWidth || window.innerWidth || 1024;
    const approxHeight = isTileMode.value ? 320 : 200;
    const approxWidth = isTileMode.value ? 300 : containerWidth;
    const columns = isTileMode.value ? Math.max(1, Math.floor(containerWidth / approxWidth)) : 1;
    const rows = Math.max(1, Math.ceil((viewportHeight / approxHeight) * multiplier));
    const visible = columns * rows;
    return Math.max(DEFAULT_PAGE_SIZE, visible);
  }

  return {
    currentPage,
    totalPages,
    visibleItems,
    showLazySentinel,
    sentinel,
    gridContainer,
    scrollTarget,
    isLazyMode,
    shouldShowFooter,
    shouldShowPagination,
    canGoPrevious,
    canGoNext,
    canUseLazyMode,
    pageButtons,
    goToPage,
    goToPrevious,
    goToNext,
    enableLazyLoad,
    disableLazyLoad,
    lazyVisibleCount: lazyVisibleClamped,
  };
}
