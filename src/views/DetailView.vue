<template>
  <main :class="bemm()">
    detail
  </main>
</template>

<script lang="ts" setup>
import { useBemm } from "bemm";
const bemm = useBemm('detail-view');
</script>


<style lang="scss">
.detail-view{

}
</style>
