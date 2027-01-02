<template>
  <section class="testimonials-section">
    <div class="container">
      <h2 class="section-title">What couples tell us</h2>
      <p class="section-subtitle">Real words from couples who shared their day with a Web Card invitation</p>

      <div class="testimonials-grid">
        <div class="testimonial-card" v-for="(testimonial, index) in displayedTestimonials" :key="index">
          <div class="quote-icon">
            <i class="fa-solid fa-quote-left"></i>
          </div>
          <div class="stars">
            <i class="fa-solid fa-star" v-for="n in 5" :key="n"></i>
          </div>
          <p class="testimonial-text">{{ testimonial.text }}</p>
          <div class="testimonial-author">
            <div class="author-info">
              <h4>{{ testimonial.name }}</h4>
              <p>{{ testimonial.location }} • {{ testimonial.event }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="view-more-testimonials" v-if="testimonials.length > 4">
        <button @click="showAllTestimonials = !showAllTestimonials" class="btn-view-more-testimonials">
          <i :class="showAllTestimonials ? 'fa-solid fa-chevron-up' : 'fa-solid fa-comments'"></i>
          {{ showAllTestimonials ? 'Show Less' : 'View More Testimonials' }}
        </button>
      </div>

      <div class="stats-section">
        <div class="stat-item">
          <div class="stat-icon"><i class="fa-solid fa-bolt"></i></div>
          <h3>24–48 hrs</h3>
          <p>From details to ready invitation</p>
        </div>
        <div class="stat-item">
          <div class="stat-icon"><i class="fa-solid fa-language"></i></div>
          <h3>Multi-language</h3>
          <p>English, ಕನ್ನಡ, हिंदी &amp; more in one switch</p>
        </div>
        <div class="stat-item">
          <div class="stat-icon"><i class="fa-solid fa-eye"></i></div>
          <h3>Preview first</h3>
          <p>See your preview before full payment</p>
        </div>
        <div class="stat-item">
          <div class="stat-icon"><i class="fa-solid fa-location-dot"></i></div>
          <h3>Across India</h3>
          <p>Fully remote — order from anywhere, real people on WhatsApp</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "TestimonialsSection",
  data() {
    return {
      showAllTestimonials: false,
      testimonials: [
        {
          name: "Sneha & Karthik",
          location: "Bangalore",
          event: "Engagement",
          text: "Traditional Indian elements with a modern design — our families were impressed!"
        },
        {
          name: "Priya & Rohan",
          location: "Mysore",
          event: "Wedding",
          text: "Beyond our expectations! The QR code made RSVP so easy for our guests."
        },
        {
          name: "Ananya & Vikram",
          location: "Mumbai",
          event: "Wedding",
          text: "Going digital saved money and gave us an invitation guests could keep forever."
        },
        {
          name: "Meera & Arjun",
          location: "Hyderabad",
          event: "Wedding",
          text: "Everything was seamless — we got exactly what we wanted for our special day."
        }
      ]
    };
  },
  computed: {
    displayedTestimonials() {
      return this.showAllTestimonials ? this.testimonials : this.testimonials.slice(0, 4);
    }
  }
};
</script>

<style scoped>
.testimonials-section {
  padding: 42px 0;
  background: linear-gradient(180deg, #fdf6ec 0%, #faf5ee 100%);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.section-title {
  font-family: "Playfair Display", Georgia, serif;
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 600;
  text-align: center;
  margin-bottom: 15px;
  color: #3a0f1d;
}

.section-title::after {
  content: "";
  display: block;
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, #6d1220, #d4af37);
  margin: 20px auto 0;
  border-radius: 2px;
}

.section-subtitle {
  text-align: center;
  font-size: 17px;
  color: #6f5a52;
  margin-bottom: 20px;
  font-weight: 300;
  line-height: 1.5;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  max-width: 1060px;
  margin: 0 auto 24px;
}

.testimonial-card {
  background: #fffdf8;
  padding: 18px 18px 16px;
  border-radius: 16px;
  border: 1px solid rgba(212, 175, 55, 0.45);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  position: relative;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease, border-color 0.2s ease;
}

.testimonial-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 35px rgba(109, 18, 32, 0.15);
}

.quote-icon {
  position: absolute;
  top: 12px;
  right: 14px;
  font-size: 26px;
  color: rgba(109, 18, 32, 0.1);
}

.quote-icon i {
  margin: 0;
}

.stars {
  margin-bottom: 10px;
}

.stars i {
  color: #d4af37;
  font-size: 12px;
  margin-right: 3px;
}

.testimonial-text {
  font-size: 13.5px;
  line-height: 1.55;
  color: #555;
  margin-bottom: 12px;
  font-style: italic;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 15px;
}

.author-info h4 {
  font-size: 15px;
  color: #33231f;
  margin-bottom: 2px;
  font-weight: 600;
}

.author-info p {
  font-size: 12.5px;
  color: #888;
  margin: 0;
}

/* View More Testimonials Button */
.view-more-testimonials {
  text-align: center;
  margin: 40px 0;
}

.btn-view-more-testimonials {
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
  transition: background-color 0.3s ease, color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease, opacity 0.3s ease, border-color 0.3s ease;
  font-family: "Montserrat", sans-serif;
}

.btn-view-more-testimonials:hover {
  background: #6d1220;
  color: #fff;
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(109, 18, 32, 0.3);
}

.btn-view-more-testimonials i {
  font-size: 18px;
  margin: 0;
}

/* Stats Section */
.stats-section {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
  max-width: 1060px;
  margin: 0 auto;
  padding: 22px 16px;
  background: linear-gradient(160deg, #2b0d16 0%, #431426 100%);
  border: 1px solid rgba(212, 175, 55, 0.45);
  border-radius: 20px;
  box-shadow: 0 24px 50px rgba(43, 13, 22, 0.28);
  text-align: center;
}

.stat-item {
  color: #fff;
  padding: 6px 20px;
  transition: transform 0.2s ease;
}

.stat-item + .stat-item {
  border-left: 1px solid rgba(212, 175, 55, 0.28);
}

.stat-item:hover {
  transform: translateY(-5px);
}

.stat-icon {
  width: 46px;
  height: 46px;
  margin: 0 auto 12px;
  background: rgba(212, 175, 55, 0.16);
  border: 1px solid rgba(212, 175, 55, 0.5);
  border-radius: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease, border-color 0.2s ease;
}

.stat-item:hover .stat-icon {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.1);
}

.stat-icon i {
  font-size: 19px;
  color: #d4af37;
  margin: 0;
}

.stat-item h3 {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: 0.2px;
  margin-bottom: 5px;
  color: #f0d48a;
}

.stat-item p {
  font-size: 13px;
  line-height: 1.5;
  color: rgba(253, 246, 236, 0.82);
  font-weight: 400;
  margin: 0;
  opacity: 1;
}

/* Responsive */
@media only screen and (max-width: 1200px) {
  .testimonials-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media only screen and (max-width: 768px) {
  .testimonials-section {
    padding: 36px 0 88px;
  }

  .section-title {
    font-size: 29px;
  }

  .section-subtitle {
    font-size: 14.5px;
    margin-bottom: 26px;
  }

  .testimonials-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 24px;
  }

  .testimonial-card {
    padding: 12px;
    border-radius: 12px;
  }

  .quote-icon {
    display: none;
  }

  .stars {
    margin-bottom: 6px;
  }

  .stars i {
    font-size: 10px;
    margin-right: 2px;
  }

  .testimonial-text {
    font-size: 12.5px;
    line-height: 1.45;
    margin-bottom: 8px;
  }

  .author-info h4 {
    font-size: 13px;
  }

  .author-info p {
    font-size: 11.5px;
  }

  .stats-section {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px 0;
    padding: 22px 8px;
  }

  .stat-icon {
    width: 42px;
    height: 42px;
  }

  .stat-icon i {
    font-size: 17px;
  }

  .stat-item h3 {
    font-size: 19px;
  }

  .stat-item:nth-child(3) {
    border-left: none;
  }

  .stat-item p {
    font-size: 13px;
  }

  .btn-view-more-testimonials {
    width: 90%;
    max-width: 320px;
    justify-content: center;
    font-size: 14px;
    padding: 12px 25px;
  }
}
</style>
