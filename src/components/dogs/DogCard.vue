<template>
  <article :class="bemm('', ['', variant])" @click="onSelect">
    <img
      :class="bemm('image')"
      :src="dog.image"
      :alt="dog.name"
      loading="lazy"
      @error="onImgError"
    />
    <div :class="bemm('body')">
      <header :class="bemm('header')">
        <h3 :class="bemm('name')">{{ dog.name }}</h3>
        <small :class="bemm('meta')">{{ breeds }}</small>
      </header>
      <p :class="bemm('bio')">{{ bioSnippet }}</p>
      <div :class="bemm('tags')">
        <Badge
          :class="bemm('tag')"
          :color="energyBadge.color"
          variant="outline"
          size="small"
          :icon="Icons.ARROW_UP"
        >
          <span>Energy: {{ energyBadge.text }}</span>
        </Badge>
        <Badge :class="bemm('tag')" :color="pureBadge.color" size="small">
          <Icon :name="pureBadge.icon" />
          <span>Pure: {{ pureBadge.text }}</span>
        </Badge>
        <Badge
          v-if="dog.goodWithKids === true"
          :class="bemm('tag')"
          color="success"
          variant="outline"
          size="small"
        >
          <Icon name="check" />
          <span>Kids</span>
        </Badge>
        <Badge
          v-if="dog.goodWithDogs === true"
          :class="bemm('tag')"
          color="success"
          variant="outline"
          size="small"
        >
          <Icon name="check" />
          <span>Dogs</span>
        </Badge>
        <Badge
          v-if="dog.goodWithCats === true"
          :class="bemm('tag')"
          color="success"
          variant="outline"
          size="small"
        >
          <Icon name="check" />
          <span>Cats</span>
        </Badge>
      </div>
    </div>
  </article>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { useBemm } from "bemm";
import type { Dog } from "@/types";
import type { Color } from "@/types";
import Badge from "@/components/ui/Badge/Badge.vue";
import { Icon } from "@/components/ui/Icon";
import { Icons } from "open-icon";

const props = withDefaults(defineProps<{ dog: Dog; variant?: "tile" | "list" }>(), {
  variant: "tile",
});

const emit = defineEmits<{
  (e: "select", id: number): void;
}>();

const bemm = useBemm("dog-card");
const breeds = computed(() =>
  props.dog.breeds && props.dog.breeds.length
    ? props.dog.breeds.join(", ")
    : "Unknown breed"
);
const bioSnippet = computed(() => props.dog.bio);

const energyBadge = computed(() => {
  const level = props.dog.energyLevel;
  const map: Record<string, { color: Color; text: string }> = {
    low: { color: "secondary", text: "low" },
    medium: { color: "primary", text: "medium" },
    high: { color: "warning", text: "high" },
  };
  return (
    map[level] ??
    ({ color: "info", text: String(level) } as { color: Color; text: string })
  );
});

const pureBadge = computed(() => {
  if (props.dog.isPurebred === true)
    return { color: "success" as Color, text: "yes", icon: Icons.CHECK_M };
  if (props.dog.isPurebred === false)
    return { color: "error" as Color, text: "no", icon: Icons.MULTIPLY_M };
  return { color: "secondary" as Color, text: "unknown", icon: Icons.CIRCLED_INFO };
});

function onSelect() {
  emit("select", props.dog.id);
}

const fallbackImg = "/images/dog-fallback.svg";
function onImgError(ev: Event) {
  const img = ev.target as HTMLImageElement | null;
  if (!img) return;
  if ((img as any)._fallbackApplied) return;
  (img as any)._fallbackApplied = true;
  img.src = fallbackImg;
}
</script>

<style lang="scss">
.dog-card {
  cursor: pointer;
  background: var(--color-background);
  border-radius: var(--border-radius);

  width: 100%;
  position: relative;
  aspect-ratio: 2/3;
  overflow: hidden;

  @media screen and (max-width: 720px) {
    aspect-ratio: 1/1;
  }

  &:hover {
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);

    .dog-card__body {
      transform: translateY(0);
      background-color: color-mix(in srgb, var(--color-background), transparent 25%);
    }
    .dog-card__image {
      transform: scale(1.05);
    }
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    background: var(--color-primary);
    transition: transform 0.3s var(--bezier);
    border-radius: var(--border-radius);
  }
  &__body {
    padding: var(--space);
    display: grid;
    gap: var(--space-xs);
    margin: var(--space);
    position: absolute;
    background-color: color-mix(in srgb, var(--color-background), transparent 0%);
    backdrop-filter: blur(4px);
    position: absolute;
    bottom: 0;
    transform: translateY(calc(100% - 3.5em));
    border-radius: var(--border-radius);
    transition: transform 0.3s var(--bezier);
  }
  &__header {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
  }
  &__name {
    margin: 0;
    font-size: 1.05rem;
  }
  &__meta {
    color: color-mix(in srgb, currentColor, transparent 50%);
  }
  &__bio {
    color: color-mix(in srgb, currentColor, transparent 25%);
    font-size: 0.95rem;
    line-height: 1.35;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs);
    padding: 0;
    margin: var(--space-xs) 0 0;
  }

  &--list {
    display: grid;
    grid-template-columns: calc(var(--space) * 12) 1fr;
    gap: var(--space);
    padding: var(--space);
    aspect-ratio: unset;

    .dog-card__image {
      height: 100%;
      width: 100%;
      transform: none;
    }
    .dog-card__body {
      position: static;
      margin: 0;
      transform: none;
      background-color: transparent;
      backdrop-filter: none;
      display: flex;
      flex-direction: column;
    }
    &:hover .dog-card__body {
      transform: none;
      background-color: transparent;
    }
  }
}
</style>
