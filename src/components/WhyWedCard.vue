<template>
  <section class="why-webcard-section">
    <div class="container">
      <h2 class="section-title">Why Choose Web Card?</h2>
      <p class="section-subtitle">Not a ₹500 template or a PDF image — a hand-crafted invitation website, made by the founders for your family</p>

      <div class="benefits-grid">
        <div class="benefit-card">
          <div class="benefit-icon">
            <i class="fa-solid fa-images"></i>
          </div>
          <h3>QR Opens the Whole Wedding</h3><p>Others link only the venue location. Our QR on your printed card opens story, events, maps &amp; RSVP — the full picture.</p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon">
            <i class="fa-solid fa-qrcode"></i>
          </div>
          <h3>Multi-Language, Elders First</h3><p>English, ಕನ್ನಡ, हिंदी and more on request. One switch changes every word, so elders read comfortably — templates rarely do this well.</p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon">
            <i class="fa-solid fa-leaf"></i>
          </div>
          <h3>Preview Before Full Payment</h3><p>₹499 booking token to start, watermarked preview to approve, balance by UPI unlocks your clean link, QR &amp; RSVP. No paying blind.</p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon">
            <i class="fa-solid fa-bolt"></i>
          </div>
          <h3>Ready in 24–48 Hours</h3><p>Made personally on WhatsApp by Faisal &amp; Hassan — your functions, colours and tradition, not a self-serve form.</p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon">
            <i class="fa-solid fa-indian-rupee-sign"></i>
          </div>
          <h3>Honest, Listed Pricing</h3><p>Essential ₹1,499 · Signature ₹2,999 · Royal ₹5,999, everything listed upfront. No bargaining games, no surprise add-ons.</p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon">
            <i class="fa-solid fa-chart-line"></i>
          </div>
          <h3>RSVP Straight to WhatsApp</h3><p>Guests confirm in two taps and replies land in your WhatsApp — no dashboard or app for your family to learn.</p>
        </div>
      </div>

      <div class="highlight-section"><div class="highlight-content">
<h3><i class="fa-solid fa-list-check"></i> Simple to Order</h3>
<p><strong>1.</strong> Pick a design &nbsp;·&nbsp; <strong>2.</strong> Share names, dates, venues &amp; photos on WhatsApp with the ₹499 token &nbsp;·&nbsp; <strong>3.</strong> Approve your preview, pay the balance, get your live link + QR in 24–48 hours. Weddings, engagements, birthdays, housewarmings &amp; baby showers — across India, fully remote.</p>
</div></div>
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
  padding: 52px 0 46px;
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
  margin-bottom: 26px;
  line-height: 1.55;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 24px;
}

.benefit-card {
  background: rgba(253, 246, 236, 0.05);
  padding: 20px 18px;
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
  margin-bottom: 13px;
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
  padding: 26px 24px;
  border-radius: 18px;
  margin-bottom: 24px;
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
  .why-webcard-section { padding: 38px 0 36px; }
  .container { padding: 0 20px; }
  .section-subtitle { margin-bottom: 20px; font-size: 15.5px; }
  .benefits-grid { grid-template-columns: minmax(0, 1fr); gap: 12px; margin-bottom: 22px; }
  .benefit-card {
    display: grid;
    grid-template-columns: 52px minmax(0, 1fr);
    column-gap: 16px;
    padding: 16px;
  }
  .benefit-icon { grid-row: 1 / span 2; width: 52px; height: 52px; margin: 0; }
  .benefit-card h3 { font-size: 18px; margin-bottom: 4px; }
  .benefit-card p { font-size: 13.5px; }
  .highlight-section { padding: 22px 18px; margin-bottom: 20px; }
  .highlight-content h3 { font-size: 21px; }
  .highlight-content p { font-size: 14.5px; }
  .btn-faq { width: 100%; max-width: 320px; }
}

/* compact why */
.why-webcard-section{padding:42px 0 38px}
.section-title{font-size:clamp(27px,6vw,38px);margin-bottom:10px}
.section-subtitle{font-size:15px;margin-bottom:20px;line-height:1.55}
.benefits-grid{gap:13px;margin-bottom:18px}
.benefit-card{padding:16px 15px;border-radius:15px}
.benefit-icon{width:44px;height:44px;margin-bottom:10px}
.benefit-icon i{font-size:18px}
.benefit-card h3{font-size:17.5px;margin-bottom:6px;line-height:1.3}
.benefit-card p{font-size:13.5px;line-height:1.55}
.highlight-section{padding:20px 20px;margin-bottom:18px}
.highlight-content h3{font-size:21px;margin-bottom:9px}
.highlight-content p{font-size:14px;line-height:1.6}
.faq-cta p{font-size:19px;margin-bottom:13px}
@media only screen and (max-width:640px){.why-webcard-section{padding:36px 0 32px}.benefit-card{grid-template-columns:44px minmax(0,1fr);column-gap:13px;padding:14px}.benefit-icon{width:44px;height:44px}}
</style>
