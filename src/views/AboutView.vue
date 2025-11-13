<template>
  <div :class="bemm('', { loaded })">
    <div :class="bemm('header')">
      <div :class="bemm('header-image')" data-animate="fade">
        <video
          :class="bemm('header-video')"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/sil-hevc.mp4" type="video/mp4; codecs=hvc1" />
          <source src="/sil-vp9.webm" type="video/webm; codecs=vp9" />
        </video>
      </div>
      <div :class="bemm('header-content')">
        <div :class="bemm('content-wrapper')" data-animate="fade-up">
          <h1 :class="bemm('section-title')">About the Creator</h1>
          <p>Hello! I'm Sil van Diepen, a passionate full-stack developer with expertise in modern web technologies and a keen eye for design.</p>
          <p>I specialize in creating developer tools that are both powerful and delightful to use. This dog adoption application demonstrates my approach to building modern web experiences.</p>
        </div>
      </div>
    </div>

    <div :class="bemm('content')">
      <section :class="bemm('section')">
        <div :class="bemm('section-container')">
          <h2 :class="bemm('section-title')" data-animate="fade-up">Skills & Expertise</h2>
          <div :class="bemm('skill')">
            <div
              v-for="(group, gi) in skillGroups"
              :key="gi"
              :class="bemm('skill-group')"
            >
              <h3 :class="bemm('skill-title')">{{ group.title }}</h3>
              <ul :class="bemm('skill-list')">
                <li
                  v-for="(item, ii) in group.items"
                  :key="ii"
                  :class="bemm('skill-item')"
                  :style="{ '--i': ii }"
                >
                  <Icon :class="bemm('skill-icon')" :name="item.icon" />
                  {{ item.name }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

    <section :class="bemm('section', ['', 'secondary'])">
        <div :class="bemm('section-container')">
          <h2 :class="bemm('section-title')" data-animate="fade-up">Project Techniques</h2>
          <div :class="bemm('features')">
            <div
              v-for="(feature, i) in features"
              :key="i"
              :class="bemm('feature-card')"
              data-animate="pop"
            >
              <div :class="bemm('feature-icon')">
                <Icon :name="feature.icon" />
              </div>
              <div :class="bemm('feature-title')">{{ feature.title }}</div>
              <div :class="bemm('feature-desc')">{{ feature.desc }}</div>
            </div>
          </div>
        </div>
      </section>

    <section :class="bemm('section', ['','family'])">
        <div :class="bemm('section-container')">
          <div :class="bemm('family')">
            <div :class="bemm('family-photo')" data-animate="reveal-l">
              <video
                autoPlay
                loop
                muted
                playsInline
                :class="bemm('family-video')"
              >
                <source src="/family-hevc.mp4" type="video/mp4; codecs=hvc1" />
                <source src="/family-vp9.webm" type="video/webm; codecs=vp9" />
              </video>
            </div>
            <div :class="bemm('family-content')" data-animate="reveal-r">
              <h2 :class="bemm('section-title')">Family & Personal</h2>
              <p>Beyond the code, I'm a family-driven person who values time spent with loved ones.</p>
              <p>Outside of work I enjoy exploring new tech, photography, and deep dives into design systems and typography.</p>
              <p>Also passionate about cooking and travel.</p>
            </div>
          </div>
        </div>
      </section>

    <section :class="bemm('section', ['', 'get-in-touch', 'primary'])">
        <div :class="bemm('section-container')">
          <h2 :class="bemm('section-title')" data-animate="fade-up">Get In Touch</h2>
          <p data-animate="fade-up">I'm always interested in connecting with fellow developers, potential collaborators, or anyone who shares a passion for technology and innovation.</p>

          <div :class="bemm('contacts')">
            <Button
              v-for="(contact, i) in contacts"
              :key="i"
              :class="bemm('contact-btn')"
              data-animate="pop"
              :color="contact.color"
              :icon="contact.icon"
              @click="contact.action"
            >
              {{ contact.text }}
            </Button>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue";
import { useBemm } from "bemm";
import Button from "@/components/ui/Button/Button.vue";
import Icon from "@/components/ui/Icon/Icon.vue";
import { Color, TokenName } from "@/types";
import { Icons } from "open-icon";

const bemm = useBemm("about");
const loaded = ref(false);

const skillGroups = [
  {
    title: "Frontend Development",
    items: [
      { name: "Vue.js & React", icon: Icons.CODE_BRACKETS },
      { name: "Component Architecture", icon: Icons.FOLDER },
      { name: "TypeScript", icon: Icons.TERMINAL },
      { name: "CSS & SCSS", icon: Icons.STAR_M },
      { name: "State Management", icon: Icons.BOARD_SPLIT4_VERTICAL },
      { name: "Accessibility", icon: Icons.ACCESSIBILITY_PERSON },
    ],
  },
  {
    title: "Backend Development",
    items: [
      { name: "Node.js & Express", icon: Icons.ROCKET },
      { name: "REST & GraphQL", icon: Icons.CIRCLED },
      { name: "Database Design", icon: Icons.BOARD_SPLIT31_HORIZONTAL },
      { name: "API Development", icon: Icons.ARROW_LEFT_RIGHT },
      { name: "Cloud Services", icon: Icons.CLOUD },
      { name: "Performance", icon: Icons.GRAPH_UP },
    ],
  },
  {
    title: "Design & UX",
    items: [
      { name: "UI/UX Design", icon: Icons.USERS },
      { name: "Design Systems", icon: Icons.BOX },
      { name: "Figma & Tools", icon: Icons.FOLDER_CHECK },
      { name: "Icon Design", icon: Icons.TURTLE },
      { name: "Responsive Design", icon: Icons.TABLET },
      { name: "Typography", icon: Icons.AI_LETTERS },
    ],
  },
];

const features = [
  {
    icon: Icons.CODE_BRACKETS,
    title: "Vue 3 Composition API",
    desc: "Modern Vue 3 with Composition API for better code organization and reusability",
  },
  {
    icon: Icons.TERMINAL,
    title: "TypeScript",
    desc: "Full TypeScript integration for type safety and better developer experience",
  },
  {
    icon: Icons.ROCKET,
    title: "Vite Build Tool",
    desc: "Fast development server and optimized production builds",
  },
  {
    icon: Icons.BOARD_SPLIT4_VERTICAL,
    title: "Pinia Store",
    desc: "Modern state management using Pinia for reactive data flow",
  },
  {
    icon: Icons.BOX,
    title: "Component Library",
    desc: "Reusable UI components with consistent design system",
  },
  {
    icon: Icons.STAR_M,
    title: "SCSS & Design System",
    desc: "CSS custom properties and SCSS for maintainable styling",
  },
];

const contacts = [
  {
    text: "Visit Website",
    color: TokenName.INFO,
    icon: Icons.ARROW_RIGHT,
    action: () => window.open("https://www.sil.mt", "_blank"),
  },
  {
    text: "GitHub",
    color: TokenName.DARK,
    icon: Icons.CODE_BRACKETS,
    action: () => window.open("https://github.com/silvandiepen", "_blank"),
  },
  {
    text: "Email",
    color: TokenName.SECONDARY,
    icon: Icons.MAIL,
    action: () => window.open("mailto:me@sil.mt"),
  },
];

onMounted(() => {
  setTimeout(() => loaded.value = true, 50);

  // Intersection Observer for animations
  if (typeof IntersectionObserver !== "undefined") {
    const nodes = document.querySelectorAll("[data-animate]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.2 }
    );
    nodes.forEach((n) => io.observe(n));

    return () => io.disconnect();
  }
});
</script>

<style lang="scss">
.about {
  display: flex;
  flex-direction: column;
  opacity: 0;
  transition: opacity 0.5s ease;

  &--loaded {
    opacity: 1;
  }

  &__header {
    height: 80vh;
    margin-top: -200px;
    background: linear-gradient(155deg, color-mix(in srgb, var(--color-secondary), transparent 50%), var(--color-secondary));
    display: flex;
    color: var(--color-secondary-text);
    border-radius: 0 0 var(--border-radius-xl) 0;

    @media screen and (max-width: 960px) {
      height: fit-content;
      flex-direction: column-reverse;
      padding-top: 180px;
      overflow: hidden;
    }
  }

  &__header-image {
    width: 50%;
    display: flex;
    align-items: center;
    justify-content: center;

    @media screen and (max-width: 960px) {
      width: 100vw;
      height: 50vw;
    }
  }

  &__header-video {
    height: 100%;
    margin: auto;
    transform: translateY(20%);
    border-radius: var(--border-radius);

    @media screen and (max-width: 1024px) {
      height: 200%;
      transform: translateY(-10%);
    }
  }

  &__header-content {
    width: 50%;
    padding: var(--spacing);
    display: flex;
    justify-content: flex-end;
    align-items: flex-end;
    flex-direction: column;
    opacity: 0;
    transform: translateY(10vh);

    animation: showDescription .5s .5s ease-in-out forwards;

    @keyframes showDescription {
      from {
        opacity: 0;
        transform: translateY(-5vh);
      }
      to {
        opacity: 1;
        transform: translateY(0vh);
      }
    }

    @media screen and (max-width: 960px) {
      width: 100%;
    }

    p {
      opacity: .75;
    }
  }

  &__content-wrapper {}

  &__content {
    display: grid;
    gap: var(--space-l);
  }

  &__features {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: var(--space);
    margin-top: var(--space-m);
  }

  &__feature-card {
    background: color-mix(in srgb, var(--color-primary), transparent 25%);
    color: var(--color-primary-text);
    border-radius: var(--border-radius-s);
    padding: var(--space);
    gap: var(--space-s);
    justify-content: flex-end;
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    padding-top: var(--space-xxl);
    position: relative;
    padding-top: var(--spacing);
  }

  &__feature-icon {
    font-size: 1.5em;
    opacity: .7;
    border-radius: 50%;
    background-color: var(--color-background);
    width: 2em;
    height: 2em;
    position: absolute;
    left: var(--space-s);
    top: var(--space-s);
    color: var(--color-foreground);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__feature-title {
    font-weight: var(--font-weight-semibold);
  }

  &__feature-desc {
    color: var(--color-text-secondary);
    font-size: var(--font-size-s);
    opacity:1;
    line-height: 1.2;
  }

  &__section-container {
    background-color: var(--section-background, transparent);
    padding: calc(var(--spacing) * 2) var(--spacing);
    max-width: 1200px;
    margin: auto;
  }

  &__section-title{
    font-size: var(--font-size-xxxxl);
    line-height: .75;
    margin: 0;
  }

  &__section {
    &--primary {
      --section-background: color-mix(in srgb, var(--color-primary), transparent 25%);
    }

    &--secondary {
      --section-background: color-mix(in srgb, var(--color-secondary), transparent 90%);
    }

    &--info {
      --section-background: color-mix(in srgb, var(--color-info, var(--color-tertiary)), transparent 90%);
    }

    &--success {
      --section-background: color-mix(in srgb, var(--color-success));
    }

    &--tertiary {
      --section-background: color-mix(in srgb, var(--color-tertiary), transparent 90%);
    }

    &--center {
      text-align: center;
    }

    &--get-in-touch {
      padding: var(--spacing);

      .about__section-container {
        border-radius: var(--border-radius);
      }
    }

    &--family {
      .about__family {
        display: flex;
        align-items: center;
        gap: var(--space-l);
        position: relative;

        &::before {
          border: 1px solid red;
          content: "";
          width: 80%;
          height: 80%;
          background-color: color-mix(in srgb, var(--color-tertiary), transparent 80%);
          border-radius: var(--border-radius-l);
          z-index: -1;
          right: 0;
          top: 50%;
          position: absolute;
          transform: translateY(-50%);

          @media screen and (max-width: 960px) {
            bottom: 0;
            width: 100%;
            right: 50%;
            top: auto;
            transform: translateX(50%);
          }
        }

        @media screen and (max-width: 960px) {
          flex-direction: column;
        }
      }

      .about__family-photo {
        width: 100%;

        img {
          width: 100%;
          height: auto;
          display: block;
        }
      }

      .about__family-video {
        width: 100%;
        border-radius: var(--border-radius);
      }

      .about__family-content {
        padding-right: var(--space);

        @media screen and (max-width: 960px) {
          padding: var(--space-l);
        }

        h2 {
          margin-top: 0;
        }
      }
    }
  }

  &__skill {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: var(--space-l);
    margin-top: var(--space-m);
    align-items: stretch;
    view-timeline: --skill-section block;

    &-group {
      height: 100%;
      display: flex;
      gap: var(--space);
      flex-direction: column;
      align-items: start;
    }

    &-title {
      font-size: var(--font-size-l);
      font-weight: var(--font-weight-normal);
      color: var(--color-primary);
    }

    &-list {
      padding: 0;
      margin: 0;
      height: 100%;
      display: flex;
      gap: var(--space-s);
      flex-direction: column;
      align-items: start;
      list-style-type: none;
    }

    &-item {
      font-size: var(--font-size);
      border: 1px solid color-mix(in srgb, var(--color-foreground), transparent 90%);
      padding: var(--space);
      border-radius: var(--border-radius-s);

      animation-timeline: --skill-section;
      animation-name: reveal-in;
      animation-range: entry 0% cover 60%;
      animation-fill-mode: both;
      animation-timing-function: ease;
      animation-delay: calc(var(--i, 10) * 0.1s);
      opacity: 0;
      transform: translateY(100%);

      @keyframes reveal-in {
        from {
          opacity: 0;
          transform: translateY(100%);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    }

    &-icon {
      color: var(--color-primary);
    }
  }

  &__contacts {
    display: flex;
    gap: var(--space-m);
    flex-wrap: wrap;
    justify-content: center;
    margin-top: var(--space-l);
  }

  &__footer-text {
    margin: var(--space-l) 0 0 0;
    font-size: var(--font-size-xs);
    color: var(--color-text-tertiary);
    opacity: .5;
  }
}

// Intersection Observer animations
[data-animate] {
  opacity: 0;
  transition: all 0.6s ease;

  &.in-view {
    opacity: 1;
  }

  &[data-animate="fade-up"] {
    transform: translateY(30px);

    &.in-view {
      transform: translateY(0);
    }
  }

  &[data-animate="fade"] {
    &.in-view {
      animation: fadeIn 0.6s ease forwards;
    }
  }

  &[data-animate="pop"] {
    transform: scale(0.9);

    &.in-view {
      transform: scale(1);
      animation: pop 0.5s ease forwards;
    }
  }

  &[data-animate="reveal-l"] {
    transform: translateX(-30px);

    &.in-view {
      transform: translateX(0);
      animation: revealL 0.6s ease forwards;
    }
  }

  &[data-animate="reveal-r"] {
    transform: translateX(30px);

    &.in-view {
      transform: translateX(0);
      animation: revealR 0.6s ease forwards;
    }
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes pop {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  80% {
    transform: scale(1.05);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes revealL {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes revealR {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
