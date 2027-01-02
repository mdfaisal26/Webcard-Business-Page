<template>
  <section id="pricing" class="pricing-section">
    <div class="container">
      <h2 class="pricing-title">Simple, honest pricing</h2>
      <p class="pricing-subtitle">
        One payment, no per-guest charges. See your preview before full payment.
      </p>

      <div class="pricing-grid">
        <article
          v-for="plan in plans"
          :key="plan.name"
          :class="['plan-card', { 'plan-featured': plan.featured }]"
        >
          <p v-if="plan.featured" class="plan-badge">Most loved</p>
          <h3 class="plan-name">{{ plan.name }}</h3>
          <p class="plan-for">{{ plan.forWhom }}</p>
          <p class="plan-price">
            <span v-if="plan.was" class="plan-was">₹{{ plan.was }}</span>
            <span class="plan-amount">₹{{ plan.price }}</span>
          </p>
          <p v-if="plan.note" class="plan-note">{{ plan.note }}</p>
          <p class="plan-designs"><span>Designs included:</span> {{ plan.designs }}</p>
          <ul class="plan-features">
            <li v-for="feature in plan.features" :key="feature">
              <i class="fa-solid fa-check" aria-hidden="true"></i>
              <span>{{ feature }}</span>
            </li>
          </ul>
          <a
            :href="plan.whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            :class="['plan-cta', { 'plan-cta-featured': plan.featured }]"
          >
            <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
            Start with {{ plan.name }}
          </a>
        </article>
      </div>

      <div class="domain-addon">
        <p class="domain-addon-label">Premium add-on</p>
        <h3 class="domain-addon-title">Your names, your .com</h3>
        <p class="domain-addon-copy">
          Want your own website address? Add a custom domain like
          <strong class="domain-example">vihaanwedsnaina.com</strong><br />
          Guests type your names and land straight on your invitation.
        </p>
        <p class="domain-addon-price">₹1,299</p>
        <p class="domain-addon-note">first year · subject to availability</p>
      </div>
      <p class="pricing-addons">
        More add-ons: urgent 24-hour delivery ₹799 · extra function ₹299 · matching video invite ₹999<br />
        Need your invitation live longer? Extend anytime for a small fee.
      </p>
      <p class="pricing-payment">
        <i class="fa-solid fa-shield-heart" aria-hidden="true"></i>
        Start with a ₹499 booking token (adjusted in your final price) and see your full design as a watermarked preview. Full payment unlocks your clean live link, QR for your printed card and RSVP. UPI accepted.
      </p>
    </div>
  </section>
</template>

<script>
const WA = "https://wa.me/917411242726?text=";
const planLink = (plan, price) =>
  WA +
  encodeURIComponent(
    `Hi! I'm interested in the ${plan} plan (₹${price}) for my digital invitation. Can you share the next steps?`
  );

export default {
  name: "PricingSection",
  data() {
    return {
      plans: [
        {
          name: "Essential",
          price: "1,499",
          forWhom: "Elegant designs with every essential feature",
          designs: "Traditional Charm · Cream & Brown Classic",
          whatsapp: planLink("Essential", "1,499"),
          features: [
            "Elegant, timeless designs",
            "Tap-to-open cover with soft music",
            "Multi-language — English, ಕನ್ನಡ, हिंदी & more, one tap",
            "Countdown to your big day",
            "Add to Calendar button for guests",
            "Short Our Story section",
            "All your events with venue maps",
            "Photo gallery",
            "RSVP straight to your WhatsApp",
            "QR code for your printed card",
            "Live till 2 months after your event"
          ]
        },
        {
          name: "Signature",
          price: "2,999",
          was: "4,999",
          note: "Launch price",
          featured: true,
          forWhom: "Cinematic designs with your story told beautifully",
          designs: "Royal Plum Cinematic · Classic Royal",
          whatsapp: planLink("Signature", "2,999"),
          features: [
            "Everything in Essential, plus:",
            "Cinematic cover & scrolling experience",
            "Scratch-to-reveal date moment",
            "Our Story section for your journey",
            "Premium gallery & storytelling layout",
            "Richer, photo-led sections throughout",
            "Live for 6 months after your event — 3× Essential"
          ]
        },
        {
          name: "Royal",
          price: "5,999",
          forWhom: "A cinematic design made only for you",
          designs: "Royal Maroon Cinematic or fully custom",
          whatsapp: planLink("Royal", "5,999"),
          features: [
            "Everything in Signature, plus:",
            "Flagship Royal Maroon or fully bespoke design",
            "Custom colours & styling, made only for you",
            "Priority delivery",
            "Matching video invitation included",
            "Extra revision rounds till it feels right",
            "Best with your own .com add-on — ₹1,299 first year",
            "Live for 1 full year after your event"
          ]
        }
      ]
    };
  }
};
</script>

<style scoped>
.pricing-section {
  background: linear-gradient(180deg, #2b0d16 0%, #431426 55%, #2b0d16 100%);
  color: #fdf6ec;
  padding: 56px 0 48px;
  scroll-margin-top: 6px;
}

.pricing-section .container { max-width: 1140px; margin: 0 auto; padding: 0 24px; }

.pricing-title {
  font-family: "Playfair Display", Georgia, serif;
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 600;
  text-align: center;
  margin: 0 0 12px;
  overflow-wrap: break-word;
}

.pricing-subtitle {
  text-align: center;
  color: rgba(253, 246, 236, 0.82);
  font-size: 17px;
  max-width: 560px;
  margin: 0 auto 26px;
  line-height: 1.6;
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  align-items: stretch;
  max-width: 1080px;
  margin: 0 auto;
}

.plan-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: rgba(255, 251, 243, 0.06);
  border: 1px solid rgba(212, 175, 55, 0.35);
  border-radius: 20px;
  padding: 20px 20px 16px;
}

.plan-featured {
  background: #fffbf3;
  color: #3a0f1d;
  border-color: #d4af37;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
}

.plan-badge {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: #d4af37;
  color: #3a0f1d;
  font-size: 13px;
  font-weight: 700;
  padding: 5px 16px;
  border-radius: 999px;
  white-space: nowrap;
  margin: 0;
}

.plan-name {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 26px;
  font-weight: 600;
  margin: 0 0 6px;
}

.plan-for {
  font-size: 14.5px;
  opacity: 0.85;
  margin: 0 0 20px;
  line-height: 1.5;
}

.plan-price {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin: 0;
}

.plan-was {
  font-size: 18px;
  text-decoration: line-through;
  opacity: 0.55;
}

.plan-amount {
  font-size: 42px;
  font-weight: 700;
  letter-spacing: -0.5px;
  font-variant-numeric: tabular-nums;
}

.plan-note {
  color: #a97b12;
  font-weight: 600;
  font-size: 13.5px;
  margin: 2px 0 0;
}

.plan-designs { font-size: 13.5px; line-height: 1.5; color: rgba(253,246,236,0.9); margin: 10px 0 4px; }
.plan-designs span { color: #f0d48a; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; font-size: 11.5px; }
.plan-featured .plan-designs { color: rgba(58,15,29,0.88); }
.plan-featured .plan-designs span { color: #9a7414; }
.plan-features {
  list-style: none;
  padding: 0;
  margin: 14px 0 18px;
  display: grid;
  gap: 7px;
  font-size: 15px;
  line-height: 1.45;
}

.plan-features li {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.plan-features i {
  color: #d4af37;
  font-size: 13px;
  margin-top: 4px;
  flex: none;
}

.plan-featured .plan-features i {
  color: #6d1220;
}

.plan-cta {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 50px;
  padding: 13px 20px;
  border-radius: 999px;
  border: 1.5px solid rgba(212, 175, 55, 0.8);
  color: #fdf6ec;
  font-weight: 600;
  font-size: 15.5px;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.plan-cta:hover,
.plan-cta:focus-visible {
  background: rgba(212, 175, 55, 0.18);
  color: #fff;
}

.plan-cta-featured {
  background: #25a35a;
  border-color: #25a35a;
  color: #fff;
}

.plan-cta-featured:hover,
.plan-cta-featured:focus-visible {
  background: #1e8c4c;
  color: #fff;
}

.plan-cta:active {
  transform: scale(0.98);
}

.domain-addon {
  max-width: 640px;
  margin: 24px auto 0;
  text-align: center;
  background: rgba(255, 251, 243, 0.06);
  border: 1px solid rgba(212, 175, 55, 0.55);
  border-radius: 20px;
  padding: 24px 22px 20px;
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.35);
}

.domain-addon-label {
  margin: 0 0 10px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #f0d48a;
}

.domain-addon-title {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 27px;
  font-weight: 600;
  margin: 0 0 12px;
}

.domain-addon-copy {
  margin: 0 auto 18px;
  max-width: 480px;
  font-size: 15px;
  line-height: 1.65;
  color: rgba(253, 246, 236, 0.85);
}

.domain-example {
  color: #f0d48a;
  font-weight: 700;
  font-size: 16.5px;
  white-space: nowrap;
}

.domain-addon-price {
  display: inline-block;
  margin: 0;
  background: #d4af37;
  color: #3a0f1d;
  font-size: 17px;
  font-weight: 700;
  padding: 6px 20px;
  border-radius: 999px;
  font-variant-numeric: tabular-nums;
}

.domain-addon-note {
  margin: 9px 0 0;
  font-size: 12.5px;
  color: rgba(253, 246, 236, 0.62);
  white-space: nowrap;
}

.pricing-addons {
  text-align: center;
  margin: 18px auto 0;
  font-size: 15px;
  line-height: 1.65;
  color: rgba(253, 246, 236, 0.85);
}

.pricing-payment {
  text-align: center;
  margin: 16px auto 0;
  font-size: 15px;
  color: #f0d48a;
  font-weight: 500;
}

.pricing-payment i {
  margin-right: 7px;
}

@media (max-width: 900px) {
  .pricing-grid {
    grid-template-columns: minmax(0, 1fr);
    max-width: 440px;
  }

  .plan-featured {
    order: -1;
  }

  .pricing-section {
    padding: 40px 0 42px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .plan-cta {
    transition: none;
  }
}
@media (max-width: 768px) { .pricing-section { scroll-margin-top: 6px; } }
</style>
