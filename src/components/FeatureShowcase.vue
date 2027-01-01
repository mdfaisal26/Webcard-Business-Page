<template>
  <section id="features" class="showcase">
    <div class="container showcase-grid">
      <div class="showcase-copy">
        <h2 class="showcase-title">Not a PDF. An experience your guests open.</h2>
        <p class="showcase-lead">
          Your guests tap once and the invitation comes alive — your photo, your music,
          your story, in the language your family speaks.
        </p>
        <ul class="feature-list">
          <li v-for="feature in features" :key="feature.title">
            <span class="feature-icon"><i :class="feature.icon" aria-hidden="true"></i></span>
            <span>
              <strong>{{ feature.title }}</strong>
              <span class="feature-text">{{ feature.text }}</span>
            </span>
          </li>
        </ul>
        <div class="showcase-ctas">
          <a
            href="https://vihaan-weds-naina.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-demo"
          >
            <i class="fa-solid fa-play" aria-hidden="true"></i> View live demo
          </a>
          <a
            href="https://wa.me/917411242726?text=Hi!%20I%20saw%20your%20live%20demo.%20I%27d%20like%20an%20invitation%20like%20this%20for%20my%20wedding."
            target="_blank"
            rel="noopener noreferrer"
            class="btn-wa"
          >
            <i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Get mine like this
          </a>
        </div>
      </div>

      <div class="phone-wrap" aria-hidden="false">
        <div class="phone-glow"></div>
        <a class="phone phone-link" href="https://vihaan-weds-naina.netlify.app/" target="_blank" rel="noopener noreferrer" aria-label="Open Royal Maroon Cinematic live demo in a new tab">
          <div class="phone-screen">
            <img
              src="https://vihaan-weds-naina.netlify.app/assets/hero-web.webp"
              alt="Royal Maroon Cinematic invitation cover photo of Vihaan and Naina in maroon and gold, shown as guests see it on their phone"
              loading="lazy"
              width="720"
              height="1260"
            />
            <span class="phone-notch" aria-hidden="true"></span>
            <span class="phone-screen-shade" aria-hidden="true"></span>
            <span class="phone-screen-text">
              <span class="phone-screen-kicker">The wedding of</span>
              <span class="phone-screen-names">Vihaan &amp; Naina</span>
              <span class="phone-screen-date">14 · 02 · 2027</span>
              <span class="phone-screen-tap"><i class="fa-solid fa-hand-pointer" aria-hidden="true"></i> Tap to open</span>
            </span>
          </div>
          <figcaption class="phone-caption">
            <span class="phone-caption-sub">Music · ಕನ್ನಡ · हिंदी · English · RSVP</span>
          </figcaption>
        </a>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "FeatureShowcase",
  data() {
    return {
      features: [
        {
          icon: "fa-solid fa-qrcode",
          title: "QR for printed cards",
          text: "Print the QR on your traditional card — one scan opens your full wedding, not just the location"
        },
        {
          icon: "fa-solid fa-globe",
          title: "Your names, your .com",
          text: "Guests type your names and land straight on your invitation (premium add-on)"
        },
        {
          icon: "fa-solid fa-hand-pointer",
          title: "Tap-to-open cinematic cover",
          text: "Your best photo fills the screen with your names in gold, and soft wedding music begins"
        },
        {
          icon: "fa-solid fa-language",
          title: "English, ಕನ್ನಡ, हिंदी",
          text: "One switch changes every word for elders and guests"
        },
        {
          icon: "fa-solid fa-hourglass-half",
          title: "Countdown & scratch reveal",
          text: "Every plan counts down to your day — Signature & Royal add a scratch-to-reveal date moment"
        },
        {
          icon: "fa-solid fa-location-dot",
          title: "Venue maps & calendar",
          text: "One tap for directions, one tap to save the date"
        },
        {
          icon: "fa-solid fa-images",
          title: "Your story & gallery",
          text: "Pre-wedding photos and your journey, beautifully laid out"
        },
        {
          icon: "fa-solid fa-envelope-open-text",
          title: "RSVP to your WhatsApp",
          text: "Replies land directly in your WhatsApp, no app to check"
        }
      ]
    };
  }
};
</script>

<style scoped>
.showcase {
  scroll-margin-top: 6px;
  background: radial-gradient(ellipse 60% 50% at 78% 45%, rgba(156, 58, 74, 0.35), transparent 70%), linear-gradient(165deg, #3a0f1d 0%, #2b0d16 55%, #1d0a1c 100%);
  color: #fdf6ec;
  padding: 56px 0;
  overflow: clip;
}

.showcase-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 44px;
  align-items: center;
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 24px;
}

.showcase-title {
  font-family: "Playfair Display", Georgia, serif;
  font-size: clamp(32px, 4.6vw, 50px);
  font-weight: 600;
  line-height: 1.15;
  margin: 0 0 16px;
  overflow-wrap: break-word;
}

.showcase-lead {
  font-size: 17.5px;
  line-height: 1.65;
  color: rgba(253, 246, 236, 0.85);
  margin: 0 0 24px;
  max-width: 520px;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 0 0 28px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 24px;
}

.feature-list li {
  display: flex;
  gap: 14px;
  align-items: flex-start;
}

.feature-icon {
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: rgba(212, 175, 55, 0.14);
  border: 1px solid rgba(212, 175, 55, 0.4);
  color: #f0d48a;
  font-size: 17px;
}

.feature-list strong {
  display: block;
  font-size: 15.5px;
  font-weight: 600;
  margin-bottom: 3px;
}

.feature-text {
  display: block;
  font-size: 14px;
  line-height: 1.5;
  color: rgba(253, 246, 236, 0.75);
}

.showcase-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.btn-demo,
.btn-wa {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 52px;
  padding: 14px 26px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 16px;
  text-decoration: none;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.btn-demo {
  background: #d4af37;
  color: #3a0f1d;
}

.btn-demo:hover,
.btn-demo:focus-visible {
  background: #e3c25c;
  color: #3a0f1d;
}

.btn-wa {
  background: transparent;
  color: #fdf6ec;
  border: 1.5px solid rgba(253, 246, 236, 0.55);
}

.btn-wa:hover,
.btn-wa:focus-visible {
  background: rgba(253, 246, 236, 0.12);
  color: #fff;
}

.btn-demo:active,
.btn-wa:active {
  transform: scale(0.98);
}

.phone-wrap {
  position: relative;
  display: grid;
  place-items: center;
}

.phone-glow {
  position: absolute;
  width: 78%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.38) 0%, rgba(156, 58, 74, 0.35) 45%, transparent 70%);
  filter: blur(10px);
}

.phone {
  position: relative;
  width: min(310px, 82vw);
  margin: 0;
  background: linear-gradient(160deg, #2b0d16, #12060f);
  border: 1px solid rgba(212, 175, 55, 0.65);
  border-radius: 44px;
  padding: 11px;
  box-shadow: 0 40px 90px rgba(0, 0, 0, 0.65), 0 0 0 4px rgba(212, 175, 55, 0.12), 0 18px 50px rgba(109, 18, 32, 0.45);
  transform: rotate(-2deg);
}

.phone-screen {
  position: relative;
  border-radius: 34px;
  overflow: hidden;
  aspect-ratio: 9 / 17;
  background: #2b0d16;
}

.phone-screen img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 36%;
}

.phone-notch {
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 78px;
  height: 21px;
  border-radius: 999px;
  background: rgba(10, 4, 10, 0.88);
  box-shadow: inset 0 0 2px rgba(255, 255, 255, 0.35);
}

.phone-screen-shade {
  position: absolute;
  inset: auto 0 0 0;
  height: 46%;
  background: linear-gradient(180deg, transparent, rgba(43, 13, 22, 0.55) 52%, rgba(29, 10, 28, 0.94) 92%);
}

.phone-screen-text {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 0 18px 24px;
  text-align: center;
}

.phone-screen-kicker {
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: rgba(253, 246, 236, 0.85);
}

.phone-screen-names {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 30px;
  line-height: 1.15;
  color: #f0d48a;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.55);
}

.phone-screen-date {
  font-size: 12.5px;
  letter-spacing: 2.5px;
  color: rgba(253, 246, 236, 0.88);
}

.phone-screen-tap {
  margin-top: 10px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 20px;
  border-radius: 999px;
  border: 1px solid rgba(240, 212, 138, 0.9);
  background: rgba(109, 18, 32, 0.55);
  backdrop-filter: blur(4px);
  color: #fdf6ec;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.4px;
}

.phone-link { display: block; text-decoration: none; }

.phone-caption {
  padding: 13px 8px 6px;
  text-align: center;
}

.phone-caption-names {
  display: block;
  font-family: "Playfair Display", Georgia, serif;
  font-size: 22px;
  color: #f0d48a;
}

.phone-caption-sub {
  display: block;
  font-size: 12.5px;
  color: rgba(253, 246, 236, 0.7);
  margin-top: 4px;
}

@media (max-width: 900px) {
  .showcase {
    padding: 40px 0 42px;
  }

  .showcase-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }

  .phone-wrap {
    order: -1;
  }

  .phone {
  position: relative;
  width: min(262px, 78vw);
  margin: 0;
  background: linear-gradient(160deg, #2b0d16, #12060f);
  border: 1px solid rgba(212, 175, 55, 0.65);
  border-radius: 44px;
  padding: 11px;
  box-shadow: 0 40px 90px rgba(0, 0, 0, 0.65), 0 0 0 4px rgba(212, 175, 55, 0.12), 0 18px 50px rgba(109, 18, 32, 0.45);
  transform: rotate(-2deg);
}
}

@media (max-width: 560px) {
  .feature-list {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }

  .showcase-ctas a {
    flex: 1 1 100%;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .btn-demo,
  .btn-wa {
    transition: none;
  }
}
</style>
