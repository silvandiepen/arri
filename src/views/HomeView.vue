<template>
  <main :class="bemm()">
    home
  </main>
</template>

<script lang="ts" setup>
import { useBemm } from "bemm";
const bemm = useBemm('home-view');
</script>


<style lang="scss">
.home-view{

}
</style>
