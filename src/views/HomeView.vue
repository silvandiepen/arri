<template>
  <main :class="bemm()">
    <Filters v-model="filters" :breed-options="breedOptions" />

    <section :class="bemm('status')" v-if="!isLoaded">
      <span v-if="isLoading">Loading dogs…</span>
      <span v-else-if="hasError">{{ store.error }}</span>
    </section>

    <section
      v-if="isLoaded"
      :class="bemm('list-container')"
      ref="scrollTarget"
    >
      <div :class="bemm('list-wrapper')" ref="gridContainer">
        <DogList :items="visibleItems" :loading="isLoading" />
      </div>
      <div
        v-if="showLazySentinel"
        :class="bemm('sentinel')"
        ref="sentinel"
        aria-hidden="true"
      ></div>
      <Pagination
        v-if="shouldShowFooter"
        :current-page="currentPage"
        :total-pages="totalPages"
        :total-items="store.items.length"
        :can-go-previous="canGoPrevious"
        :can-go-next="canGoNext"
        :page-buttons="pageButtons"
        :is-lazy-mode="isLazyMode"
        :can-use-lazy-mode="canUseLazyMode"
        :visible-count="visibleItems.length"
        :show-pagination="shouldShowPagination"
        @previous="goToPrevious"
        @next="goToNext"
        @page="goToPage"
        @enable-lazy="enableLazyLoad"
        @disable-lazy="disableLazyLoad"
      />
    </section>
  </main>
</template>

<script lang="ts" setup>
import { onMounted, onBeforeUnmount, computed, ref, watch } from "vue";
import { useBemm } from "bemm";
import { useDogsStore } from "@/stores/dogs";
import DogList from "@/components/dogs/DogList.vue";
import Filters from "@/components/dogs/Filters.vue";
import type { DogFiltersState } from "@/types/DogFilters";
import { createDogFiltersState } from "@/types/DogFilters";
import Pagination from "@/components/dogs/Pagination.vue";
import { useDogPagination } from "@/composables/useDogPagination";
import { useUi } from "@/utils";
import type { Dog } from "@/types";

const bemm = useBemm("home-view");
const store = useDogsStore();
const ui = useUi();
const isTileMode = computed(() => ui.listMode.value === "tile");
const isLoading = computed(() => store.status === "loading");
const isLoaded = computed(() => store.status === "loaded");
const hasError = computed(() => store.status === "error");
const filters = ref<DogFiltersState>(createDogFiltersState());

const pagination = useDogPagination({
  items: computed(() => store.items),
  isTileMode,
});

const {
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
  currentPage,
  totalPages,
  goToPage,
  goToNext,
  goToPrevious,
  enableLazyLoad,
  disableLazyLoad,
} = pagination;
const breedOptions = ref<string[]>([]);

const SORT_PARAMS = { sortBy: "intakeDate", order: "desc" } as const;
const FETCH_DELAY = 300;
let fetchTimeout: ReturnType<typeof setTimeout> | null = null;

watch(filters, () => {
  scheduleFetch();
});

onMounted(async () => {
  await fetchDogsWithFilters();
});

onBeforeUnmount(() => {
  if (fetchTimeout) {
    clearTimeout(fetchTimeout);
    fetchTimeout = null;
  }
});

function scheduleFetch() {
  if (fetchTimeout) clearTimeout(fetchTimeout);
  fetchTimeout = setTimeout(() => {
    fetchTimeout = null;
    fetchDogsWithFilters();
  }, FETCH_DELAY);
}

async function fetchDogsWithFilters() {
  const params = {
    ...SORT_PARAMS,
    ...mapFiltersToQuery(filters.value),
  };
  try {
    await store.fetchDogs(params);
    updateBreedOptions(store.items);
  } catch (err) {
    console.error(err);
  }
}

function mapFiltersToQuery(state: DogFiltersState) {
  const params: Record<string, string | boolean | null | string[]> = {};
  const q = state.query.trim();
  if (q) params.q = q;
  if (state.breeds.length) params.breed = state.breeds;
  if (state.energyLevels.length) params.energyLevel = state.energyLevels;
  if (state.purebred === "true") params.isPurebred = true;
  else if (state.purebred === "false") params.isPurebred = false;
  else if (state.purebred === "unknown") params.isPurebred = null;
  if (state.goodWith.kids) params.goodWithKids = true;
  if (state.goodWith.dogs) params.goodWithDogs = true;
  if (state.goodWith.cats) params.goodWithCats = true;
  return params;
}

function updateBreedOptions(dogs: Dog[]) {
  if (!Array.isArray(dogs)) return;
  const next = new Set(breedOptions.value);
  dogs.forEach((dog) => {
    (dog.breeds || []).forEach((breed) => {
      if (breed) next.add(breed);
    });
  });
  breedOptions.value = Array.from(next).sort((a, b) => a.localeCompare(b));
}
</script>

<style lang="scss">
.home-view {
  padding: var(--spacing);
  display: flex;
  flex-direction: column;
  gap: var(--space);
  @media screen and (max-width: 720px) {
    padding: var(--space);
  }
  &__status {
    padding: 0.5rem;
    color: #666;
  }
  &__list-container {
    display: flex;
    flex-direction: column;
    gap: var(--space);
    border-top: 1px solid transparent;
  }
  &__list-wrapper {
    width: 100%;
  }
  &__sentinel {
    width: 100%;
    height: 1px;
  }
}
</style>
