// Cartes bannies en tournoi, reprises des annonces officielles de Riot (playriftbound.com).
// Pour mettre à jour : ajouter les cartes, puis changer "date". Noms exactement comme dans cards.js, "Nom, Sous-titre".
window.BANS = {
  date: "2026-11-23",
  url: "https://playriftbound.com/en-us/rules-hub/",
  // Bannies en Standard ET en 2v2
  std: {
    "2026-03-31": ["Called Shot", "Draven, Vanquisher", "Fight or Flight", "Scrapheap", "The Dreaming Tree", "Obelisk of Power", "Reaver's Row"],
    "2026-07-24": ["Stealthy Pursuer", "The Arena's Greatest", "Aspirant's Climb"],
    "2026-09-18": ["Ekko, Recurrent", "Stacked Deck"],
    "2026-11-23": ["Riven, Broken Blade", "Zhonya's Hourglass", "Stellacorn Herder", "Nocturne, Horrifying", "Rhasa the Sunderer", "Brynhir Thundersong", "Dazzling Aurora", "Baited Hook", "Emperor's Dais", "Star Spring"]
  },
  // Bannies en 2v2 seulement (Riot : "Master Yi, Wuju Bladesman")
  duo: { "2026-07-24": ["Wuju Bladesman, Starter"] }
};
