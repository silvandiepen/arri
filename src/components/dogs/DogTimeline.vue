<template>
  <section :class="bemm()">
    <h3 :class="bemm('title')">Timeline</h3>
    <ol :class="bemm('list')">
      <li v-for="entry in formattedEntries" :key="entry.id" :class="bemm('item')">
        <span :class="bemm('date')">{{ entry.date }}</span>
        <p :class="bemm('action')">{{ entry.action }}</p>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useBemm } from "bemm";
import type { DogTimelineEntry } from "@/types";

const props = defineProps<{
  entries: DogTimelineEntry[];
}>();

const bemm = useBemm("dog-timeline");

const formattedEntries = computed(() =>
  (props.entries ?? [])
    .slice()
    .map((entry, idx) => ({
      id: `${entry.date}-${idx}-${entry.action}`,
      date: formatDate(entry.date),
      action: entry.action,
      rawDate: entry.date,
    }))
    .sort((a, b) => new Date(a.rawDate).getTime() - new Date(b.rawDate).getTime())
);

function formatDate(value: string) {
  if (!value) return "Unknown date";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
</script>

<style lang="scss">
.dog-timeline {
  margin-top: var(--space-l);
  padding-top: var(--space);
  border-top: 1px solid color-mix(in srgb, var(--color-foreground), transparent 80%);
  display: flex;
  flex-direction: column;
  gap: var(--space);

  &__title {
    margin: 0;
    font-size: 1.15rem;
  }

  &__list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: var(--space);
  }

  &__item {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: var(--space-s);
    align-items: start;
  }

  &__date {
    font-weight: 600;
    font-size: var(--font-size-s);
    color: color-mix(in srgb, var(--color-foreground), transparent 30%);
  }

  &__action {
    margin: 0;
    line-height: 1.4;
  }
}
</style>
