<template>
  <!-- Cinematic Hero -->
  <div class="hero">
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <p class="hero-kicker">Web Card · Across India</p>
      <h1 class="hero-title">
        Your story,<br /><span class="hero-price">beautifully told</span>
      </h1>
      <p class="hero-subtitle">
        A tap-to-open digital wedding invitation with your photo, soft music,
        maps and RSVP on WhatsApp — in English, ಕನ್ನಡ and हिंदी, made for
        couples across India.
      </p>
      <p class="hero-usp">Your names, your website — one QR scan from your printed card.</p>
      <div class="hero-cta">
        <a
          href="https://aarav-and-meera.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-primary-large"
        >
          <i class="fa-solid fa-play" aria-hidden="true"></i><span class="cta-label-full">View live demo</span><span class="cta-label-short">Live demo</span>
        </a>
        <a
          href="https://wa.me/917411242726?text=Hi!%20I%27m%20interested%20in%20a%20digital%20wedding%20invitation.%20Please%20share%20the%20designs%20and%20prices."
          target="_blank"
          rel="noopener noreferrer"
          class="btn-secondary-large"
        >
          <i class="fa-brands fa-whatsapp" aria-hidden="true"></i><span class="cta-label-full">Chat on WhatsApp</span><span class="cta-label-short">WhatsApp</span>
        </a>
      </div>
      <ul class="hero-badges">
        <li><i class="fa-solid fa-bolt" aria-hidden="true"></i> Ready in 24–48 hours</li>
        <li><i class="fa-solid fa-language" aria-hidden="true"></i> 3 languages</li>
        <li><i class="fa-solid fa-qrcode" aria-hidden="true"></i> QR for printed cards</li>
        <li><i class="fa-solid fa-eye" aria-hidden="true"></i> See your preview before full payment</li>
      </ul>
      <nav class="jump-chips" aria-label="Jump to section">
        <a href="#designs" @click.prevent="jumpTo('designs')">Designs</a>
        <a href="#features" @click.prevent="jumpTo('features')">Features</a>
        <a href="#pricing" @click.prevent="jumpTo('pricing')">Pricing</a>
        <router-link to="/FAQ">FAQ</router-link>
      </nav>
    </div>
  </div>

  <nav :class="['section-bar', { visible: barVisible }]" aria-label="Jump to section">
    <a href="#designs" :class="{ active: activeSection === 'designs' }" @click.prevent="jumpTo('designs')">Designs</a>
    <a href="#features" :class="{ active: activeSection === 'features' }" @click.prevent="jumpTo('features')">Features</a>
    <a href="#pricing" :class="{ active: activeSection === 'pricing' }" @click.prevent="jumpTo('pricing')">Pricing</a>
    <router-link to="/FAQ">FAQ</router-link>
  </nav>

  <FeatureShowcase />

  <section id="designs" class="samples-section">
    <div id="portfolio" class="portfolio-section container">
      <h2 class="section-title">Real invitations, live right now</h2>
      <p class="section-subtitle">Five real designs — open a live demo and see exactly what your guests would see</p>

      <div :class="['portfolio-grid', { 'showAllSamples': showAllSamples }]">
        <article class="portfolio-card" :class="{ revealed: revealedSample === sample.name }" :aria-expanded="revealedSample === sample.name ? 'true' : 'false'" @click="toggleReveal(sample.name)" v-for="(sample, index) in displayedSamples" :key="index">
          <div class="portfolio-image">
            <img :src="sample.thumbnail" :style="{ objectPosition: sample.focal || 'center' }" :alt="sample.name + ' digital wedding invitation cover for ' + sample.couple" loading="lazy" decoding="async" width="640" height="736" />
            <div class="portfolio-overlay">
              <div class="overlay-content">
                <h3>{{ sample.name }}</h3>
                <p>{{ sample.couple }}</p>
              </div>
            </div>
            <span class="plan-badge">{{ sample.plan }}</span>
            <span class="tap-hint" aria-hidden="true">Tap to view</span>
            <a class="btn-view-sample" :href="sample.link" target="_blank" rel="noopener noreferrer" @click.stop :aria-label="'Open ' + sample.name + ' live demo in a new tab'">
              <i class="fa-solid fa-external-link-alt" aria-hidden="true"></i> View Live Demo
            </a>
          </div>
          <div class="portfolio-info">
            <span class="category-tag">{{ sample.tag }}</span>
            <h4>{{ sample.name }}</h4>
            <p class="sample-couple">{{ sample.couple }}</p>
            <p class="sample-blurb">{{ sample.blurb }}</p>
          </div>
        </article>
      </div>

      <div class="portfolio-cta">
        <div class="cta-content">
          <h2>
            <i class="fa-solid fa-rocket"></i>
            <span>Your date is coming. Your invitation can be ready in 48 hours.</span>
          </h2>
          <p>Engagement, birthday, housewarming or baby shower? We design for every celebration — ask us on WhatsApp</p>
          <a @click="scrollToContact" class="btn-secondary">
            <i class="fa-solid fa-paper-plane"></i>
            Start Your Journey
          </a>
        </div>
      </div>
    </div>
  </section>

  <section class="ai-hook-section">
    <div class="container">
      <div class="ai-hook-card">
        <p class="ai-hook-kicker">In the era of AI</p>
        <h2 class="ai-hook-title">
          AI can make a template in minutes.<br />
          It cannot make your family <span class="ai-hook-gold">feel this.</span>
        </h2>
        <div class="ai-hook-points">
          <div class="ai-hook-point">
            <i class="fa-solid fa-pen-nib" aria-hidden="true"></i>
            <h3>Hand-crafted since 2023</h3>
            <p>Web Card began line by line, no AI — just two friends building for real families. Now modernised with AI, never automated.</p>
          </div>
          <div class="ai-hook-point">
            <i class="fa-solid fa-heart" aria-hidden="true"></i>
            <h3>Made by the founders, for your family</h3>
            <p>Your functions, your language, your elders, your tradition. Preview before full payment.</p>
          </div>
          <div class="ai-hook-point">
            <i class="fa-solid fa-qrcode" aria-hidden="true"></i>
            <h3>Your names, a website</h3>
            <p>Anyone can generate a page. We make your names a website — one QR scan from your printed card.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <PricingSection />

  <!-- Testimonials Section -->
  <TestimonialsSection />

  <EasySteps />
  <WhyWedCard />
</template>

<script>
import EasySteps from "./EasySteps.vue";
import WhyWedCard from "./WhyWedCard.vue";
import TestimonialsSection from "./TestimonialsSection.vue";
import portfolioSamples from "../data/portfolioSamples";
import PricingSection from "./PricingSection.vue";
import FeatureShowcase from "./FeatureShowcase.vue";

export default {
  name: "ContentPage",
  components: {
    EasySteps,
    WhyWedCard,
    TestimonialsSection,
    PricingSection,
    FeatureShowcase
  },
  data() {
    return {
      portfolioSamples,
      revealedSample: null,
      barVisible: false,
      activeSection: null,
    };
  },
  computed: {
    displayedSamples() {
      return this.portfolioSamples;
    }
  },
  mounted() {
    const hero = document.querySelector(".hero");
    if (hero && "IntersectionObserver" in window) {
      this._heroObserver = new IntersectionObserver(
        (entries) => { this.barVisible = !entries[0].isIntersecting; },
        { rootMargin: "-120px 0px 0px 0px" }
      );
      this._heroObserver.observe(hero);
      this._sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => { if (e.isIntersecting) this.activeSection = e.target.id; });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      ["features", "designs", "pricing"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) this._sectionObserver.observe(el);
      });
    }
  },
  beforeUnmount() {
    if (this._heroObserver) this._heroObserver.disconnect();
    if (this._sectionObserver) this._sectionObserver.disconnect();
  },
  methods: {
    jumpTo(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    toggleReveal(name) {
      this.revealedSample = this.revealedSample === name ? null : name;
    },
    scrollToContact() {
      const footer = document.getElementById("footerContainer");
      if (footer) {
        const topOffset = footer.offsetTop - 130;
        window.scrollTo({ top: topOffset, behavior: "smooth" });
      }
    },
    scrollToPortfolio() {
      const portfolio = document.getElementById("portfolio");
      if (portfolio) {
        const topOffset = portfolio.offsetTop - 100;
        window.scrollTo({ top: topOffset, behavior: "smooth" });
      }
    }
  }
};
</script>

<style scoped>
/* ========== Cinematic Hero ========== */
.hero {
  position: relative;
  background-image: url("../assets/Wed-bg.webp");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center 30%;
  min-height: min(92vh, 860px);
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  overflow: clip;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 70% 55% at 50% 42%, rgba(212, 175, 55, 0.16), transparent 70%),
    linear-gradient(180deg, rgba(29, 10, 28, 0.74) 0%, rgba(74, 13, 24, 0.62) 45%, rgba(29, 10, 28, 0.94) 100%);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 920px;
  padding: 104px 24px 52px;
}

.hero-kicker {
  color: #f0d48a;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin: 0 0 20px;
}

.hero-title {
  font-family: "Playfair Display", Georgia, serif;
  font-size: clamp(42px, 7.2vw, 76px);
  font-weight: 600;
  color: #fdf6ec;
  margin: 0 0 22px;
  line-height: 1.12;
  text-shadow: 0 4px 28px rgba(0, 0, 0, 0.55);
  overflow-wrap: break-word;
  min-width: 0;
}

.hero-price {
  color: #f0d48a;
  white-space: nowrap;
}

.hero-subtitle {
  font-size: clamp(16.5px, 2.4vw, 20px);
  color: rgba(253, 246, 236, 0.92);
  margin: 0 auto 38px;
  font-weight: 500;
  line-height: 1.65;
  max-width: 680px;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.6);
}

.hero-cta {
  display: flex;
  justify-content: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 34px;
}

.btn-primary-large,
.btn-secondary-large {
  min-height: 54px;
  padding: 15px 32px;
  font-size: 16.5px;
  font-weight: 700;
  border-radius: 999px;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: background-color 0.2s ease, transform 0.2s ease;
  cursor: pointer;
}

.btn-primary-large {
  background: #d4af37;
  color: #3a0f1d;
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.4);
}

.btn-primary-large:hover,
.btn-primary-large:focus-visible {
  background: #e3c25c;
  color: #3a0f1d;
}

.btn-secondary-large {
  background: #25a35a;
  color: #fff;
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.4);
}

.btn-secondary-large:hover,
.btn-secondary-large:focus-visible {
  background: #1e8c4c;
  color: #fff;
}

.btn-primary-large:active,
.btn-secondary-large:active {
  transform: scale(0.98);
}

.hero-badges {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px 26px;
  padding: 0;
  margin: 0;
  color: rgba(253, 246, 236, 0.9);
  font-size: 14.5px;
  font-weight: 500;
}

.hero-badges i {
  color: #f0d48a;
  margin-right: 7px;
}

.sample-blurb {
  font-size: 13.5px;
  color: #6f5a52;
  margin: 4px 0 0;
  line-height: 1.45;
}

@media (max-width: 560px) {
  .hero {
    min-height: auto;
  }

  .hero-content {
    padding: 104px 20px 56px;
  }

  .hero-cta a {
    flex: 1 1 100%;
  }

  .hero-badges {
    gap: 8px 18px;
    font-size: 13.5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .btn-primary-large,
  .btn-secondary-large {
    transition: none;
  }
}

/* ========== Portfolio Section ========== */
.container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
}

.samples-section {
  background: linear-gradient(180deg, #fdf6ec 0%, #faf5ee 100%);
  scroll-margin-top: 6px;
}

.portfolio-section {
  padding: 54px 24px 42px;
}

.section-title {
  font-family: "Playfair Display", Georgia, serif;
  font-size: clamp(30px, 4.6vw, 46px);
  font-weight: 600;
  text-align: center;
  margin-bottom: 14px;
  color: #3a0f1d;
  position: relative;
  overflow-wrap: break-word;
}

.section-title::after {
  content: "";
  display: block;
  width: 72px;
  height: 3px;
  background: linear-gradient(90deg, #6d1220, #d4af37);
  margin: 18px auto 0;
  border-radius: 2px;
}

.section-subtitle {
  text-align: center;
  font-size: 16.5px;
  color: #6f5a52;
  margin-bottom: 24px;
  line-height: 1.55;
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 24px;
}

.portfolio-card {
  display: block;
  text-decoration: none;
  color: inherit;
  grid-column: span 2;
  border-radius: 18px;
  overflow: hidden;
  background: #fffdf8;
  border: 1px solid rgba(212, 175, 55, 0.45);
  box-shadow: 0 10px 32px rgba(74, 13, 24, 0.10);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.portfolio-card:nth-child(4) { grid-column: 2 / span 2; }
.portfolio-card:nth-child(5) { grid-column: 4 / span 2; }

.portfolio-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 22px 48px rgba(74, 13, 24, 0.20);
}

.portfolio-image {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 4.2;
  background: #2b0d16;
}

.portfolio-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

.portfolio-card:hover .portfolio-image img {
  transform: scale(1.05);
}

.portfolio-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(43, 13, 22, 0.10) 30%, rgba(74, 13, 24, 0.88) 100%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.portfolio-card:hover .portfolio-overlay,
.portfolio-card:focus-within .portfolio-overlay,
.portfolio-card.revealed .portfolio-overlay {
  opacity: 1;
}

.overlay-content {
  text-align: center;
  color: #fdf6ec;
  padding: 24px 20px 76px;
}

.overlay-content h3 {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 24px;
  margin-bottom: 4px;
  font-weight: 600;
}

.overlay-content p {
  font-size: 14.5px;
  margin-bottom: 16px;
  color: rgba(253, 246, 236, 0.88);
}

.btn-view-sample {
  position: absolute;
  left: 50%;
  bottom: 16px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 10px 24px;
  background: #d4af37;
  color: #3a0f1d;
  text-decoration: none;
  border: 1px solid rgba(253, 246, 236, 0.65);
  border-radius: 999px;
  box-shadow: 0 10px 24px rgba(43, 13, 22, 0.45);
  font-weight: 700;
  font-size: 14px;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translateX(-50%) translateY(10px);
  transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s ease, background-color 0.2s ease;
}

.portfolio-card { cursor: pointer; }

.portfolio-card.revealed .btn-view-sample,
.portfolio-card:hover .btn-view-sample,
.portfolio-card:focus-within .btn-view-sample {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateX(-50%) translateY(0);
}


.plan-badge {
  position: absolute; top: 12px; left: 12px; z-index: 2;
  padding: 5px 12px; border-radius: 999px;
  background: linear-gradient(135deg, #f0d48a, #d4af37);
  color: #3a0f1d; font-size: 11.5px; font-weight: 800;
  letter-spacing: 0.06em; text-transform: uppercase;
  border: 1px solid rgba(253, 246, 236, 0.7);
  box-shadow: 0 6px 16px rgba(43, 13, 22, 0.4);
  pointer-events: none;
}

.tap-hint {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(43, 13, 22, 0.62);
  color: #fdf6ec;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.portfolio-card.revealed .tap-hint,
.portfolio-card:hover .tap-hint,
.portfolio-card:focus-within .tap-hint { opacity: 0; }

.btn-view-sample:hover {
  background: #f0d48a;
  color: #3a0f1d;
  transform: translateX(-50%) translateY(-2px);
}

.btn-view-sample:focus-visible {
  outline: 3px solid #fdf6ec;
  outline-offset: 3px;
}

.portfolio-info {
  padding: 15px 18px 16px;
  border-top: 1px solid rgba(212, 175, 55, 0.35);
}

.category-tag {
  display: inline-block;
  padding: 4px 12px;
  background: rgba(109, 18, 32, 0.08);
  border: 1px solid rgba(212, 175, 55, 0.6);
  color: #6d1220;
  font-size: 11.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  border-radius: 999px;
  font-weight: 700;
  margin-bottom: 10px;
}

.portfolio-info h4 {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 21px;
  color: #3a0f1d;
  margin-bottom: 2px;
  font-weight: 600;
}

.sample-couple {
  font-size: 13.5px;
  font-weight: 600;
  color: #9c3a4a;
  margin: 0;
}

.portfolio-cta {
  text-align: center;
  padding: 38px 30px;
  background: linear-gradient(135deg, #3a0f1d 0%, #6d1220 100%); border: 1px solid rgba(212, 175, 55, 0.5);
  border-radius: 20px;
  margin-top: 28px;
}

.cta-content h2 {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 28px;
  color: #fdf6ec;
  margin-bottom: 15px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.cta-content h2 i {
  color: #6d1220;
  font-size: 28px;
  margin: 0;
}

.cta-content p {
  font-size: 17px;
  color: rgba(253, 246, 236, 0.85);
  margin-bottom: 28px;
  font-weight: 400;
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 15px 36px;
  background: #d4af37;
  color: #3a0f1d;
  text-decoration: none;
  border-radius: 999px;
  font-weight: 700;
  font-size: 16px;
  transition: background-color 0.2s ease, transform 0.2s ease;
  cursor: pointer;
}

.btn-secondary:hover {
  transform: translateY(-3px);
  background: #f0d48a;
}

.btn-secondary i {
  font-size: 18px;
  margin: 0;
}

/* ========== Responsive Design ========== */
@media only screen and (max-width: 768px) {
  .hero {
    background-image: url("../assets/Wed-bg-mobile.webp");
    min-height: 100vh;
    height: auto;
    background-attachment: scroll;
    background-position: center 35%;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .hero-overlay {
    background: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0.05) 0%,
      rgba(109, 18, 32, 0.2) 25%,
      rgba(109, 18, 32, 0.35) 50%,
      rgba(109, 18, 32, 0.45) 75%,
      rgba(109, 18, 32, 0.55) 100%
    );
  }

  .hero-content {
    padding: 35px 26px 90px;
    max-width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .hero-title {
    font-size: 48px;
    margin-bottom: 50px;
    line-height: 1.15;
    white-space: normal;
    word-wrap: break-word;
    text-shadow:
      0 4px 20px rgba(0, 0, 0, 0.6),
      0 2px 10px rgba(0, 0, 0, 0.45);
    font-weight: 900;
    letter-spacing: -0.5px;
  }

  .mobile-break {
    display: inline;
  }

  .hero-subtitle {
    font-size: 17px;
    margin-bottom: 0;
    line-height: 1.55;
    max-width: 310px;
    margin-left: auto;
    margin-right: auto;
    text-shadow:
      0 4px 16px rgba(0, 0, 0, 0.7),
      0 2px 8px rgba(0, 0, 0, 0.5),
      0 1px 3px rgba(0, 0, 0, 0.4);
    font-weight: 500;
    opacity: 1;
    background: linear-gradient(90deg, rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.25), rgba(0, 0, 0, 0.15));
    padding: 8px 16px;
    border-radius: 8px;
    backdrop-filter: blur(4px);
  }

  .hero-features {
    display: none;
  }

  .hero-cta {
    flex-direction: column;
    gap: 13px;
    align-items: center;
    width: 100%;
    margin-top: 38px;
    margin-bottom: 24px;
  }

  .btn-primary-large {
    width: 100%;
    max-width: 290px;
    padding: 18px 28px;
    font-size: 14px;
    font-weight: 700;
    justify-content: center;
    text-align: center;
    background: linear-gradient(135deg, #b45a6b 0%, #9c3a4a 50%, #6d1220 100%) !important;
    color: #fff !important;
    box-shadow:
      0 10px 35px rgba(156, 58, 74, 0.55),
      0 4px 14px rgba(0, 0, 0, 0.3);
    border-radius: 50px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    white-space: nowrap;
  }

  .btn-primary-large:hover {
    background: linear-gradient(135deg, #c97f8f 0%, #b45a6b 50%, #7f1d2e 100%) !important;
    box-shadow:
      0 14px 45px rgba(156, 58, 74, 0.65),
      0 6px 16px rgba(0, 0, 0, 0.35);
  }

  .btn-primary-large i {
    font-size: 14px;
  }

  .btn-secondary-large {
    width: 100%;
    max-width: 290px;
    padding: 16px 38px;
    font-size: 15px;
    font-weight: 600;
    justify-content: center;
    text-align: center;
    background: rgba(255, 255, 255, 0.14) !important;
    backdrop-filter: blur(10px);
    color: #fff !important;
    border: 2px solid rgba(255, 255, 255, 0.55) !important;
    white-space: nowrap;
  }

  .btn-secondary-large:hover {
    background: rgba(255, 255, 255, 0.95) !important;
    color: #6d1220 !important;
    border-color: rgba(255, 255, 255, 0.95) !important;
  }

  .btn-secondary-large i {
    font-size: 15px;
  }

  .trust-line {
    font-size: 12px;
    margin-top: 0;
    padding: 8px 18px;
    opacity: 0.92;
    text-shadow:
      0 2px 10px rgba(0, 0, 0, 0.5),
      0 1px 4px rgba(0, 0, 0, 0.4);
    font-weight: 500;
    white-space: nowrap;
    background: rgba(0, 0, 0, 0.15);
    backdrop-filter: blur(8px);
    border-radius: 25px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    display: inline-flex;
  }

  .trust-line i {
    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.5));
    font-size: 16px;
  }

  .scroll-indicator {
    display: block;
    bottom: 25px;
    background: rgba(255, 255, 255, 0.12);
    padding: 10px 16px;
    border-radius: 50px;
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .scroll-indicator i {
    font-size: 24px;
    opacity: 0.85;
    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.4));
  }

  .section-title {
    font-size: 28px;
  }

  .section-subtitle {
    font-size: 15px;
    margin-bottom: 28px;
  }

  .portfolio-section {
    padding: 38px 20px 34px;
  }

  .portfolio-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    margin-bottom: 20px;
  }

  .portfolio-card,
  .portfolio-card:nth-child(4),
  .portfolio-card:nth-child(5) {
    grid-column: auto;
  }

  .portfolio-image {
    aspect-ratio: 4 / 3.5;
  }

  .portfolio-cta {
    padding: 22px 18px;
    margin-top: 16px;
  }

  .cta-content h2 {
    font-size: 21px;
    line-height: 1.4;
    margin-bottom: 12px;
    text-align: center;
  }

  .cta-content h2 i {
    font-size: 21px;
  }

  .cta-content p {
    font-size: 16px;
    margin-bottom: 22px;
  }

  .btn-secondary {
    width: 90%;
    max-width: 320px;
    font-size: 16px;
    padding: 15px 30px;
  }

  .btn-view-more {
    width: 90%;
    max-width: 320px;
    justify-content: center;
    font-size: 14px;
    padding: 12px 25px;
  }
}

@media only screen and (max-width: 480px) {
  .hero-content {
    padding: 30px 24px 80px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .hero-title {
    font-size: 44px;
    margin-bottom: 50px;
    line-height: 1.15;
  }

  .mobile-break {
    display: inline;
  }

  .hero-subtitle {
    font-size: 16px;
    margin-bottom: 0;
    max-width: 280px;
    padding: 7px 14px;
  }

  .hero-cta {
    margin-top: 35px;
  }

  .btn-primary-large {
    width: 100%;
    max-width: 275px;
    padding: 17px 24px;
    font-size: 13px;
    font-weight: 700;
  }

  .btn-secondary-large {
    width: 100%;
    max-width: 275px;
    padding: 15px 34px;
    font-size: 14px;
  }

  .trust-line {
    padding: 7px 16px;
    font-size: 11px;
    gap: 8px;
  }

  .trust-line i {
    font-size: 14px;
  }

  .scroll-indicator {
    bottom: 20px;
    padding: 9px 14px;
  }

  .scroll-indicator i {
    font-size: 22px;
  }
}

@media only screen and (min-width: 769px) and (max-width: 1024px) {
  .hero-title {
    font-size: 52px;
  }

  .portfolio-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .portfolio-card,
  .portfolio-card:nth-child(4),
  .portfolio-card:nth-child(5) {
    grid-column: auto;
  }
}

/* Hero final overrides (win over legacy responsive rules above) */
.hero .btn-primary-large { background: #d4af37 !important; color: #3a0f1d !important; border: none !important; max-width: 340px; font-size: 16px; }
.hero .btn-secondary-large { background: #25a35a !important; color: #fff !important; border: none !important; max-width: 340px; font-size: 16px; }
.hero .hero-subtitle { background: none; border: none; backdrop-filter: none; padding: 0; }
@media (max-width: 768px) {
  .hero-overlay { background: linear-gradient(180deg, rgba(29,10,28,0.78) 0%, rgba(43,13,22,0.72) 45%, rgba(29,10,28,0.94) 100%); }
  .hero .hero-title { font-size: clamp(38px, 11vw, 48px); white-space: normal; margin-bottom: 18px; }
  .hero .hero-subtitle { font-size: 16.5px; margin-bottom: 14px; }
}
/* Hero USP line + tidy badges */
.hero .hero-subtitle { margin-bottom: 14px; }
.hero-usp {
  font-family: "Playfair Display", Georgia, serif;
  font-style: italic;
  font-size: clamp(16px, 2.2vw, 19px);
  color: #f0d48a;
  margin: 0 auto 24px;
  max-width: 560px;
  line-height: 1.5;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.6);
}
.hero-badges li { display: inline-flex; align-items: center; }
@media (max-width: 768px) {
  .hero .hero-content { padding-bottom: 48px; }
  .hero .hero-badges {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 14px;
    width: 100%;
    max-width: 360px;
    font-size: 13.5px;
    text-align: center;
  }
  .hero .hero-badges li { justify-content: center; line-height: 1.35; }
}

/* Single-row hero CTAs (all widths); short labels on mobile */
.cta-label-short { display: none; }
.hero .hero-cta { flex-direction: row; flex-wrap: nowrap; }
@media (max-width: 768px) {
  .cta-label-full { display: none; }
  .cta-label-short { display: inline; }
  .hero .hero-cta {
    gap: 10px;
    width: 100%;
    max-width: 400px;
    margin: 0 auto 26px;
  }
  .hero .hero-cta .btn-primary-large,
  .hero .hero-cta .btn-secondary-large {
    flex: 1 1 0;
    width: auto;
    max-width: none;
    min-height: 52px;
    padding: 14px 10px;
    font-size: 15px;
    white-space: nowrap;
  }
}

/* AI-era hook (before pricing) */
.ai-hook-section {
  background: linear-gradient(180deg, #faf5ee 0%, #fdf6ec 100%);
  padding: 2px 0 46px;
}
.ai-hook-card {
  background: linear-gradient(160deg, #2b0d16 0%, #431426 60%, #2b0d16 100%);
  border: 1px solid rgba(212, 175, 55, 0.55);
  border-radius: 24px;
  padding: clamp(24px, 4vw, 38px) clamp(20px, 4vw, 40px);
  text-align: center;
  box-shadow: 0 24px 56px rgba(74, 13, 24, 0.28);
}
.ai-hook-kicker {
  color: #d4af37;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  margin: 0 0 12px;
}
.ai-hook-title {
  font-family: "Playfair Display", Georgia, serif;
  font-size: clamp(27px, 4.6vw, 44px);
  font-weight: 600;
  line-height: 1.28;
  color: #fdf6ec;
  margin: 0 auto 22px;
  max-width: 820px;
  overflow-wrap: break-word;
}
.ai-hook-gold { color: #f0d48a; font-style: italic; }
.ai-hook-points {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  text-align: center;
}
.ai-hook-point i {
  color: #d4af37;
  font-size: 24px;
  margin-bottom: 14px;
}
.ai-hook-point h3 {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 19px;
  font-weight: 600;
  color: #fdf6ec;
  margin: 0 0 10px;
  line-height: 1.35;
}
.ai-hook-point p {
  font-size: 15px;
  line-height: 1.65;
  color: rgba(253, 246, 236, 0.82);
  margin: 0;
}
@media (max-width: 768px) {
  .ai-hook-section { padding-bottom: 36px; }
  .ai-hook-points { grid-template-columns: 1fr; gap: 15px; max-width: 420px; margin: 0 auto; }
  .ai-hook-title { margin-bottom: 18px; }
}

/* Jump chips under hero badges */
.jump-chips {
  display: flex;
  justify-content: center;
  flex-wrap: nowrap;
  gap: 7px;
  margin: 20px auto 0;
  max-width: 100%;
}
.jump-chips a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 8px 15px;
  border-radius: 999px;
  background: rgba(43, 13, 22, 0.55);
  border: 1px solid rgba(212, 175, 55, 0.65);
  color: #f0d48a;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-decoration: none;
  white-space: nowrap;
  backdrop-filter: blur(4px);
  transition: background-color 0.2s ease, color 0.2s ease;
}
.jump-chips a:hover, .jump-chips a:focus-visible {
  background: rgba(212, 175, 55, 0.22);
  color: #fdf6ec;
}
@media (max-width: 768px) {
  .jump-chips { gap: 6px; margin-top: 18px; }
  .jump-chips a { padding: 8px 13px; font-size: 12.5px; }
}
@media (prefers-reduced-motion: reduce) {
  .jump-chips a { transition: none; }
}

/* Glossy sticky section bar (home only, appears after hero).
   Slim floating pill: short, clean, subtle glass gloss. */
.section-bar {
  position: fixed;
  top: 94px;
  left: 50%;
  transform: translate(-50%, -10px);
  z-index: 998;
  display: flex;
  align-items: center;
  gap: 1px;
  padding: 3px;
  border-radius: 999px;
  background:
    linear-gradient(180deg, rgba(255, 244, 214, 0.14) 0%, rgba(255, 255, 255, 0.02) 55%, rgba(0, 0, 0, 0.10) 100%),
    rgba(43, 13, 22, 0.88);
  -webkit-backdrop-filter: blur(12px) saturate(1.3);
  backdrop-filter: blur(12px) saturate(1.3);
  border: 1px solid rgba(212, 175, 55, 0.45);
  box-shadow:
    inset 0 1px 0 rgba(255, 244, 214, 0.28),
    0 10px 26px rgba(29, 10, 28, 0.32);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s;
}
.section-bar.visible {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translate(-50%, 0);
}
.section-bar a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 32px;
  padding: 5px 13px;
  border-radius: 999px;
  color: rgba(253, 246, 236, 0.85);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.section-bar a:hover, .section-bar a:focus-visible {
  color: #fdf6ec;
  background: rgba(212, 175, 55, 0.16);
}
.section-bar a.active {
  color: #f0d48a;
  background: rgba(212, 175, 55, 0.22);
  box-shadow: inset 0 1px 0 rgba(255, 244, 214, 0.25);
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .section-bar { background: rgba(43, 13, 22, 0.96); }
}
/* Desktop already has the full header nav — bar would duplicate it and cover content */
@media (min-width: 1025px) {
  .section-bar { display: none; }
}
@media (max-width: 768px) {
  .section-bar { top: 63px; max-width: calc(100vw - 20px); }
  .section-bar a { padding: 5px 11px; font-size: 12.5px; }
  .samples-section { scroll-margin-top: 6px; }
}
@media (prefers-reduced-motion: reduce) {
  .section-bar, .section-bar a { transition: none; }
}
</style>
