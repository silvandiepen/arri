<template>
  <main :class="bemm()">
    <section :class="bemm('status')" v-if="!isLoaded">
      <span v-if="isLoading">Loading dogs…</span>
      <span v-else-if="hasError">{{ store.error }}</span>
    </section>
    <DogList v-if="isLoaded" :items="store.items" :loading="isLoading" />
  </main>
</template>

<script lang="ts" setup>
import { onMounted, computed } from "vue";
import { useBemm } from "bemm";
import { useDogsStore } from "@/stores/dogs";
import DogList from "@/components/dogs/DogList.vue";

const bemm = useBemm("home-view");
const store = useDogsStore();
const isLoading = computed(() => store.status === "loading");
const isLoaded = computed(() => store.status === "loaded");
const hasError = computed(() => store.status === "error");
onMounted(async () => {
  await store.fetchDogs({ sortBy: "intakeDate", order: "desc" }, true).catch(() => {});
});
</script>

<style lang="scss">
.home-view {
  padding: var(--spacing);
  @media screen and (max-width: 720px) {
    padding: var(--space);
  }
  &__status {
    padding: 0.5rem;
    color: #666;
  }
}
</style>
