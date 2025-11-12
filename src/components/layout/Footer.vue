<template>
  <footer :class="bemm()">
    footer
  </footer>
</template>

<script lang="ts" setup>
import { useBemm } from "bemm";
const bemm = useBemm('footer');
</script>


<style lang="scss">
.footer{

}
</style>
