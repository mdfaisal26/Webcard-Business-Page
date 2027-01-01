<template>
  <div id="aboutUsContainer">
    <section class="about-hero">
      <div class="about-hero-content">
        <h1 class="animate-fade-in">Meet the Team Behind Web Card</h1>
        <p class="animate-fade-in-delay">Passionate creators bringing your celebrations to life digitally</p>
      </div>
    </section>

    <section class="container about-section">
      <div class="team-grid">
        <div class="team-card animate-slide-in-left">
          <div class="team-image-wrapper">
            <div class="team-image">
              <img src="../assets/Faisal img.jpeg" alt="Mohammed Faisal, co-founder of Web Card" loading="lazy" />
            </div>
          </div>
          <div class="team-content">
            <h2>Mohammed Faisal</h2>
            <p class="role">Co-founder & Creative Director</p>
            <p class="bio">Faisal designs and hand-codes every Web Card invitation himself — the covers, the music, the little details guests remember. When you message us, you talk to the person building your invitation.</p>
            <div class="social-links">
              <a href="https://instagram.com/md_faisal_26?igshid=NzZlODBkYWE4Ng==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i class="fa-brands fa-instagram"></i>
              </a>
              <a href="https://wa.me/917411242726" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <i class="fa-brands fa-whatsapp"></i>
              </a>
              <a href="https://www.linkedin.com/in/mohammedfaisal26/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i class="fa-brands fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>

        <div class="team-card animate-slide-in-right">
          <div class="team-image-wrapper">
            <div class="team-image">
              <img src="../assets/Hassan img.jpeg" alt="Hassan Mohammed Nabeel, co-founder of Web Card" loading="lazy" />
            </div>
          </div>
          <div class="team-content">
            <h2>Hassan Mohammed Nabeel</h2>
            <p class="role">Co-founder & Lead Developer</p>
            <p class="bio">Hassan builds the technology behind Web Card, making sure every invitation loads fast on any phone and every button, map and RSVP works exactly as your guests expect.</p>
            <div class="social-links">
              <a href="https://instagram.com/hassan.hmn?igshid=NzZlODBkYWE4Ng==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i class="fa-brands fa-instagram"></i>
              </a>
              <a href="https://wa.me/917795077266" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <i class="fa-brands fa-whatsapp"></i>
              </a>
              <a href="https://www.linkedin.com/in/hassan-mohammed-nabeel/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i class="fa-brands fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="our-story">
        <h2>Our Story</h2>
        <p>Web Card was born from a simple idea: make beautiful, eco-friendly invitations accessible to everyone. We believe every celebration deserves a unique, memorable invitation that guests will cherish. Combining traditional values with modern technology, we've created a platform that honors your traditions while embracing the future.</p>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "AboutUs",
  methods: {
    openUrlInNewTab(url) {
      window.open(url, "_blank");
    }
  }
};
</script>

<style scoped>
/* About Hero Section */
.about-hero {
  background: radial-gradient(ellipse 60% 60% at 50% 0%, rgba(156, 58, 74, 0.45), transparent 70%), linear-gradient(160deg, #3a0f1d 0%, #2b0d16 100%);
  padding: 100px 20px 80px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.about-hero::before {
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

.about-hero-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
}

.about-hero h1 {
  font-family: "Playfair Display", Georgia, serif;
  font-size: clamp(32px, 5vw, 48px);
  color: #fdf6ec;
  font-weight: 600;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.about-hero p {
  font-size: 22px;
  color: #fff;
  opacity: 0.95;
  font-weight: 300;
}

/* About Section */
.about-section {
  padding: 80px 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.team-grid {
  display: grid;
  gap: 45px;
  margin-bottom: 60px;
}

.team-card {
  display: flex;
  gap: 35px;
  align-items: center;
  background: linear-gradient(180deg, #faf5ee 0%, #fdf6ec 100%);
  padding: 35px;
  border-radius: 20px;
  box-shadow: 0 5px 30px rgba(0, 0, 0, 0.08);
  transition: box-shadow 0.2s ease;
}

.team-card:hover {
  box-shadow: 0 10px 40px rgba(109, 18, 32, 0.15);
}

.team-image-wrapper {
  flex-shrink: 0;
}

.team-image {
  width: 180px;
  height: 180px;
  border-radius: 50%;
  overflow: hidden;
  border: 5px solid transparent;
  background: linear-gradient(135deg, #6d1220, #d4af37);
  padding: 5px;
  box-shadow: 0 8px 25px rgba(109, 18, 32, 0.3);
}

.team-image img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.team-content {
  flex: 1;
}

.team-content h2 {
  font-size: 28px;
  color: #33231f;
  margin-bottom: 8px;
  font-weight: 700;
}

.role {
  font-size: 17px;
  color: #6d1220;
  font-weight: 600;
  margin-bottom: 14px;
}

.bio {
  font-size: 15px;
  color: #6f5a52;
  line-height: 1.7;
  margin-bottom: 18px;
}

.social-links {
  display: flex;
  gap: 15px;
}

.social-links a {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6d1220, #9c3a4a);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease, border-color 0.2s ease;
  box-shadow: 0 4px 15px rgba(109, 18, 32, 0.2);
}

.social-links a:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(109, 18, 32, 0.4);
  background: #d4af37;
}

.social-links i {
  font-size: 20px;
  margin: 0;
}

/* Our Story Section */
.our-story {
  text-align: center;
  padding: 45px 35px;
  background: linear-gradient(135deg, rgba(109, 18, 32, 0.05), rgba(212, 175, 55, 0.05));
  border-radius: 20px;
  margin-top: 15px;
}

.our-story h2 {
  font-size: 32px;
  color: #33231f;
  margin-bottom: 20px;
  font-weight: 700;
}

.our-story p {
  font-size: 17px;
  color: #6f5a52;
  line-height: 1.7;
  max-width: 900px;
  margin: 0 auto;
}

/* Animations */
.animate-fade-in {
  animation: fadeIn 0.6s ease-out;
}

.animate-fade-in-delay {
  animation: fadeIn 0.6s ease-out 0.2s backwards;
}

.animate-slide-in-left {
  animation: slideInLeft 0.6s ease-out;
}

.animate-slide-in-right {
  animation: slideInRight 0.6s ease-out;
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

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Responsive */
@media only screen and (max-width: 768px) {
  .about-hero {
    padding: 80px 20px 60px;
  }

  .about-hero h1 {
    font-size: 32px;
  }

  .about-hero p {
    font-size: 18px;
  }

  .about-section {
    padding: 60px 15px;
  }

  .team-grid {
    gap: 30px;
    margin-bottom: 40px;
  }

  .team-card {
    flex-direction: column;
    text-align: center;
    padding: 28px 20px;
    gap: 20px;
  }

  .team-image {
    width: 140px;
    height: 140px;
  }

  .team-content h2 {
    font-size: 24px;
  }

  .role {
    font-size: 15px;
  }

  .bio {
    font-size: 14px;
  }

  .social-links {
    justify-content: center;
    gap: 12px;
  }

  .social-links a {
    width: 38px;
    height: 38px;
  }

  .social-links i {
    font-size: 18px;
  }

  .our-story {
    padding: 32px 22px;
    margin-top: 10px;
  }

  .our-story h2 {
    font-size: 26px;
    margin-bottom: 16px;
  }

  .our-story p {
    font-size: 15px;
  }
}
</style>
