// Single source of truth for design samples shown on Home and Our Work.
// Only real, live demos — every card opens exactly what its name and cover show.
const portfolioSamples = [
  {
    name: "Royal Plum Cinematic",
    couple: "Aliya & Ranbir",
    category: "Wedding",
    blurb: "Tap-to-open cover, music, three languages and WhatsApp RSVP",
    thumbnail: "https://aliya-weds-ranbir.netlify.app/og-image.jpg",
    focal: "center 30%",
    link: "https://aliya-weds-ranbir.netlify.app/"
  },
  {
    name: "Royal Maroon Cinematic",
    couple: "Aarav & Meera",
    category: "Wedding",
    blurb: "Maroon and gold cinematic cover with scratch reveal and countdown",
    thumbnail: "https://aarav-and-meera.netlify.app/og-image.jpg",
    focal: "center 30%",
    link: "https://aarav-and-meera.netlify.app/"
  },
  {
    name: "Classic Royal",
    couple: "Ranbir & Aliya",
    category: "Wedding",
    blurb: "Our original full-feature invitation, coded line by line",
    thumbnail: require("../assets/CarousalPics/2.jpg"),
    focal: "center 12%",
    link: "https://ranbir-weds-aliya.netlify.app/"
  },
  {
    name: "Cream & Brown Classic",
    couple: "Web Card sample",
    category: "Wedding",
    blurb: "A clean, photo-led card design for a traditional celebration",
    thumbnail: require("../assets/CarousalPics/3.jpg"),
    focal: "center 25%",
    link: "https://webcard-2.netlify.app/"
  },
  {
    name: "Traditional Charm",
    couple: "Meenaz & Nabeela",
    category: "Wedding",
    blurb: "A warm traditional design with events, gallery and maps",
    thumbnail: require("../assets/CarousalPics/4.jpg"),
    focal: "center 20%",
    link: "https://meenaz-weds-nabeela.netlify.app/"
  }
];

export default portfolioSamples;
