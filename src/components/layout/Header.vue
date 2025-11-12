<template>
  <header :class="bemm()">
    header
  </header>
</template>

<script lang="ts" setup>
import { useBemm } from "bemm";
const bemm = useBemm('header');
</script>


<style lang="scss">
.header{

}
</style>
