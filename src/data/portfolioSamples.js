// Single source of truth for design samples shown on Home and Our Work.
// Only real, live demos — every card opens exactly what its name and cover show.
// Royal Maroon leads: it is the flagship design and the showcase mockup.
const portfolioSamples = [
  {
    name: "Royal Maroon Cinematic",
    plan: "Royal",
    couple: "Aarav & Meera",
    category: "Wedding",
    tag: "Most loved",
    blurb: "Maroon and gold cinematic cover with scratch reveal and countdown",
    thumbnail: "https://aarav-and-meera.netlify.app/assets/hero-web.webp",
    focal: "center 32%",
    link: "https://aarav-and-meera.netlify.app/"
  },
  {
    name: "Royal Plum Cinematic",
    plan: "Signature",
    couple: "Aliya & Ranbir",
    category: "Wedding",
    tag: "Cinematic",
    blurb: "Tap-to-open cover, music, three languages and WhatsApp RSVP",
    thumbnail: "https://aliya-weds-ranbir.netlify.app/images/aliaranbir/hero-828.webp",
    focal: "center 0%",
    link: "https://aliya-weds-ranbir.netlify.app/"
  },
  {
    name: "Classic Royal",
    plan: "Signature",
    couple: "Ranbir & Aliya",
    category: "Wedding",
    tag: "Classic",
    blurb: "Our original full-feature invitation, coded line by line",
    thumbnail: require("../assets/CarousalPics/2.jpg"),
    focal: "center 0%",
    link: "https://ranbir-weds-aliya.netlify.app/"
  },
  {
    name: "Cream & Brown Classic",
    plan: "Essential",
    couple: "Web Card sample",
    category: "Wedding",
    tag: "Classic",
    blurb: "A clean, photo-led card design for a traditional celebration",
    thumbnail: require("../assets/CarousalPics/3.jpg"),
    focal: "center 25%",
    link: "https://webcard-2.netlify.app/"
  },
  {
    name: "Traditional Charm",
    plan: "Essential",
    couple: "Meenaz & Nabeela",
    category: "Wedding",
    tag: "Traditional",
    blurb: "A warm traditional design with events, gallery and maps",
    thumbnail: require("../assets/CarousalPics/4.jpg"),
    focal: "center 20%",
    link: "https://webcard-traditional-charm.netlify.app/"
  }
];

export default portfolioSamples;
