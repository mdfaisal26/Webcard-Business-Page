<template>
  <div class="whatsapp-container" :class="{ 'is-hidden': !visible }">
    <a
      href="https://wa.me/917411242726?text=Hi!%20I'm%20interested%20in%20creating%20a%20digital%20invitation%20for%20my%20special%20event.%20Can%20you%20help%20me?"
      class="whatsapp-button" aria-label="Chat with Web Card on WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
    >
      <i class="fa-brands fa-whatsapp"></i>
      <span class="tooltip-text">Chat with us!</span>
    </a>
  </div>
</template>

<script>
export default {
  name: "WhatsAppButton",
  data() {
    return {
      // Start hidden; mounted() shows it immediately on pages without a
      // hero, and keeps it hidden while the home hero (which already has a
      // big WhatsApp CTA) is on screen so it never covers the hero badges.
      visible: false,
      heroObserver: null
    };
  },
  mounted() {
    this.setupHeroObserver();
  },
  beforeUnmount() {
    this.teardownHeroObserver();
  },
  watch: {
    $route() {
      this.$nextTick(this.setupHeroObserver);
    }
  },
  methods: {
    setupHeroObserver() {
      this.teardownHeroObserver();
      const hero = document.querySelector(".hero");
      if (!hero || !("IntersectionObserver" in window)) {
        this.visible = true;
        return;
      }
      this.heroObserver = new IntersectionObserver(
        (entries) => {
          this.visible = !entries[0].isIntersecting;
        },
        { threshold: 0 }
      );
      this.heroObserver.observe(hero);
    },
    teardownHeroObserver() {
      if (this.heroObserver) {
        this.heroObserver.disconnect();
        this.heroObserver = null;
      }
    }
  }
};
</script>

<style scoped>
.whatsapp-container {
  position: fixed;
  bottom: calc(18px + env(safe-area-inset-bottom));
  left: 18px;
  z-index: 1000;
  opacity: 1;
  transform: translateY(0) scale(1);
  visibility: visible;
  transition: opacity 0.35s ease, transform 0.35s ease, visibility 0.35s ease;
}

.whatsapp-container.is-hidden {
  opacity: 0;
  transform: translateY(14px) scale(0.9);
  visibility: hidden;
  pointer-events: none;
}

.whatsapp-button {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  background: linear-gradient(135deg, #25d366 0%, #20c75a 100%);
  color: #fff;
  border-radius: 50%;
  box-shadow: 0 5px 25px rgba(37, 211, 102, 0.4);
  text-decoration: none;
  transition: background-color 0.3s ease, color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease, opacity 0.3s ease, border-color 0.3s ease;
}

.whatsapp-button:hover {
  transform: scale(1.1);
  box-shadow: 0 8px 35px rgba(37, 211, 102, 0.6);
}

.whatsapp-button i {
  font-size: 27px;
  margin: 0;
}

.tooltip-text {
  position: absolute;
  left: 64px;
  background: #33231f;
  color: #fff;
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 14px;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transition: background-color 0.3s ease, color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease, opacity 0.3s ease, border-color 0.3s ease;
  font-weight: 500;
}

.tooltip-text::after {
  content: "";
  position: absolute;
  left: -8px;
  top: 50%;
  transform: translateY(-50%);
  border-right: 8px solid #33231f;
  border-top: 8px solid transparent;
  border-bottom: 8px solid transparent;
}

.whatsapp-button:hover .tooltip-text {
  opacity: 1;
  visibility: visible;
  left: 68px;
}

@keyframes pulse-whatsapp {
  0% {
    box-shadow: 0 5px 25px rgba(37, 211, 102, 0.4);
  }
  50% {
    box-shadow: 0 5px 35px rgba(37, 211, 102, 0.6);
  }
  100% {
    box-shadow: 0 5px 25px rgba(37, 211, 102, 0.4);
  }
}

/* Mobile Responsive */
@media only screen and (max-width: 768px) {
  .whatsapp-container {
    bottom: calc(14px + env(safe-area-inset-bottom));
    left: 14px;
  }

  .whatsapp-button {
    width: 50px;
    height: 50px;
  }

  .whatsapp-button i {
    font-size: 28px;
  }

  .tooltip-text {
    display: none;
  }
}
</style>
