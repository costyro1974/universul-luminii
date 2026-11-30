
// Muzică random la deschidere - alege unul din cele 3 trackuri
const tracks = [
  "music/ash-and-snow.mp3",
  "music/hold-the-flame.mp3",
  "music/the-snow-remembers.mp3"
];
window.addEventListener('load', () => {
  const pick = tracks[Math.floor(Math.random()*tracks.length)];
  const a = new Audio(pick);
  // Nu pornim automat cu sunet (browserele blochează autoplay cu sunet).
  // Afișăm în consolă ce melodie ar porni. Utilizatorul apasă Play pe trackul dorit.
  console.log("Melodia random aleasă:", pick);
});
