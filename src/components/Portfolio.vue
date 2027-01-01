<template>
  <div id="portfolioContainer">
    <section class="portfolio-hero">
      <div class="portfolio-hero-content">
        <h1>Real invitations, live right now</h1>
        <p>Five live designs. Open a live demo — that is exactly what your guests will see</p>
      </div>
    </section>

    <section class="container portfolio-content">
      <div class="filter-section">
        <button
          v-for="category in categories"
          :key="category"
          @click="selectedCategory = category"
          :class="['filter-btn', { active: selectedCategory === category }]"
        >
          {{ category }}
        </button>
      </div>

      <div class="portfolio-grid-full">
        <article class="portfolio-card-full" :class="{ revealed: revealedSample === sample.name }" :aria-expanded="revealedSample === sample.name ? 'true' : 'false'" @click="toggleReveal(sample.name)" v-for="(sample, index) in filteredSamples" :key="index">
          <div class="portfolio-image-full">
            <img :src="sample.thumbnail" :style="{ objectPosition: sample.focal || 'center' }" :alt="sample.name + ' digital wedding invitation cover for ' + sample.couple" loading="lazy" decoding="async" width="640" height="736" />
            <div class="portfolio-overlay-full">
              <div class="overlay-content-full">
                <h3>{{ sample.name }}</h3>
                <p>{{ sample.couple }}</p>
              </div>
            </div>
            <span class="plan-badge">{{ sample.plan }}</span>
            <span class="tap-hint-full" aria-hidden="true">Tap to view</span>
            <a class="btn-view-live" :href="sample.link" target="_blank" rel="noopener noreferrer" @click.stop :aria-label="'Open ' + sample.name + ' live demo in a new tab'">
              <i class="fa-solid fa-eye" aria-hidden="true"></i> View Live Demo
            </a>
          </div>
          <div class="portfolio-info-full">
            <span class="category-tag-full">{{ sample.tag }}</span>
            <h4>{{ sample.name }}</h4>
            <p class="sample-couple-full">{{ sample.couple }}</p>
            <p class="sample-blurb-full">{{ sample.blurb }}</p>
          </div>
        </article>
      </div>

      <div class="cta-section-portfolio">
        <div class="cta-content-portfolio">
          <h2>
            <i class="fa-solid fa-heart"></i>
            <span>Engagement, birthday or housewarming?</span>
          </h2>
          <p>We design custom invitations for every celebration — tell us yours on WhatsApp</p>
          <a href="https://wa.me/917411242726?text=Hi!%20I%20loved%20your%20portfolio%20designs.%20I'd%20like%20to%20discuss%20creating%20a%20custom%20invitation%20for%20my%20event." target="_blank" rel="noopener noreferrer" class="btn-contact-portfolio">
            <i class="fa-brands fa-whatsapp"></i> Get In Touch
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import portfolioSamples from "../data/portfolioSamples";

export default {
  name: "PortfolioPage",
  data() {
    return {
      selectedCategory: "All",
      categories: ["All", ...new Set(portfolioSamples.map(s => s.category))],
      portfolioSamples,
      revealedSample: null,
    };
  },
  computed: {
    filteredSamples() {
      let filtered = this.portfolioSamples;
      if (this.selectedCategory !== "All") {
        filtered = this.portfolioSamples.filter(sample => sample.category === this.selectedCategory);
      }
      return filtered;
    }
  },
  methods: {
    toggleReveal(name) {
      this.revealedSample = this.revealedSample === name ? null : name;
    },
    scrollToContact() {
      setTimeout(() => {
        const footer = document.getElementById("footerContainer");
        if (footer) {
          const topOffset = footer.offsetTop - 130;
          window.scrollTo({ top: topOffset, behavior: "smooth" });
        }
      }, 100);
    }
  }
};
</script>

<style scoped>
/* Portfolio Hero Section */
.portfolio-hero {
  background: radial-gradient(ellipse 60% 60% at 50% 0%, rgba(156, 58, 74, 0.45), transparent 70%), linear-gradient(160deg, #3a0f1d 0%, #2b0d16 100%);
  padding: 100px 20px 100px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.portfolio-hero::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url("../assets/Wed-bg.webp");
  background-size: cover;
  background-position: center;
  opacity: 0.1;
}

.portfolio-hero-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
}

.portfolio-hero h1 {
  font-family: "Playfair Display", Georgia, serif;
  font-size: clamp(32px, 5vw, 48px);
  color: #fdf6ec;
  font-weight: 600;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.portfolio-hero p {
  font-size: 18px;
  color: rgba(253, 246, 236, 0.88);
  line-height: 1.6;
}

/* Portfolio Content Section */
.portfolio-content {
  padding: 80px 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Filter Section */
.filter-section {
  display: flex;
  justify-content: center;
  gap: 12px;
  padding-top: 20px;
  margin-bottom: 50px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 12px 28px;
  background: transparent;
  color: #6d1220;
  border: 2px solid #6d1220;
  border-radius: 50px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
  font-family: "Montserrat", sans-serif;
}

.filter-btn:hover {
  background: rgba(109, 18, 32, 0.1);
  transform: translateY(-2px);
}

.filter-btn.active {
  background: linear-gradient(135deg, #6d1220 0%, #9c3a4a 100%);
  color: #fff;
  border-color: #6d1220;
}

/* Portfolio Grid */
.portfolio-grid-full {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
  gap: 28px;
  margin-bottom: 55px;
}

.portfolio-card-full {
  display: block;
  text-decoration: none;
  color: inherit;
  border-radius: 18px;
  overflow: hidden;
  background: #fffdf8;
  border: 1px solid rgba(212, 175, 55, 0.45);
  box-shadow: 0 10px 32px rgba(74, 13, 24, 0.10);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.portfolio-card-full:hover {
  transform: translateY(-6px);
  box-shadow: 0 22px 48px rgba(74, 13, 24, 0.20);
}

.portfolio-image-full {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 4.6;
  background: #2b0d16;
}

.portfolio-image-full img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.portfolio-card-full:hover .portfolio-image-full img {
  transform: scale(1.05);
}

.portfolio-overlay-full {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, rgba(43, 13, 22, 0.10) 30%, rgba(74, 13, 24, 0.88) 100%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.portfolio-card-full:hover .portfolio-overlay-full,
.portfolio-card-full:focus-within .portfolio-overlay-full,
.portfolio-card-full.revealed .portfolio-overlay-full {
  opacity: 1;
}

.overlay-content-full {
  text-align: center;
  color: #fff;
  padding: 25px 25px 76px;
  transform: translateY(20px);
  transition: transform 0.4s ease;
}

.portfolio-card-full:hover .overlay-content-full,
.portfolio-card-full.revealed .overlay-content-full {
  transform: translateY(0);
}

.overlay-content-full h3 {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 24px;
  margin-bottom: 12px;
  font-weight: 600;
}

.overlay-content-full p {
  font-size: 16px;
  margin-bottom: 22px;
  opacity: 0.95;
}

.btn-view-live {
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
  transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}

.portfolio-card-full { cursor: pointer; }

.portfolio-card-full.revealed .btn-view-live,
.portfolio-card-full:hover .btn-view-live,
.portfolio-card-full:focus-within .btn-view-live {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translateX(-50%) translateY(0);
}

.tap-hint-full {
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

.portfolio-card-full.revealed .tap-hint-full,
.portfolio-card-full:hover .tap-hint-full,
.portfolio-card-full:focus-within .tap-hint-full { opacity: 0; }

.btn-view-live:hover {
  background: #f0d48a;
  color: #3a0f1d;
  transform: translateX(-50%) translateY(-2px);
}

.btn-view-live:focus-visible {
  outline: 3px solid #fdf6ec;
  outline-offset: 3px;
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

.portfolio-info-full {
  padding: 18px 20px 20px;
  border-top: 1px solid rgba(212, 175, 55, 0.35);
}

.portfolio-info-full h4 {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 21px;
  color: #3a0f1d;
  margin-bottom: 2px;
  font-weight: 600;
}

.sample-couple-full { font-size: 13.5px; font-weight: 600; color: #9c3a4a; margin: 0; }

.category-tag-full {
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

/* View More Section */
.view-more-portfolio {
  text-align: center;
  margin: 50px 0;
}

.btn-view-more-portfolio {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 35px;
  background: transparent;
  color: #6d1220;
  border: 2px solid #6d1220;
  border-radius: 50px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
  font-family: "Montserrat", sans-serif;
}

.btn-view-more-portfolio:hover {
  background: #6d1220;
  color: #fff;
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(109, 18, 32, 0.3);
}

.btn-view-more-portfolio i {
  font-size: 18px;
  margin: 0;
}

/* CTA Section */
.cta-section-portfolio {
  text-align: center;
  padding: 50px 35px;
  background: linear-gradient(135deg, #3a0f1d 0%, #6d1220 100%);
  border: 1px solid rgba(212, 175, 55, 0.5);
  border-radius: 18px;
}

.cta-content-portfolio h2 {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 30px;
  color: #fdf6ec;
  margin-bottom: 16px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.cta-content-portfolio h2 i {
  color: #f0d48a;
  font-size: 32px;
  margin: 0;
}

.cta-content-portfolio p {
  font-size: 17px;
  color: rgba(253, 246, 236, 0.85);
  margin-bottom: 28px;
  font-weight: 400;
}

.btn-contact-portfolio {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px 40px;
  background: linear-gradient(135deg, #25d366 0%, #20c75a 100%);
  color: #fff;
  text-decoration: none;
  border-radius: 50px;
  font-weight: 600;
  font-size: 17px;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
  box-shadow: 0 6px 25px rgba(37, 211, 102, 0.3);
}

.btn-contact-portfolio:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 35px rgba(37, 211, 102, 0.5);
}

.btn-contact-portfolio i {
  font-size: 18px;
  margin: 0;
}

/* Animations */
.animate-fade-in {
  animation: fadeIn 0.6s ease-out;
}

.animate-fade-in-delay {
  animation: fadeIn 0.6s ease-out 0.2s backwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media only screen and (max-width: 768px) {
  .portfolio-hero {
    padding: 80px 20px 60px;
  }

  .portfolio-hero h1 {
    font-size: 32px;
  }

  .portfolio-hero p {
    font-size: 18px;
  }

  .portfolio-content {
    padding: 60px 15px;
  }

  .filter-section {
    gap: 8px;
    margin-bottom: 40px;
    padding: 0 10px;
  }

  .filter-btn {
    padding: 10px 18px;
    font-size: 13px;
    flex: 1;
    white-space: nowrap;
  }

  .portfolio-grid-full {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-bottom: 40px;
  }

  .view-more-portfolio {
    margin: 40px 0;
  }

  .portfolio-image-full {
    aspect-ratio: 4 / 4.3; height: auto;
  }

  .overlay-content-full h3 {
    font-size: 24px;
  }

  .overlay-content-full p {
    font-size: 15px;
  }

  .portfolio-info-full {
    padding: 18px;
  }

  .portfolio-info-full h4 {
    font-size: 18px;
  }

  .cta-section-portfolio {
    padding: 35px 20px;
  }

  .cta-content-portfolio h2 {
    font-size: 24px;
  }

  .cta-content-portfolio h2 i {
    font-size: 24px;
  }

  .cta-content-portfolio p {
    font-size: 16px;
  }

  .btn-contact-portfolio {
    width: 90%;
    max-width: 320px;
  }

  .btn-view-more-portfolio {
    width: 90%;
    max-width: 320px;
    justify-content: center;
    font-size: 14px;
    padding: 12px 25px;
  }
}
.sample-blurb-full { font-size: 13.5px; color: #6f5a52; margin: 4px 0 0; line-height: 1.45; }
</style>
