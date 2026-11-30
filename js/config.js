/*
  BERG VISUALS — INSTELLINGEN
  ---------------------------------------------------------------
  Dit is het enige bestand dat je hoeft aan te passen.

  VIDEO TOEVOEGEN OF WISSELEN
  Elke video kan op twee manieren:
  1. Eigen bestand (zoals nu): zet de video in assets/video/ en vul in:
       file:   "assets/video/naam.mp4"
       poster: "assets/video/naam.jpg"   (thumbnail)
  2. YouTube: vul "youtube" in met de ID (het stukje na "v=" in de link).
     Voorbeeld: https://www.youtube.com/watch?v=dQw4w9WgXcQ  ->  "dQw4w9WgXcQ"
     Als youtube is ingevuld, gebruikt de site YouTube.
  - Volgorde hieronder = volgorde op de site.
  - Geen file en geen youtube = een nette lege plek.

  WHATSAPP
  - Nummer in internationaal formaat, zonder +, spaties of 0 vooraan.
    06 12345678  ->  "31612345678"
*/

window.BERG = {
  whatsapp: {
    number: "31612285144",            // bv. "31612345678"
    message: "Hoi Rik! Ik zag je website en wil graag even sparren over een video."
  },

  // Contactgegevens onderaan de site
  contact: {
    email:     "info@bergvisuals.com",
    phone:     "06 12285144",
    address:   "Burgemeester Wildenberglaan 59",
    city:      "5764 RC De Rips",
    instagram: "https://www.instagram.com/berg_visuals/"
  },

  // Bannerfilm achter het logo (stil, loopt automatisch).
  // Zet het bestand in de map assets/video/.
  showreel: {
    desktop: "assets/video/showreel.mp4",
    mobile:  "assets/video/showreel-mobile.mp4",
    poster:  "assets/video/showreel-poster.jpg"
  },

  // Laadanimatie aan of uit
  loader: true,

  videos: [
    { title: "Spits - Brandmovie",             youtube: "enBDrjEYYAE",     poster: "assets/video/spits.jpg" },
    // Tijdelijk uit. Terugzetten: haal de twee schuine strepen (//) aan het begin van de regel hieronder weg.
    // { title: "Onze Zuivel - Brandmovie",    youtube: "SJ1AjKzqO1Y",     poster: "assets/video/onze-zuivel.jpg" },
    { title: "Expandable - Productvideo",      youtube: "747dIe1c8b4",      poster: "assets/video/expandable.jpg" },
    { title: "Fons Linders - Brandmovie",      youtube: "tvKZIyZOaBU",    poster: "assets/video/fons-linders.jpg" },
    { title: "Pullingdays - Aftermovie 2025",  youtube: "B7fkTedv-rQ",     poster: "assets/video/pullingdays.jpg" },
    { title: "LAAR Automotive - Release film", youtube: "PMDfiQOYmDE", poster: "assets/video/laar-automotive.jpg" },
    { title: "Festifood - Brandmovie",         youtube: "chFxV4XhBi8",       poster: "assets/video/festifood.jpg" }
  ]
};
