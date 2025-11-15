<template>
  <section :class="bemm()">
    <div :class="bemm('row')">
      <SearchInput
        v-model.trim="query"
        :class="bemm('search')"
        placeholder="Search by name, breed, or traits"
        aria-label="Search dogs"
      />
    </div>

    <div :class="bemm('groups')">
      <div :class="bemm('group', ['','breeds'])">
        <div :class="bemm('group-header')">
          <ContextPanel
            ref="searchPanelRef"
            :config="searchContextConfig"
            :class="bemm('filter-panel')"
          >
            <template #default>
              <Button
                size="small"
                :variant="filters.breeds.length ? ButtonVariant.SOLID : ButtonVariant.OUTLINE"
              >
                {{ breedSummary }}
              </Button>
            </template>
            <template #content>
              <div :class="bemm('panel-content')">
                <SearchInput
                  v-model.trim="breedQuery"
                  :class="bemm('breed-search')"
                  placeholder="Type to search for breeds."
                  aria-label="Filter breeds"
                  @focus="handleBreedSearchFocus"
                />
                <p v-if="!hasBreedQuery" :class="bemm('hint')">
                  Start typing to show matching breeds.
                </p>
                <OptionInput
                  v-else-if="visibleBreedOptions.length"
                  v-model="breedSelection"
                  label="Matching breeds"
                  :options="visibleBreedOptions"
                  :multi="true"
                  variant="pills"
                  size="small"
                />
                <p v-else :class="bemm('empty')">No breeds found.</p>
                <Button
                  v-if="hasBreedQuery && canShowMoreBreeds"
                  size="small"
                  :variant="ButtonVariant.GHOST"
                  :class="bemm('show-more')"
                  @click="showMoreBreeds"
                >
                  Show more
                </Button>
                <Button
                  v-if="breedSelection.length"
                  size="small"
                  :color="ButtonColor.PRIMARY"
                  :variant="ButtonVariant.GHOST"
                  @click="clearSelectedBreeds"
                >
                  Clear breeds
                </Button>
                <Button
                  size="small"
                  :variant="ButtonVariant.GHOST"
                  @click="openBreedsPopup"
                  :disabled="!allBreeds.length"
                >
                  Show all
                </Button>
              </div>
            </template>
          </ContextPanel>
        </div>
      </div>

      <div :class="bemm('group')">
        <div :class="bemm('group-header')">
          <ContextPanel
            ref="energyPanelRef"
            :config="energyContextConfig"
            :class="bemm('filter-panel')"
          >
            <template #default>
              <Button
                size="small"
                :variant="filters.energyLevels.length ? ButtonVariant.SOLID : ButtonVariant.OUTLINE"
              >
                {{ energySummary }}
              </Button>
            </template>
            <template #content>
              <div :class="bemm('panel-content')">
                <OptionInput
                  v-model="energyLevels"
                  label="Select energy levels"
                  :options="energyOptions"
                  :multi="true"
                  variant="pills"
                  size="small"
                />
                <Button
                  size="small"
                  :color="ButtonColor.PRIMARY"
                  :variant="ButtonVariant.GHOST"
                  @click="clearEnergyFilters"
                >
                  Clear
                </Button>
              </div>
            </template>
          </ContextPanel>
        </div>
      </div>

      <div :class="bemm('group')">
        <div :class="bemm('group-header')">
          <ContextPanel
            ref="goodWithPanelRef"
            :config="goodWithContextConfig"
            :class="bemm('filter-panel')"
          >
            <template #default>
              <Button
                size="small"
                :variant="hasGoodWithSelection ? ButtonVariant.SOLID : ButtonVariant.OUTLINE"
              >
                {{ goodWithSummary }}
              </Button>
            </template>
            <template #content>
              <div :class="bemm('panel-content')">
                <OptionInput
                  v-model="goodWithSelection"
                  label="Select compatibility"
                  :options="compatibilityOptions"
                  :multi="true"
                  variant="pills"
                  size="small"
                />
                <Button
                  size="small"
                  :color="ButtonColor.PRIMARY"
                  :variant="ButtonVariant.GHOST"
                  @click="clearGoodWithFilters"
                >
                  Clear
                </Button>
              </div>
            </template>
          </ContextPanel>
        </div>
      </div>

      <div :class="bemm('group')">
        <div :class="bemm('group-header')">
          <ContextPanel
            ref="purebredPanelRef"
            :config="purebredContextConfig"
            :class="bemm('filter-panel')"
          >
            <template #default>
              <Button
                size="small"
                :variant="filters.purebred !== 'any' ? ButtonVariant.SOLID : ButtonVariant.OUTLINE"
              >
                {{ purebredSummary }}
              </Button>
            </template>
            <template #content>
              <div :class="bemm('panel-content')">
                <OptionInput
                  v-model="purebredSelection"
                  label="Select status"
                  :options="purebredOptions"
                  variant="pills"
                  size="small"
                />
                <Button
                  size="small"
                  :color="ButtonColor.PRIMARY"
                  :variant="ButtonVariant.GHOST"
                  @click="clearPurebredFilter"
                >
                  Clear
                </Button>
              </div>
            </template>
          </ContextPanel>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch, type Ref } from "vue";
import { useBemm } from "bemm";
import SearchInput from "@/components/forms/SearchInput/SearchInput.vue";
import Button from "@/components/ui/Button/Button.vue";
import { ButtonColor, ButtonVariant } from "@/components/ui/Button";
import OptionInput from "@/components/forms/OptionInput/OptionInput.vue";
import type { OptionInputOption } from "@/components/forms/OptionInput/OptionInput.model";
import type { DogFiltersState, PurebredFilterValue } from "@/types/DogFilters";
import { createDogFiltersState } from "@/types/DogFilters";
import type { EnergyLevel } from "@/types";
import { popupService } from "@/components/feedback/Popup/Popup.service";
import BreedSelectionPopup from "./BreedSelectionPopup.vue";
import ContextPanel from "@/components/feedback/ContextMenu/ContextPanel.vue";
import {
  ContextPanelClickMode,
  ContextPanelPosition,
} from "@/components/feedback/ContextMenu/ContextPanel.model";

const bemm = useBemm("dog-filters");
const filtersModel = defineModel<DogFiltersState>({ required: false });
const filters = ref(createDogFiltersState());

watch(filtersModel, (next) => {
  if (next) {
    filters.value = next;
  }
});

watch(
  filters,
  (next) => {
    filtersModel.value = next;
  },
  { deep: true }
);
const props = withDefaults(defineProps<{ breedOptions?: string[] }>(), {
  breedOptions: () => [],
});
const BREED_BATCH_SIZE = 8;
const breedQuery = ref("");
const visibleBreedCount = ref(BREED_BATCH_SIZE);
const searchPanelRef = ref<InstanceType<typeof ContextPanel> | null>(null);
const energyPanelRef = ref<InstanceType<typeof ContextPanel> | null>(null);
const goodWithPanelRef = ref<InstanceType<typeof ContextPanel> | null>(null);
const purebredPanelRef = ref<InstanceType<typeof ContextPanel> | null>(null);

const searchContextConfig = {
  id: "breed-search-panel",
  position: ContextPanelPosition.BOTTOM_LEFT,
  clickMode: ContextPanelClickMode.SHORT,
};
const energyContextConfig = {
  id: "energy-panel",
  position: ContextPanelPosition.BOTTOM_LEFT,
  clickMode: ContextPanelClickMode.SHORT,
};
const goodWithContextConfig = {
  id: "goodwith-panel",
  position: ContextPanelPosition.BOTTOM_LEFT,
  clickMode: ContextPanelClickMode.SHORT,
};
const purebredContextConfig = {
  id: "purebred-panel",
  position: ContextPanelPosition.BOTTOM_LEFT,
  clickMode: ContextPanelClickMode.SHORT,
};

const energyOptions: Array<{ label: string; value: EnergyLevel }> = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
];

const compatibilityOptions: Array<{ value: keyof DogFiltersState["goodWith"]; label: string }> = [
  { value: "kids", label: "Kids" },
  { value: "dogs", label: "Dogs" },
  { value: "cats", label: "Cats" },
];

const purebredOptions: Array<{ label: string; value: PurebredFilterValue }> = [
  { label: "Any", value: "any" },
  { label: "Purebred", value: "true" },
  { label: "Mixed", value: "false" },
  { label: "Unknown", value: "unknown" },
];

const query = computed({
  get: () => filters.value.query,
  set: (value: string) => updateFilters({ query: value }),
});

const allBreeds = computed(() => {
  const set = new Set<string>();
  props.breedOptions.forEach((breed) => {
    if (breed) set.add(breed);
  });
  return Array.from(set).sort((a, b) => a.localeCompare(b));
});

const hasBreedQuery = computed(() => breedQuery.value.trim().length > 0);

const filteredBreeds = computed(() => {
  const search = breedQuery.value.trim().toLowerCase();
  if (!search) return [];
  return allBreeds.value.filter((breed) => breed.toLowerCase().includes(search));
});

const visibleBreedOptions = computed(() =>
  filteredBreeds.value.slice(0, visibleBreedCount.value).map((label) => ({
    label,
    value: label,
  }))
);

const canShowMoreBreeds = computed(
  () => visibleBreedCount.value < filteredBreeds.value.length
);

const breedSelection = computed<string[]>({
  get: () => filters.value.breeds,
  set: (value) =>
    updateFilters({
      breeds: Array.isArray(value) ? value : [],
    }),
});

const selectedBreedOptions = computed(() =>
  breedSelection.value.map((label) => ({ label, value: label }))
);

const breedSummary = computed(() => {
  if (!filters.value.breeds.length) return "Breeds: Any";
  return `Breeds: ${filters.value.breeds.length} selected`;
});

const energySummary = computed(() => {
  const levels = filters.value.energyLevels;
  if (!levels.length) return "Energy: Any";
  return `Energy: ${levels.map(formatEnergyLabel).join(", ")}`;
});

const goodWithSummary = computed(() => {
  const selected = compatibilityOptions
    .filter((option) => filters.value.goodWith[option.value])
    .map((option) => option.label);
  if (!selected.length) return "Good with: Any";
  return `Good with: ${selected.join(", ")}`;
});

const purebredSummary = computed(() => {
  const map: Record<PurebredFilterValue, string> = {
    any: "Purebred: Any",
    true: "Purebred: Yes",
    false: "Purebred: No",
    unknown: "Purebred: Unknown",
  };
  return map[filters.value.purebred];
});

const hasGoodWithSelection = computed(() =>
  compatibilityOptions.some((option) => filters.value.goodWith[option.value])
);

const energyLevels = computed<string[]>({
  get: () => filters.value.energyLevels,
  set: (value) => {
    const list = Array.isArray(value) ? (value as EnergyLevel[]) : [];
    updateFilters({ energyLevels: list });
  },
});

const goodWithSelection = computed<string[]>({
  get: () =>
    (Object.entries(filters.value.goodWith) as Array<
      [keyof DogFiltersState["goodWith"], boolean]
    >)
      .filter(([, selected]) => selected)
      .map(([key]) => key),
  set: (value) => {
    const selections = new Set(Array.isArray(value) ? value : []);
    updateFilters({
      goodWith: {
        kids: selections.has("kids"),
        dogs: selections.has("dogs"),
        cats: selections.has("cats"),
      },
    });
  },
});

const purebredSelection = computed<PurebredFilterValue>({
  get: () => filters.value.purebred,
  set: (value) => {
    updateFilters({ purebred: value ?? "any" });
  },
});

const activeFilterCount = computed(() => {
  const state = filters.value;
  let count = 0;
  if (state.query.trim()) count += 1;
  count += state.breeds.length;
  count += state.energyLevels.length;
  if (state.purebred !== "any") count += 1;
  (["kids", "dogs", "cats"] as const).forEach((key) => {
    if (state.goodWith[key]) count += 1;
  });
  return count;
});

const hasActiveFilters = computed(() => activeFilterCount.value > 0);

function updateFilters(partial: Partial<DogFiltersState>) {
  filters.value = {
    ...filters.value,
    ...partial,
  };
}

function resetFilters() {
  filters.value = createDogFiltersState();
}

function showMoreBreeds() {
  if (!hasBreedQuery.value) return;
  visibleBreedCount.value += BREED_BATCH_SIZE;
}

function clearSelectedBreeds() {
  if (!breedSelection.value.length) return;
  updateFilters({ breeds: [] });
}

function clearEnergyFilters() {
  if (!filters.value.energyLevels.length) return;
  updateFilters({ energyLevels: [] });
}

function clearGoodWithFilters() {
  if (
    !filters.value.goodWith.kids &&
    !filters.value.goodWith.dogs &&
    !filters.value.goodWith.cats
  )
    return;
  updateFilters({
    goodWith: {
      kids: false,
      dogs: false,
      cats: false,
    },
  });
}

function clearPurebredFilter() {
  if (filters.value.purebred === "any") return;
  updateFilters({ purebred: "any" });
}

function openSearchResultsPanel() {
  searchPanelRef.value?.open?.();
}

function closeSearchResultsPanel() {
  searchPanelRef.value?.close?.();
}

function handleBreedSearchFocus() {
  if (!hasBreedQuery.value) {
    openSearchResultsPanel();
  }
}

function openBreedsPopup() {
  if (!allBreeds.value.length) return;
  const popupId = crypto.randomUUID();
  popupService.showPopup({
    id: popupId,
    title: "All breeds",
    component: BreedSelectionPopup,
    props: {
      options: allBreeds.value,
      selected: breedSelection.value,
      popupId,
    },
    on: {
      submit(values: string[]) {
        updateFilters({ breeds: values });
      },
    },
  });
}

watch(breedQuery, () => {
  const trimmed = breedQuery.value.trim();
  if (trimmed) {
    openSearchResultsPanel();
  } else {
    closeSearchResultsPanel();
  }

  visibleBreedCount.value = BREED_BATCH_SIZE;
});

function formatEnergyLabel(level: string) {
  return level.charAt(0).toUpperCase() + level.slice(1);
}

watch(
  () => props.breedOptions,
  () => {
    visibleBreedCount.value = BREED_BATCH_SIZE;
  }
);
</script>

<style lang="scss">
.dog-filters {
  background: color-mix(in srgb, var(--color-secondary), transparent 75%);
  border-radius: var(--border-radius-l);
  padding: var(--space);
  display: flex;
  gap: var(--space-l);
  align-items: center;
  justify-content: space-between;

  @media screen and (max-width: 720px) {
    padding: var(--space);
  }

  &__row {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-s);
    align-items: center;
  }

  &__search {
min-width: 160px;
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: var(--space-s);
    margin-left: auto;
    flex-wrap: wrap;
  }

  &__groups {
    display: flex;
    gap: var(--space-s);
    flex-wrap: wrap;
  }

  &__group {
    display: flex;
    flex-direction: column;
    gap: var(--space-s);
  }

  &__group-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-s);
  }

  &__group-actions {
    display: inline-flex;
    gap: var(--space-xs);
    align-items: center;
  }

  &__breed-search {
    width: 100%;
  }

  &__search-panel {
    width: 100%;
  }

  &__search-results {
    display: flex;
    flex-direction: column;
    gap: var(--space-s);
    min-width: min(320px, 80vw);
  }

  &__show-more {
    align-self: flex-start;
  }

  &__empty {
    font-size: var(--font-size-s);
    color: color-mix(in srgb, var(--color-foreground), transparent 45%);
    margin: 0;
  }

  &__hint {
    font-size: var(--font-size-xs);
    color: color-mix(in srgb, var(--color-foreground), transparent 45%);
    margin: 0;
  }

  &__selected-panel {
    display: inline-flex;
  }

  &__selected-list {
    display: flex;
    flex-direction: column;
    gap: var(--space-s);
    min-width: min(260px, 60vw);
  }

  &__filter-panel {
    display: inline-flex;
  }

  &__panel-content {
    display: flex;
    flex-direction: column;
    gap: var(--space-s);
    min-width: min(260px, 70vw);
  }
}
</style>
