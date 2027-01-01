<template>
  <section class="why-webcard-section">
    <div class="container">
      <h2 class="section-title">Why Choose Web Card?</h2>
      <p class="section-subtitle">Blending tradition with technology for your perfect celebration</p>

      <div class="benefits-grid">
        <div class="benefit-card">
          <div class="benefit-icon">
            <i class="fa-solid fa-images"></i>
          </div>
          <h3>Beautiful Photo Galleries</h3>
          <p>Showcase your pre-wedding shoots, haldi, mehendi, and reception photos in stunning galleries that guests will love to explore</p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon">
            <i class="fa-solid fa-qrcode"></i>
          </div>
          <h3>Hybrid Experience</h3>
          <p>Best of both worlds! Get a QR code to print on your traditional cards, seamlessly connecting paper with digital magic</p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon">
            <i class="fa-solid fa-leaf"></i>
          </div>
          <h3>Eco-Friendly Choice</h3>
          <p>Save trees and reduce paper waste while creating a lasting digital memory that guests can cherish forever</p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon">
            <i class="fa-solid fa-bolt"></i>
          </div>
          <h3>Lightning Fast Delivery</h3>
          <p>Receive your beautifully crafted invitation in just 24-48 hours. Last-minute plans? We've got you covered!</p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon">
            <i class="fa-solid fa-indian-rupee-sign"></i>
          </div>
          <h3>Honest Pricing</h3>
          <p>Plans from ₹1,499 with everything listed upfront. Start with a ₹499 booking token and see your preview before full payment</p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon">
            <i class="fa-solid fa-chart-line"></i>
          </div>
          <h3>RSVP to Your WhatsApp</h3>
          <p>Guests confirm in two taps and their reply lands directly in your WhatsApp — no dashboard, no app to check</p>
        </div>
      </div>

      <div class="highlight-section">
        <div class="highlight-content">
          <h3><i class="fa-solid fa-calendar-check"></i> Perfect for Every Celebration</h3>
          <p>Whether it's a <strong>Wedding</strong>, <strong>Engagement</strong>, <strong>Birthday</strong>, <strong>Anniversary</strong>, <strong>Baby Shower</strong>, or any special event - we create stunning digital invitations for all occasions! Honor your traditions with physical cards while embracing digital convenience. Print our QR code on your traditional cards - guests scan and instantly access your beautiful invitation with all the details!</p>
        </div>
      </div>

      <div class="faq-cta">
        <p>Have questions? We have answers!</p>
        <router-link @click="scrollToTop" to="/FAQ" class="btn-faq">
          <i class="fa-solid fa-circle-question"></i> View FAQ
        </router-link>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "WhyWedCard",
  methods: {
    scrollTo(scrollid) {
      const scrollTop = ["aboutUsContainer", "mainPage", "FAQ"];
      if (scrollTop.includes(scrollid)) {
        if (scrollid == "mainPage") {
          this.$router.push("/");
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        this.$router.push("/").then(() => {
          const scrollPage = document.getElementById(scrollid);
          const topOffset = scrollPage.offsetTop - 130;
          window.scrollTo({ top: topOffset, behavior: "smooth" });
        });
      }
    },
    scrollToTop() {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 100);
    }
  }
};
</script>

<style scoped>
.why-webcard-section {
  padding: 64px 0 58px;
  background: radial-gradient(ellipse 55% 45% at 50% 0%, rgba(156, 58, 74, 0.30), transparent 70%), linear-gradient(180deg, #3a0f1d 0%, #2b0d16 100%);
  color: #fdf6ec;
  overflow-x: clip;
}

.container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 24px;
  box-sizing: border-box;
}

.section-title {
  font-family: "Playfair Display", Georgia, serif;
  font-size: clamp(30px, 4.6vw, 46px);
  font-weight: 600;
  text-align: center;
  margin-bottom: 14px;
  color: #fdf6ec;
  overflow-wrap: break-word;
}

.section-title::after {
  content: "";
  display: block;
  width: 72px;
  height: 3px;
  background: linear-gradient(90deg, #d4af37, #f0d48a);
  margin: 18px auto 0;
  border-radius: 2px;
}

.section-subtitle {
  text-align: center;
  font-size: 16.5px;
  color: rgba(253, 246, 236, 0.82);
  margin-bottom: 36px;
  line-height: 1.55;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-bottom: 34px;
}

.benefit-card {
  background: rgba(253, 246, 236, 0.05);
  padding: 24px 22px;
  border-radius: 18px;
  border: 1px solid rgba(212, 175, 55, 0.32);
  min-width: 0;
  transition: transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease;
}

.benefit-card:hover {
  transform: translateY(-5px);
  background: rgba(253, 246, 236, 0.08);
  border-color: rgba(212, 175, 55, 0.6);
}

.benefit-icon {
  width: 54px;
  height: 54px;
  background: linear-gradient(135deg, #6d1220, #9c3a4a);
  border: 1px solid rgba(212, 175, 55, 0.65);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
}

.benefit-icon i {
  font-size: 22px;
  color: #f0d48a;
  margin: 0;
}

.benefit-card h3 {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 20px;
  color: #fdf6ec;
  margin-bottom: 9px;
  font-weight: 600;
}

.benefit-card p {
  font-size: 14.5px;
  color: rgba(253, 246, 236, 0.78);
  line-height: 1.65;
  margin: 0;
}

.highlight-section {
  background: linear-gradient(135deg, rgba(109, 18, 32, 0.65), rgba(74, 13, 24, 0.65));
  border: 1px solid rgba(212, 175, 55, 0.45);
  padding: 32px 30px;
  border-radius: 18px;
  margin-bottom: 34px;
}

.highlight-content {
  color: #fdf6ec;
  text-align: center;
}

.highlight-content h3 {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 26px;
  margin-bottom: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.highlight-content h3 i { color: #f0d48a; font-size: 24px; margin: 0; }

.highlight-content p {
  font-size: 15.5px;
  line-height: 1.7;
  color: rgba(253, 246, 236, 0.88);
  max-width: 860px;
  margin: 0 auto;
}

.highlight-content p strong { color: #f0d48a; font-weight: 700; }

.faq-cta {
  text-align: center;
}

.faq-cta p {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 22px;
  color: #fdf6ec;
  margin-bottom: 18px;
  font-weight: 600;
}

.btn-faq {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  padding: 14px 34px;
  background: #d4af37;
  color: #3a0f1d;
  border: none;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 700;
  font-size: 16px;
  transition: background-color 0.2s ease, transform 0.2s ease;
  box-sizing: border-box;
}

.btn-faq:hover { background: #f0d48a; color: #3a0f1d; }
.btn-faq:active { transform: scale(0.98); }
.btn-faq i { font-size: 18px; margin: 0; }

@media only screen and (max-width: 960px) {
  .benefits-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media only screen and (max-width: 640px) {
  .why-webcard-section { padding: 48px 0 46px; }
  .container { padding: 0 20px; }
  .section-subtitle { margin-bottom: 28px; font-size: 15.5px; }
  .benefits-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; margin-bottom: 36px; }
  .benefit-card {
    display: grid;
    grid-template-columns: 52px minmax(0, 1fr);
    column-gap: 16px;
    padding: 20px;
  }
  .benefit-icon { grid-row: 1 / span 2; width: 52px; height: 52px; margin: 0; }
  .benefit-card h3 { font-size: 18px; margin-bottom: 4px; }
  .benefit-card p { font-size: 13.5px; }
  .highlight-section { padding: 26px 20px; margin-bottom: 28px; }
  .highlight-content h3 { font-size: 21px; }
  .highlight-content p { font-size: 14.5px; }
  .btn-faq { width: 100%; max-width: 320px; }
}
</style>
