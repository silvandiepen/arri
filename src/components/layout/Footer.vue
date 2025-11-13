<template>
  <footer :class="bemm()">
    <div :class="bemm('container')">
      <div :class="bemm('logo-section')">
        <router-link to="/" :class="bemm('logo')">
          <Logo :class="bemm('logo-image')"></Logo>
          <span :class="bemm('logo-text')">Wooff</span>
        </router-link>
      </div>

      <div :class="bemm('links-section')">
        <div :class="bemm('link-group')">
          <h4 :class="bemm('link-title')">Navigation</h4>
          <router-link :class="bemm('link')" to="/">Home</router-link>
          <router-link :class="bemm('link')" to="/about">About</router-link>
        </div>

        <div :class="bemm('link-group')">
          <h4 :class="bemm('link-title')">Resources</h4>
          <a :class="bemm('link')" href="https://github.com" target="_blank" rel="noopener">GitHub</a>
          <a :class="bemm('link')" href="https://vuejs.org" target="_blank" rel="noopener">Vue.js</a>
          <a :class="bemm('link')" href="https://bemm.sil.mt" target="_blank" rel="noopener">Bemm</a>
          <a :class="bemm('link')" href="https://www.open-icon.org" target="_blank" rel="noopener">Open Icon</a>
        </div>

        <div :class="bemm('link-group')">
          <h4 :class="bemm('link-title')">Connect</h4>
          <a :class="bemm('link')" href="https://sil.mt" target="_blank" rel="noopener">Sil</a>
          <a :class="bemm('link')" href="https://x.com/silvandiepen" target="_blank" rel="noopener">X</a>
          <a :class="bemm('link')" href="https://linkedin.com/in/silvandiepen" target="_blank" rel="noopener">LinkedIn</a>
          <a :class="bemm('link')" href="https://github.com/silvandiepen" target="_blank" rel="noopener">GitHub</a>
          <a :class="bemm('link')" href="mailto:me@sil.mt">Contact</a>
        </div>
      </div>
    </div>

    <div :class="bemm('bottom')">
      <p :class="bemm('copyright')">&copy; {{ currentYear }} Wooff. All rights reserved.</p>
    </div>
  </footer>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useBemm } from "bemm";
import Logo from "@/components/Logo.vue";

const bemm = useBemm('footer');
const currentYear = computed(() => new Date().getFullYear());
</script>

<style lang="scss">
.footer {
  background-color: color-mix(in srgb, var(--color-background), var(--color-primary) 5%);
  border-top: 1px solid color-mix(in srgb, var(--color-border), transparent 50%);
  margin-top: auto;

  &__container {
    padding: var(--space-l) var(--space);
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: var(--space-l);
    max-width: 1200px;
    margin: 0 auto;
  }

  &__logo-section {
    display: flex;
    align-items: flex-start;
  }

  &__logo {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    text-decoration: none;
    color: currentColor;
  }

  &__logo-text {
    font-size: 1.25em;
    font-weight: 900;
    transform: rotate(-2deg);
  }

  &__logo-image {
    display: block;
    width: 2.5em;
    height: 2.5em;
    color: var(--color-primary);
  }

  &__links-section {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: var(--space-l);
  }

  &__link-group {
    display: flex;
    flex-direction: column;
    gap: var(--space-s);
  }

  &__link-title {
    font-size: 0.875em;
    font-weight: 600;
    color: var(--color-primary);
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  &__link {
    color: var(--color-text-tertiary);
    text-decoration: none;
    font-size: 0.875em;
    transition: color 0.2s ease;

    &:hover {
      color: var(--color-primary);
    }
  }

  &__bottom {
    padding: var(--space) var(--space);
    border-top: 1px solid color-mix(in srgb, var(--color-border), transparent 75%);
    text-align: center;
  }

  &__copyright {
    margin: 0;
    font-size: 0.75em;
    color: var(--color-text-tertiary);
  }
}

@media (max-width: 768px) {
  .footer {
    &__container {
      grid-template-columns: 1fr;
      gap: var(--space);
    }

    &__logo-section {
      justify-content: center;
    }

    &__links-section {
      grid-template-columns: 1fr;
      gap: var(--space);
      text-align: center;
    }
  }
}
</style>
