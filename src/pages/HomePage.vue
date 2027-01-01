<template>
  <div id="mainPage">
    <HeaderBar />
    <router-view></router-view>
    <ScrollToTopButton />
    <WhatsAppButton />
    <FooterPage />
  </div>
</template>

<script>
import HeaderBar from "../components/HeaderBar.vue";
import FooterPage from "../components/FooterPage.vue";
import { RouterView } from "vue-router";
import ScrollToTopButton from "../components/ScrollToTopButton.vue";
import WhatsAppButton from "../components/WhatsAppButton.vue";

export default {
  name: "HomePage",
  components: {
    HeaderBar,
    FooterPage,
    RouterView,
    ScrollToTopButton,
    WhatsAppButton
  },
  mounted() {
    const nav = document.querySelector(".nav");
    window.addEventListener("scroll", fixNav);

    function fixNav() {
      if (window.scrollY > nav.offsetHeight - 10) {
        nav.classList.add("active");
        nav.classList.remove("bg-dark");
      } else {
        nav.classList.remove("active");
        nav.classList.add("bg-dark");
      }
    }
  }
};
</script>

<style>
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap");

/* Hallmark · genre: editorial · tone: cinematic wedding luxury
   Palette (one system, site-wide): deep maroon / plum / gold / cream / warm ivory */
:root {
  --maroon: #6d1220;
  --maroon-deep: #4a0d18;
  --maroon-soft: #9c3a4a;
  --plum-deep: #2b0d16;
  --plum-black: #1d0a1c;
  --gold: #d4af37;
  --gold-light: #f0d48a;
  --cream: #fdf6ec;
  --ivory: #faf5ee;
  --ink: #33231f;
  --ink-soft: #6f5a52;
  --font-display: "Playfair Display", Georgia, serif;
  --font-body: "Montserrat", sans-serif;

  /* Legacy aliases mapped onto the palette */
  --primary-color: var(--maroon);
  --primary-light: var(--maroon-soft);
  --accent-color: var(--maroon-soft);
  --accent-gold: var(--gold);
  --accent-gold-light: var(--gold-light);
  --text-dark: var(--ink);
  --text-light: var(--ink-soft);
  --bg-light: var(--ivory);
  --white: #ffffff;

  --transition-fast: background-color 0.15s ease, color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease;
  --transition-smooth: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
  --transition-base: background-color 0.25s ease, color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease, opacity 0.25s ease;
  --main-transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 104px; /* 64px header + 40px section strip */
}

body {
  background: #1d0a1c;
  font-family: "Montserrat", sans-serif;
  color: var(--text-dark);
  line-height: 1.6;
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

p {
  margin-bottom: 2px;
}

a {
  color: unset;
}

#mainPage {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.cursor-pointer {
  cursor: pointer;
}

/* Smooth scrollbar */
::-webkit-scrollbar {
  width: 12px;
}

::-webkit-scrollbar-track {
  background: var(--bg-light);
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, var(--primary-color), var(--accent-gold));
  border-radius: 6px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg, var(--accent-gold), var(--primary-color));
}

/* Selection color */
::selection {
  background: var(--primary-color);
  color: var(--white);
}

::-moz-selection {
  background: var(--primary-color);
  color: var(--white);
}

/* Page transitions */
@keyframes fadeInPage {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

#mainPage {
  animation: fadeInPage 0.5s ease-in;
}
html, body { overflow-x: clip; }
a:focus-visible, button:focus-visible { outline: 3px solid var(--accent-gold); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
}
</style>
