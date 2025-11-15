<template>
  <main :class="bemm()">
    <section :class="bemm('status')" v-if="isLoading">Loading…</section>
    <section :class="bemm('status')" v-else-if="error">{{ error }}</section>

    <section v-else-if="dog" :class="bemm('content')">
      <div :class="bemm('media')">
        <img
          :src="dog.image"
          :alt="dog.name"
          :class="bemm('image')"
          @error="onImgError"
        />
      </div>
      <div :class="bemm('body')">
        <header :class="bemm('header')">
          <h1 :class="bemm('name')">{{ dog.name }}</h1>
          <div :class="bemm('meta')">
            <Badge :class="bemm('tag')" color="primary" variant="outline" size="small" :icon="Icons.TWO_DOTS_DIAGONAL_MINOR">
              <span>{{ breedLabel }}</span>
            </Badge>
            <Badge :class="bemm('tag')" :color="pureBadge.color" size="small">
              <Icon :name="pureBadge.icon" />
              <span>Pure: {{ pureBadge.text }}</span>
            </Badge>
            <Badge
              :class="bemm('tag')"
              :color="energyBadge.color"
              variant="outline"
              size="small"
            >
              <Icon name="zap" />
              <span>Energy: {{ energyBadge.text }}</span>
            </Badge>
          </div>
        </header>

        <div :class="bemm('grid')">
          <div :class="bemm('section')">
            <h3 :class="bemm('section-title')">About</h3>
            <p :class="bemm('bio')">{{ dog.bio }}</p>
            <ul :class="bemm('facts')">
              <li>
                <strong>Born:</strong>
                {{ dog.birthDate ? formatDate(dog.birthDate) : "Unknown" }}
                <span v-if="!dog.birthDate && dog.ageEstimate"
                  >(~{{ dog.ageEstimate }})</span
                >
              </li>
              <li><strong>Intake:</strong> {{ formatDate(dog.intakeDate) }}</li>
              <li><strong>Character:</strong> {{ dog.character }}</li>
              <li><strong>Behaviour:</strong> {{ dog.behaviour }}</li>
            </ul>
          </div>

          <div :class="bemm('section')">
            <h3 :class="bemm('section-title')">Suitability</h3>
            <div :class="bemm('tags')">
              <Badge
                :class="bemm('tag')"
                :color="dog.goodWithKids ? 'success' : 'warning'"
                variant="outline"
                size="small"
              >
                <Icon :name="dog.goodWithKids ? 'check' : 'x'" />
                <span>Kids</span>
              </Badge>
              <Badge
                :class="bemm('tag')"
                :color="dog.goodWithDogs ? 'success' : 'warning'"
                variant="outline"
                size="small"
              >
                <Icon :name="dog.goodWithDogs ? 'check' : 'x'" />
                <span>Other dogs</span>
              </Badge>
              <Badge
                :class="bemm('tag')"
                :color="dog.goodWithCats ? 'success' : 'warning'"
                variant="outline"
                size="small"
              >
                <Icon :name="dog.goodWithCats ? 'check' : 'x'" />
                <span>Cats</span>
              </Badge>
            </div>
          </div>
        </div>

        <DogTimeline v-if="timelineEntries.length" :entries="timelineEntries" />

        <div :class="bemm('actions')">
          <Button
            :variant="ButtonVariant.OUTLINE"
            :class="bemm('back')"
            @click="goBack"
            :icon="Icons.CHEVRON_LEFT"
            >Back to overview</Button
          >
        </div>
      </div>
    </section>
  </main>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref } from "vue";
import { useBemm } from "bemm";
import { useRoute, useRouter } from "vue-router";
import { useDogsStore } from "@/stores/dogs";
import type { Color } from "@/types";
import Badge from "@/components/ui/Badge/Badge.vue";
import { Icon } from "@/components/ui/Icon";
import Button from "@/components/ui/Button/Button.vue";
import { ButtonVariant } from "@/components/ui/Button";
import { Icons } from "open-icon";
import DogTimeline from "@/components/dogs/DogTimeline.vue";

const bemm = useBemm("detail-view");
const route = useRoute();
const router = useRouter();
const store = useDogsStore();
const error = ref<string | null>(null);
const isLoading = computed(() => store.status === "loading");
const id = computed(() => Number(route.params.id));
const dog = computed(() => store.byId(id.value));
const timelineEntries = computed(() => dog.value?.timeline ?? []);

onMounted(async () => {
  if (!dog.value) {
    try {
      await store.fetchDogs(undefined, true);
      if (!store.byId(id.value)) error.value = "Dog not found";
    } catch (e: any) {
      error.value = e?.message || "Failed to load";
    }
  }
});

const breedLabel = computed(() =>
  dog.value?.breeds?.length ? dog.value!.breeds.join(", ") : "Unknown breed"
);

const energyBadge = computed(() => {
  const level = dog.value?.energyLevel ?? "medium";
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
  const val = dog.value?.isPurebred;
  if (val === true) return { color: "success" as Color, text: "yes", icon: "check" };
  if (val === false) return { color: "error" as Color, text: "no", icon: "x" };
  return { color: "secondary" as Color, text: "unknown", icon: "information" };
});

function formatDate(s: string) {
  try {
    return new Date(s).toLocaleDateString();
  } catch {
    return s;
  }
}

function goBack() {
  router.back();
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
.detail-view {
  padding: var(--spacing);
  display: grid;
  gap: var(--space);

  &__status {
    padding: var(--space-s);
    color: #666;
  }

  &__content {
    display: flex;
    align-items: flex-start;
    gap: var(--space-l);
    grid-template-columns: 1fr;
    background-color: var(--color-background);
    padding: var(--space-l);
    border-radius: var(--border-radius-l);
  }

  &__media {
    width: 100%;
    border-radius: var(--border-radius);
    overflow: hidden;
    background: var(--color-surface);
    height: fit-content;
  }

  &__image {
    display: block;
    width: 100%;
    height: auto;
    object-fit: cover;
    max-height: 50vh;
  }

  &__body {
    display: grid;
    gap: var(--space);
  }

  &__header {
    display: grid;
    gap: var(--space-xs);
  }

  &__name {
    margin: 0;
    font-size: 1.5rem;
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs);
  }

  &__grid {
    display: flex;
    flex-direction: column;
    gap: var(--space);

  }

  &__section {
    display: flex;
    flex-direction: column;
    gap: var(--space-s);
  }

  &__section-title {
    margin: 0;
    font-size: 1rem;
    color: color-mix(in srgb, currentColor, transparent 30%);
  }

  &__bio {
    margin: 0;
  }

  &__facts {
    margin: 0;
    padding-left: var(--space);
    display: grid;
    gap: var(--space-xs);
    list-style-type:none;
    margin: 0;
    padding: 0;
    color: color-mix(in srgb, var(--color-foreground), transparent 50%);

    li+li{margin-top: 1em};
    strong{
      display: block;
      font-size: .875em;
      color: var(--color-foreground);
    }

  }
  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs);
  }
  &__actions {
    display: flex;
    gap: var(--space);
  }

  @media (max-width: 960px) {
    border: 2px solid red;
    &__content {
      flex-direction: column;
    }
  }
}
</style>
