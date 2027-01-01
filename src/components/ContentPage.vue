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
        English / ಕನ್ನಡ / हिंदी, countdown, venue maps and RSVP straight to your WhatsApp —
        designed remotely for couples anywhere in India.
      </p>
      <div class="hero-cta">
        <a
          href="https://aliya-weds-ranbir.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-primary-large"
        >
          <i class="fa-solid fa-play" aria-hidden="true"></i> View live demo
        </a>
        <a
          href="https://wa.me/917411242726?text=Hi!%20I%27m%20interested%20in%20a%20digital%20wedding%20invitation.%20Please%20share%20the%20designs%20and%20prices."
          target="_blank"
          rel="noopener noreferrer"
          class="btn-secondary-large"
        >
          <i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Chat on WhatsApp
        </a>
      </div>
      <ul class="hero-badges">
        <li><i class="fa-solid fa-bolt" aria-hidden="true"></i> Ready in 24–48 hours</li>
        <li><i class="fa-solid fa-language" aria-hidden="true"></i> 3 languages</li>
        <li><i class="fa-solid fa-qrcode" aria-hidden="true"></i> QR for printed cards</li>
        <li><i class="fa-solid fa-eye" aria-hidden="true"></i> Preview before you pay</li>
      </ul>
    </div>
  </div>

  <FeatureShowcase />

  <section class="container content">
    <!-- Portfolio Section with Multiple Samples -->
    <div id="portfolio" class="portfolio-section">
      <h2 class="section-title">Real invitations, live right now</h2>
      <p class="section-subtitle">Five real designs — tap any card and open exactly what your guests would see</p>

      <div :class="['portfolio-grid', { 'showAllSamples': showAllSamples }]">
        <div class="portfolio-card" v-for="(sample, index) in displayedSamples" :key="index">
          <div class="portfolio-image">
            <img :src="sample.thumbnail" :style="{ objectPosition: sample.focal || 'center' }" :alt="sample.name + ' digital wedding invitation cover for ' + sample.couple" loading="lazy" />
            <div class="portfolio-overlay">
              <div class="overlay-content">
                <h3>{{ sample.name }}</h3>
                <p>{{ sample.couple }}</p>
                <a :href="sample.link" target="_blank" class="btn-view-sample">
                  <i class="fa-solid fa-external-link-alt"></i> View Live Demo
                </a>
              </div>
            </div>
          </div>
          <div class="portfolio-info">
            <h4>{{ sample.name }}</h4>
            <p class="sample-blurb">{{ sample.blurb }}</p>
          </div>
        </div>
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

  <PricingSection />

  <!-- Testimonials Section -->
  <TestimonialsSection />

  <section class="container content">
    <!-- Why Choose Us Section -->
    <EasySteps />
    <WhyWedCard />
  </section>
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
    };
  },
  computed: {
    displayedSamples() {
      return this.portfolioSamples;
    }
  },
  methods: {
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
  background-image: url("../assets/Wed-bg.jpg");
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
    linear-gradient(180deg, rgba(29, 10, 28, 0.72) 0%, rgba(42, 16, 40, 0.66) 45%, rgba(29, 10, 28, 0.92) 100%);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 920px;
  padding: 120px 24px 72px;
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
  color: #33122f;
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.4);
}

.btn-primary-large:hover,
.btn-primary-large:focus-visible {
  background: #e3c25c;
  color: #33122f;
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
  color: #666;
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
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.portfolio-section {
  padding: 80px 0;
}

.section-title {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 48px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 15px;
  color: #2c2c2c;
  position: relative;
}

.section-title::after {
  content: "";
  display: block;
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, #8b4789, #d4af37);
  margin: 20px auto 0;
  border-radius: 2px;
}

.section-subtitle {
  text-align: center;
  font-size: 17px;
  color: #666;
  margin-bottom: 55px;
  font-weight: 300;
  line-height: 1.5;
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  margin-bottom: 55px;
}

.portfolio-card {
  border-radius: 15px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.portfolio-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 40px rgba(139, 71, 137, 0.2);
}

.portfolio-image {
  position: relative;
  overflow: hidden;
  height: 350px;
}

.portfolio-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.portfolio-card:hover .portfolio-image img {
  transform: scale(1.1);
}

.portfolio-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    135deg,
    rgba(139, 71, 137, 0.95) 0%,
    rgba(212, 175, 55, 0.9) 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.portfolio-card:hover .portfolio-overlay {
  opacity: 1;
}

.overlay-content {
  text-align: center;
  color: #fff;
  padding: 20px;
  transform: translateY(20px);
  transition: transform 0.4s ease;
}

.portfolio-card:hover .overlay-content {
  transform: translateY(0);
}

.overlay-content h3 {
  font-size: 28px;
  margin-bottom: 10px;
  font-weight: 600;
}

.overlay-content p {
  font-size: 16px;
  margin-bottom: 20px;
  opacity: 0.9;
}

.btn-view-sample {
  display: inline-block;
  padding: 12px 30px;
  background: #fff;
  color: #8b4789;
  text-decoration: none;
  border-radius: 30px;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.3s ease;
}

.btn-view-sample:hover {
  background: #d4af37;
  color: #fff;
  transform: scale(1.05);
}

.portfolio-info {
  padding: 20px;
}

.portfolio-info h4 {
  font-size: 20px;
  color: #2c2c2c;
  margin-bottom: 8px;
  font-weight: 600;
}

.category-tag {
  display: inline-block;
  padding: 6px 15px;
  background: linear-gradient(135deg, #8b4789, #a876aa);
  color: #fff;
  font-size: 12px;
  border-radius: 20px;
  font-weight: 500;
}

.view-more-section {
  text-align: center;
  margin: 40px 0;
}

.btn-view-more {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 35px;
  background: transparent;
  color: #8b4789;
  border: 2px solid #8b4789;
  border-radius: 50px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: "Montserrat", sans-serif;
}

.btn-view-more:hover {
  background: #8b4789;
  color: #fff;
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(139, 71, 137, 0.3);
}

.btn-view-more i {
  font-size: 18px;
  margin: 0;
}

.portfolio-cta {
  text-align: center;
  padding: 50px 35px;
  background: linear-gradient(135deg, rgba(139, 71, 137, 0.05) 0%, rgba(212, 175, 55, 0.05) 100%);
  border-radius: 20px;
  margin-top: 40px;
}

.cta-content h2 {
  font-size: 28px;
  color: #2c2c2c;
  margin-bottom: 15px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.cta-content h2 i {
  color: #8b4789;
  font-size: 28px;
  margin: 0;
}

.cta-content p {
  font-size: 18px;
  color: #666;
  margin-bottom: 28px;
  font-weight: 400;
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px 40px;
  background: linear-gradient(135deg, #8b4789 0%, #a876aa 100%);
  color: #fff;
  text-decoration: none;
  border-radius: 50px;
  font-weight: 600;
  font-size: 17px;
  transition: all 0.2s ease;
  cursor: pointer;
}

.btn-secondary:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(139, 71, 137, 0.4);
}

.btn-secondary i {
  font-size: 18px;
  margin: 0;
}

/* ========== Responsive Design ========== */
@media only screen and (max-width: 768px) {
  .hero {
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
      rgba(139, 71, 137, 0.2) 25%,
      rgba(139, 71, 137, 0.35) 50%,
      rgba(139, 71, 137, 0.45) 75%,
      rgba(139, 71, 137, 0.55) 100%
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
    background: linear-gradient(135deg, #b888ba 0%, #a876aa 50%, #8b4789 100%) !important;
    color: #fff !important;
    box-shadow:
      0 10px 35px rgba(168, 118, 170, 0.55),
      0 4px 14px rgba(0, 0, 0, 0.3);
    border-radius: 50px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    white-space: nowrap;
  }

  .btn-primary-large:hover {
    background: linear-gradient(135deg, #c898ca 0%, #b888ba 50%, #9b5799 100%) !important;
    box-shadow:
      0 14px 45px rgba(168, 118, 170, 0.65),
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
    color: #8b4789 !important;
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
    margin-bottom: 40px;
  }

  .portfolio-grid {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-bottom: 40px;
  }

  .portfolio-card:nth-child(n+5) {
    display: none;
  }

  .showAllSamples .portfolio-card:nth-child(n+5) {
    display: block;
  }

  .portfolio-image {
    height: 280px;
  }

  .portfolio-cta {
    padding: 32px 20px;
    margin-top: 30px;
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
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Hero final overrides (win over legacy responsive rules above) */
.hero .btn-primary-large { background: #d4af37 !important; color: #33122f !important; border: none !important; max-width: 340px; font-size: 16px; }
.hero .btn-secondary-large { background: #25a35a !important; color: #fff !important; border: none !important; max-width: 340px; font-size: 16px; }
.hero .hero-subtitle { background: none; border: none; backdrop-filter: none; padding: 0; }
@media (max-width: 768px) {
  .hero-overlay { background: linear-gradient(180deg, rgba(29,10,28,0.78) 0%, rgba(42,16,40,0.72) 45%, rgba(29,10,28,0.94) 100%); }
  .hero .hero-title { font-size: clamp(38px, 11vw, 48px); white-space: normal; margin-bottom: 18px; }
  .hero .hero-subtitle { font-size: 16.5px; margin-bottom: 30px; }
}
</style>
