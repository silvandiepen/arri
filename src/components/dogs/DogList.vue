<template>
  <section :class="bemm()" ref="listRoot">
    <header :class="bemm('toolbar')">
      <div :class="bemm('spacer')" />
      <div :class="bemm('views')">
        <Button
          :class="bemm('view', { m: 'tile', s: isTile })"
          :variant="isTile ? ButtonVariant.SOLID : ButtonVariant.GHOST"
          :icon-only="true"
          :color="ButtonColor.PRIMARY"
          :icon="Icons.BOARD_MULTI"
          @click="ui.setListMode('tile')"
          title="Tiles"
        ></Button>
        <Button
          :class="bemm('view', { m: 'list', s: isList })"
          :variant="isList ? ButtonVariant.SOLID : ButtonVariant.GHOST"
          :icon-only="true"
          :color="ButtonColor.PRIMARY"
          :icon="Icons.TEXT_ALIGN_JUSTIFY"
          @click="ui.setListMode('list')"
          title="List"
        ></Button>
      </div>
    </header>

    <div v-if="!items.length && !loading" :class="bemm('empty')">No dogs available.</div>

    <div v-else :class="gridClass">
      <DogCard
        v-for="d in items"
        :key="d.id"
        :dog="d"
        :variant="mode"
        @select="onSelect"
      />
    </div>
  </section>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { useBemm } from "bemm";
import DogCard from "./DogCard.vue";
import type { Dog } from "@/types";
import { useRouter } from "vue-router";
import Button from "@/components/ui/Button/Button.vue";
import { Icons } from "open-icon";
import { ButtonColor, ButtonVariant } from "../ui/Button";
import { useUi } from "@/utils";

const props = defineProps<{
  items: Dog[];
  loading?: boolean;
}>();

const router = useRouter();
const ui = useUi();
const mode = ui.listMode;
const isTile = computed(() => ui.listMode.value === "tile");
const isList = computed(() => ui.listMode.value === "list");

const bemm = useBemm("dog-list");
const gridClass = computed(() => (isTile.value ? bemm("grid") : bemm("rows")));

/**
 * Navigates to the detail screen when a card is selected.
 */
function onSelect(id: number) {
  router.push({ name: "detail", params: { id } });
}
</script>

<style lang="scss">
.dog-list {
  display: grid;
  gap: var(--space);
  &__toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  &__spacer {
    flex: 1;
  }
  &__views {
    display: inline-flex;
    gap: var(--space-xs);
  }
  &__view {
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    padding: var(--space-xs) var(--space-s);
    border-radius: var(--border-radius-s);
    cursor: pointer;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: var(--space);
  }
  &__rows {
    display: grid;
    gap: var(--space-s);
  }
  &__empty {
    color: #6b7280;
    padding: var(--space) 0;
  }
}
</style>
