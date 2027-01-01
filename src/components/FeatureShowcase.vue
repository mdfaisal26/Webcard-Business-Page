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
            href="https://aliya-weds-ranbir.netlify.app/"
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
        <figure class="phone">
          <div class="phone-screen">
            <img
              src="https://aliya-weds-ranbir.netlify.app/images/aliaranbir/hero-828.webp"
              alt="Royal Plum Cinematic invitation cover photo of Aliya and Ranbir, shown as guests see it on their phone"
              loading="lazy"
              width="828"
              height="1035"
            />
            <span class="phone-notch" aria-hidden="true"></span>
            <span class="phone-screen-shade" aria-hidden="true"></span>
            <span class="phone-screen-text">
              <span class="phone-screen-kicker">The wedding of</span>
              <span class="phone-screen-names">Aliya &amp; Ranbir</span>
              <span class="phone-screen-tap"><i class="fa-solid fa-hand-pointer" aria-hidden="true"></i> Tap to open</span>
            </span>
          </div>
          <figcaption class="phone-caption">
            <span class="phone-caption-sub">Music · ಕನ್ನಡ · हिंदी · English · RSVP</span>
          </figcaption>
        </figure>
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
          icon: "fa-solid fa-hand-pointer",
          title: "Tap-to-open cover",
          text: "Your best photo fills the screen, with your names in gold"
        },
        {
          icon: "fa-solid fa-music",
          title: "Soft wedding music",
          text: "A gentle piano track starts as the invitation opens"
        },
        {
          icon: "fa-solid fa-language",
          title: "English, ಕನ್ನಡ, हिंदी",
          text: "One switch changes every word for elders and guests"
        },
        {
          icon: "fa-solid fa-hourglass-half",
          title: "Countdown & scratch reveal",
          text: "Guests scratch to reveal the date, then count down with you"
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
          icon: "fa-solid fa-qrcode",
          title: "QR for printed cards",
          text: "Print the QR on your traditional card, guests scan and open"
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
  background: linear-gradient(165deg, #2a1028 0%, #1d0a1c 55%, #24102a 100%);
  color: #fdf6ec;
  padding: 88px 0;
  overflow: clip;
}

.showcase-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 56px;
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
  margin: 0 0 36px;
  max-width: 520px;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 0 0 40px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px 28px;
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
  color: #33122f;
}

.btn-demo:hover,
.btn-demo:focus-visible {
  background: #e3c25c;
  color: #33122f;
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
  background: radial-gradient(circle, rgba(212, 175, 55, 0.32), transparent 68%);
  filter: blur(10px);
}

.phone {
  position: relative;
  width: min(320px, 82vw);
  margin: 0;
  background: #12060f;
  border: 1px solid rgba(212, 175, 55, 0.55);
  border-radius: 40px;
  padding: 12px;
  box-shadow: 0 40px 90px rgba(0, 0, 0, 0.65);
  transform: rotate(-2deg);
}

.phone-screen {
  position: relative;
  border-radius: 30px;
  overflow: hidden;
  aspect-ratio: 9 / 16;
  background: linear-gradient(180deg, #3d1738 0%, #2a1028 70%, #1d0a1c 100%);
}

.phone-screen img {
  position: absolute;
  top: 16px;
  left: 0;
  display: block;
  width: 100%;
  height: 74%;
  object-fit: cover;
  object-position: center 8%;
}

.phone-notch {
  position: absolute;
  top: 12px;
  left: 16px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: rgba(10, 4, 10, 0.9);
  box-shadow: inset 0 0 2px rgba(255, 255, 255, 0.5);
}

.phone-screen-shade {
  position: absolute;
  inset: auto 0 0 0;
  height: 42%;
  background: linear-gradient(180deg, transparent, rgba(29, 10, 28, 0.78) 55%, #1d0a1c 88%);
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
  padding: 0 18px 22px;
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

.phone-screen-tap {
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 18px;
  border-radius: 999px;
  border: 1px solid rgba(240, 212, 138, 0.75);
  background: rgba(24, 6, 22, 0.45);
  color: #fdf6ec;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.4px;
}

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
    padding: 64px 0 72px;
  }

  .showcase-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 44px;
  }

  .phone-wrap {
    order: -1;
  }

  .phone {
    width: min(280px, 78vw);
    transform: none;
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
