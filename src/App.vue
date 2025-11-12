<template>
  <div :class="bemm()">
    <Header />
    <RouterView />
    <Footer />
    <!-- Global portals -->
    <Popup />
    <Toast />
  </div>
</template>

<script setup lang="ts">
import { useBemm } from 'bemm'
import Header from '@/components/layout/Header.vue'
import Footer from '@/components/layout/Footer.vue'
import { default as Popup } from '@/components/feedback/Popup/Popup.vue'
import Toast from '@/components/feedback/Toast/Toast.vue'

const { bemm } = useBemm('ws-app')
</script>

<style lang="scss">
@use "./assets/styles/app.scss" as *;
@use "./assets/styles/colormode.scss" as *;
@include app();
@include colorMode();
</style>
