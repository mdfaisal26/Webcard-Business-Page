<template>
  <div id="FAQ">
    <section class="faq-hero">
      <div class="faq-hero-content">
        <h1 class="animate-fade-in">Frequently Asked Questions</h1>
        <p class="animate-fade-in-delay">Everything you need to know about Web Card</p>
      </div>
    </section>

    <section class="faq-section">
      <div class="container">
        <div class="faq-grid">
          <div class="faq-card" v-for="(item, index) in faqItems" :key="index">
            <div class="faq-question" @click="toggleFaq(index)">
              <h3>{{ item.question }}</h3>
              <i :class="activeFaq === index ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down'"></i>
            </div>
            <transition name="slide-fade">
              <div v-if="activeFaq === index" class="faq-answer">
                <p>{{ item.answer }}</p>
              </div>
            </transition>
          </div>
        </div>

        <div class="faq-cta">
          <h2>Still have questions?</h2>
          <p>We're here to help! Reach out to us anytime.</p>
          <a href="https://wa.me/917411242726?text=Hi!%20I%20have%20a%20question%20about%20Web%20Card" target="_blank" rel="noopener noreferrer" class="btn-contact">
            <i class="fa-brands fa-whatsapp"></i> Chat with Us
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "FAQ",
  data() {
    return {
      activeFaq: 0,
      faqItems: [
        {
          question: "How much does a Web Card invitation cost?",
          answer: "Essential is ₹1,499, Signature is ₹2,999 (launch price, regularly ₹4,999) and Royal is ₹5,999. One payment, no per-guest charges. Add-ons if you need them: your own .com domain ₹1,299, urgent 24-hour delivery ₹799, an extra function ₹299, and a matching video invite ₹999."
        },
        {
          question: "Which design comes in which plan — and what’s the difference?",
          answer: "Every plan includes tap-to-open with soft music, multi-language (English, ಕನ್ನಡ, हिंदी and more on request), countdown, Add to Calendar, a short Our Story, events with maps, gallery, WhatsApp RSVP and a QR code for your printed card. Essential (₹1,499) gives you our elegant Traditional Charm and Cream & Brown Classic designs, live till 2 months after your event. Signature (₹2,999 launch) adds our cinematic Royal Plum and Classic Royal designs with a scratch-to-reveal date moment, a fuller Our Story section and premium storytelling layout, live for 6 months. Royal (₹5,999) adds our flagship Royal Maroon Cinematic or a fully bespoke design in your colours, with priority delivery, a matching video invitation included, and a full year live. Love the Royal Maroon look but prefer the Signature price? Royal Plum gives you the same cinematic feel in Signature."
        },
        {
          question: "When and how do I pay?",
          answer: "A booking token of ₹499 starts your design, and it is adjusted in your final price. You then see your full design as a watermarked, time-limited preview (RSVP, sharing and QR stay off in the preview). Once you approve it and pay the balance by UPI, we unlock your clean live link, the QR code for your printed card, and RSVP — so you see your preview before full payment."
        },
        {
          question: "Can we get our own .com website address?",
          answer: "Yes — add a custom domain like vihaanwedsnaina.com for ₹1,299 for the first year, so guests type your names and land straight on your invitation. It is subject to availability: if your exact names are taken, we will suggest close alternatives before you pay for it. After the first year you can renew at the then-current price, or simply continue on your name-first link."
        },
        {
          question: "How does the QR code on our printed card work?",
          answer: "We give you a QR code to print on your traditional paper card — your family still visits and hands over the card as always. One scan opens your full wedding: the couple, your story, every function, venue maps and RSVP, not just the location. Tradition stays, digital comes with it."
        },
        {
          question: "What do you need from us, and how long does it take?",
          answer: "Just message us on WhatsApp with your names, event dates and venues, a family contact number, and your favourite photos. Your invitation is typically ready in 24–48 hours from when we receive your details; urgent 24-hour delivery is available as an add-on."
        },
        {
          question: "Can we make changes after seeing the preview?",
          answer: "Yes — two free revision rounds are included in every plan, so names, dates, venues, photos and colours can be corrected before anything goes to your guests. Please check spellings and timings carefully in the preview, as a full redesign after approval may be charged."
        },
        {
          question: "Which languages can our invitation be in?",
          answer: "Every plan — Essential, Signature and Royal — is multi-language: English, ಕನ್ನಡ and हिंदी are built into our demos, and more languages are available on request for your family. One tap switches every word, so elders can read it comfortably in their own language."
        },
        {
          question: "We don't want to show our photos. Is that okay?",
          answer: "Completely okay. Photos are optional — we can design elegant no-face invitations with illustrated bride-and-groom artwork and your names as the hero, which many families prefer. Tell us on WhatsApp and we will share suitable styles."
        },
        {
          question: "How do guests open it and RSVP? Do they need an app?",
          answer: "No app and nothing to install — your invitation opens in the browser on any smartphone, from the link you forward on WhatsApp or the QR on your printed card. Guests tap RSVP, fill in their name and who is coming, and the reply lands directly in your family's WhatsApp."
        },
        {
          question: "How long does our invitation stay live?",
          answer: "Essential stays live till 2 months after your event, Signature for 6 months, and Royal for a full year — so family can revisit your photos and story long after the day. Need it live longer? You can extend anytime for a small fee, just message us on WhatsApp."
        },
        {
          question: "We are not in your city. Can you still make our invitation?",
          answer: "Yes — we work fully remotely with couples across India. Everything happens on WhatsApp: you share your details and photos, we send your design preview, and your invitation link and QR code are delivered online. Your location does not matter."
        },
        {
          question: "Can you design for engagement, birthday or housewarming?",
          answer: "Yes. Along with weddings, we design custom invitations for engagements, birthdays, housewarmings, baby showers and anniversaries. Message us on WhatsApp with your celebration and we will share ideas and pricing."
        }
      ]
    };
  },
  methods: {
    toggleFaq(index) {
      this.activeFaq = this.activeFaq === index ? null : index;
    }
  }
};
</script>

<style scoped>
/* FAQ Hero Section */
.faq-hero {
  background: radial-gradient(ellipse 60% 60% at 50% 0%, rgba(156, 58, 74, 0.45), transparent 70%), linear-gradient(160deg, #3a0f1d 0%, #2b0d16 100%);
  padding: 100px 20px 80px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.faq-hero::before {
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

.faq-hero-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
}

.faq-hero h1 {
  font-family: "Playfair Display", Georgia, serif;
  font-size: clamp(32px, 5vw, 48px);
  color: #fdf6ec;
  font-weight: 600;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.faq-hero p {
  font-size: 22px;
  color: #fff;
  opacity: 0.95;
  font-weight: 300;
}

/* FAQ Section */
.faq-section {
  padding: 80px 20px;
  background: #faf5ee;
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

.faq-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 60px;
}

.faq-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 3px 15px rgba(0, 0, 0, 0.08);
  transition: background-color 0.3s ease, color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease, opacity 0.3s ease, border-color 0.3s ease;
}

.faq-card:hover {
  box-shadow: 0 8px 30px rgba(109, 18, 32, 0.15);
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 30px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease, border-color 0.15s ease;
  background: linear-gradient(90deg, transparent 0%, rgba(109, 18, 32, 0.03) 100%);
}

.faq-question:hover {
  background: linear-gradient(90deg, rgba(109, 18, 32, 0.05) 0%, rgba(212, 175, 55, 0.05) 100%);
}

.faq-question:active {
  transform: scale(0.98);
}

.faq-question h3 {
  font-size: 18px;
  color: #33231f;
  font-weight: 600;
  margin: 0;
  flex: 1;
  padding-right: 20px;
}

.faq-question i {
  font-size: 18px;
  color: #6d1220;
  transition: transform 0.2s ease;
  margin: 0;
}

.faq-answer {
  padding: 0 30px 25px;
  background: #fff;
}

.faq-answer p {
  font-size: 16px;
  color: #6f5a52;
  line-height: 1.8;
  margin: 0;
}

/* Slide Fade Animation - FASTER */
.slide-fade-enter-active {
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease, border-color 0.2s ease;
}

.slide-fade-leave-active {
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease, border-color 0.15s ease;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateY(-8px);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* FAQ CTA */
.faq-cta {
  text-align: center;
  padding: 50px 30px;
  background: linear-gradient(135deg, rgba(109, 18, 32, 0.05), rgba(212, 175, 55, 0.05));
  border-radius: 20px;
}

.faq-cta h2 {
  font-size: 32px;
  color: #33231f;
  margin-bottom: 15px;
  font-weight: 700;
}

.faq-cta p {
  font-size: 18px;
  color: #6f5a52;
  margin-bottom: 30px;
}

.btn-contact {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 40px;
  background: linear-gradient(135deg, #25d366 0%, #20c75a 100%);
  color: #fff;
  text-decoration: none;
  border-radius: 50px;
  font-size: 18px;
  font-weight: 600;
  transition: background-color 0.3s ease, color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease, opacity 0.3s ease, border-color 0.3s ease;
  box-shadow: 0 6px 25px rgba(37, 211, 102, 0.3);
}

.btn-contact:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 35px rgba(37, 211, 102, 0.5);
}

.btn-contact i {
  font-size: 20px;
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
  .faq-hero {
    padding: 80px 20px 60px;
  }

  .faq-hero h1 {
    font-size: 32px;
  }

  .faq-hero p {
    font-size: 18px;
  }

  .faq-section {
    padding: 60px 15px;
  }

  .faq-question {
    padding: 20px;
  }

  .faq-question h3 {
    font-size: 16px;
  }

  .faq-answer {
    padding: 0 20px 20px;
  }

  .faq-answer p {
    font-size: 15px;
  }

  .faq-cta {
    padding: 35px 20px;
  }

  .faq-cta h2 {
    font-size: 26px;
  }

  .faq-cta p {
    font-size: 16px;
  }

  .btn-contact {
    width: 90%;
    max-width: 320px;
    justify-content: center;
  }
}
</style>
