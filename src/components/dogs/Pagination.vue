<template>
  <footer class="dog-pagination">
    <div v-if="isLazyMode" class="dog-pagination__lazy">

      <Button
        :variant="ButtonVariant.OUTLINE"
        @click="$emit('disable-lazy')"
        class="dog-pagination__lazy-toggle"
      >
        Back to pagination
      </Button>
    </div>
    <div v-else class="dog-pagination__pagination" v-show="showPagination">
      <Button
      :color="ButtonColor.PRIMARY"
        :variant="ButtonVariant.GHOST"
        :disabled="!canGoPrevious"
        @click="$emit('previous')"
        class="dog-pagination__nav"
      >
        Previous
      </Button>
      <ol class="dog-pagination__pages" aria-label="Pages">
        <li v-for="(page, index) in pageButtons" :key="pageKey(page, index)">
          <span v-if="page === 'ellipsis'" class="dog-pagination__ellipsis">…</span>
          <Button
            v-else
            :variant="page === currentPage ? ButtonVariant.SOLID : ButtonVariant.OUTLINE"
            :disabled="page === currentPage"
            class="dog-pagination__page-button"
            @click="$emit('page', page)"
          >
            {{ page }}
          </Button>
        </li>
      </ol>
      <Button
        :variant="ButtonVariant.GHOST"
        :color="ButtonColor.PRIMARY"
        :disabled="!canGoNext"
        @click="$emit('next')"
        class="dog-pagination__nav"
      >
        Next
      </Button>
      <div class="dog-pagination__meta">
        Page {{ currentPage }} of {{ totalPages }} · {{ totalItems }} dogs
      </div>
      <Button
        v-if="canUseLazyMode"
        :variant="ButtonVariant.OUTLINE"
        @click="$emit('enable-lazy')"
        class="dog-pagination__lazy-toggle"
      >
        Show all
      </Button>
    </div>
  </footer>
</template>

<script lang="ts" setup>
import Button from "@/components/ui/Button/Button.vue";
import { ButtonColor, ButtonVariant } from "@/components/ui/Button";
import type { PageButton } from "@/composables/useDogPagination";

defineProps<{
  currentPage: number;
  totalPages: number;
  totalItems: number;
  canGoPrevious: boolean;
  canGoNext: boolean;
  pageButtons: PageButton[];
  isLazyMode: boolean;
  canUseLazyMode: boolean;
  visibleCount: number;
  showPagination: boolean;
}>();

defineEmits<{
  previous: [];
  next: [];
  page: [number];
  "enable-lazy": [];
  "disable-lazy": [];
}>();

/**
 * Returns a stable key for page buttons and ellipses.
 */
function pageKey(page: PageButton, index: number) {
  return page === "ellipsis" ? `ellipsis-${index}` : `page-${page}`;
}
</script>

<style scoped lang="scss">
.dog-pagination {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space);
  align-items: center;
  justify-content: space-between;
  padding-top: var(--space);
  margin-top: var(--space);

  &__pagination {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space);
    align-items: center;
    width: 100%;
  }

  &__pages {
    display: inline-flex;
    gap: var(--space-xs);
    list-style: none;
    padding: 0;
    margin: 0;
  }

  &__page-button {
    min-width: 2.75rem;
  }

  &__ellipsis {
    padding: 0 var(--space-xs);
  }

  &__meta {
    font-size: var(--font-size-xs);
  }

  &__lazy {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space);
    align-items: center;
    width: 100%;
  }


  &__lazy-toggle {
    margin-left: auto;
  }
}
</style>
