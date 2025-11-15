<template>
  <section :class="bemm()">
    <SearchInput
      v-model.trim="query"
      :class="bemm('search')"
      placeholder="Search breeds"
      aria-label="Search breeds"
    />

    <div :class="bemm('list')">
      <OptionInput
        v-if="optionsList.length"
        v-model="selection"
        :options="optionsList"
        :multi="true"
        variant="pills"
        size="small"
      />
      <p v-else :class="bemm('empty')">No breeds found.</p>
    </div>

    <footer :class="bemm('actions')">
      <Button size="small" :variant="ButtonVariant.GHOST" @click="close">Cancel</Button>
      <Button size="small" @click="submit">Apply</Button>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { computed, inject, ref, watch } from "vue";
import { useBemm } from "bemm";
import SearchInput from "@/components/forms/SearchInput/SearchInput.vue";
import OptionInput from "@/components/forms/OptionInput/OptionInput.vue";
import Button from "@/components/ui/Button/Button.vue";
import { ButtonVariant } from "@/components/ui/Button";
import { popupService } from "../feedback/Popup";

const props = defineProps<{
  options: string[];
  selected: string[];
  popupId?: string;
}>();

const emit = defineEmits<{
  submit: [values: string[]];
}>();

const bemm = useBemm("breed-popup");
const query = ref("");
const selection = ref<string[]>([...props.selected]);
const injectedService = inject<any>("popupService", null);
const service = injectedService || popupService;

watch(
  () => props.selected,
  (next) => {
    selection.value = [...next];
  }
);

const normalizedOptions = computed(() =>
  Array.from(new Set(props.options)).sort((a, b) => a.localeCompare(b))
);

const optionsList = computed(() => {
  const search = query.value.trim().toLowerCase();
  const items = normalizedOptions.value;
  const filtered = search
    ? items.filter((opt) => opt.toLowerCase().includes(search))
    : items;
  return filtered.map((label) => ({ label, value: label }));
});

function submit() {
  emit("submit", [...selection.value]);
  close();
}

function close() {
  if (props.popupId) {
    service.closePopup({ id: props.popupId });
  } else {
    service.closePopup({});
  }
}
</script>

<style lang="scss">
.breed-popup {
  display: flex;
  flex-direction: column;
  gap: var(--space);
  width: min(480px, 90vw);

  &__list {
    max-height: 320px;
    overflow-y: auto;
    padding-right: var(--space-xs);
  }

  &__search {
    width: 100%;
  }

  &__empty {
    font-size: var(--font-size-s);
    color: color-mix(in srgb, var(--color-foreground), transparent 45%);
    margin: 0;
  }

  &__actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-s);
  }
}
</style>
