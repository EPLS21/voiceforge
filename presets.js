// VoiceForge preset library: 216 original voice-effect presets.
// Each preset is a parameter set for the live effects chain:
// pitch (semitones), echo (0-0.8), dist (0-1), bright (lowpass Hz),
// chorus (0-1), reverb (0-1).
(function () {
  const bases = {
    "Anime": [
      ["Cantora Virtual", 7, 0.10, 0.05, 11000, 0.35, 0.25],
      ["Heroína Anime", 5, 0.05, 0.00, 10500, 0.20, 0.15],
      ["Herói Shounen", 2, 0.05, 0.10, 9000, 0.10, 0.10],
      ["Vilão Anime", -4, 0.20, 0.25, 5000, 0.30, 0.35],
      ["Sensei Sábio", -3, 0.15, 0.05, 4500, 0.10, 0.40],
      ["Garota Kawaii", 9, 0.05, 0.00, 12000, 0.30, 0.10],
      ["Samurai", -2, 0.10, 0.15, 6000, 0.05, 0.20],
      ["Ninja Sussurrante", 1, 0.25, 0.05, 7000, 0.20, 0.30],
      ["Princesa Mágica", 6, 0.20, 0.00, 11500, 0.45, 0.45],
      ["Demônio Anime", -7, 0.30, 0.45, 3500, 0.40, 0.50],
      ["Androide Anime", 3, 0.10, 0.30, 8000, 0.60, 0.15],
      ["Idol de Palco", 6, 0.15, 0.00, 12000, 0.50, 0.35],
    ],
    "Séries e Filmes": [
      ["Narrador Sombrio", -3, 0.08, 0.05, 4200, 0.05, 0.30],
      ["Detetive Noir", -4, 0.12, 0.20, 3800, 0.00, 0.25],
      ["Chefão da Máfia", -5, 0.10, 0.15, 4000, 0.05, 0.20],
      ["Agente Secreto", -1, 0.05, 0.10, 6500, 0.00, 0.10],
      ["Locutor de Trailer", -6, 0.25, 0.10, 5000, 0.10, 0.60],
      ["Cowboy", -3, 0.15, 0.30, 4500, 0.00, 0.20],
      ["Pirata", -2, 0.10, 0.35, 5500, 0.10, 0.25],
      ["Rei Medieval", -4, 0.20, 0.10, 4800, 0.10, 0.55],
      ["Rainha Poderosa", 2, 0.15, 0.05, 8000, 0.20, 0.45],
      ["Zumbi de Filme", -8, 0.20, 0.60, 2500, 0.30, 0.30],
      ["Vampiro Elegante", -3, 0.30, 0.05, 6000, 0.25, 0.50],
      ["Apresentador de TV", 1, 0.05, 0.00, 10000, 0.15, 0.15],
    ],
    "Desenhos": [
      ["Esquilo Animado", 10, 0.05, 0.00, 12000, 0.20, 0.05],
      ["Pato Bravo", 6, 0.05, 0.50, 7000, 0.30, 0.05],
      ["Coelho Esperto", 4, 0.05, 0.10, 9500, 0.15, 0.10],
      ["Vovó Fofa", 3, 0.10, 0.05, 6000, 0.35, 0.15],
      ["Bebê Chorão", 11, 0.05, 0.10, 11000, 0.25, 0.05],
      ["Gigante Gentil", -9, 0.15, 0.10, 3000, 0.10, 0.35],
      ["Bruxa Malvada", 5, 0.25, 0.40, 6500, 0.45, 0.40],
      ["Palhaço Maluco", 5, 0.20, 0.25, 9000, 0.55, 0.20],
      ["Super-Herói", -2, 0.10, 0.05, 8500, 0.10, 0.30],
      ["Robô de Desenho", 0, 0.10, 0.35, 7500, 0.70, 0.10],
      ["Gato Falante", 7, 0.10, 0.15, 10000, 0.40, 0.10],
      ["Monstro Fofo", -6, 0.10, 0.30, 4000, 0.20, 0.25],
    ],
    "Monstros e Vilões": [
      ["Demônio Profundo", -10, 0.35, 0.55, 2200, 0.40, 0.60],
      ["Fantasma", 2, 0.55, 0.10, 5000, 0.60, 0.80],
      ["Possuído", -6, 0.30, 0.70, 3000, 0.65, 0.45],
      ["Dragão", -8, 0.30, 0.50, 2800, 0.30, 0.65],
      ["Lobisomem", -7, 0.20, 0.65, 3200, 0.25, 0.35],
      ["Múmia", -5, 0.40, 0.40, 2600, 0.20, 0.70],
      ["Esqueleto", 3, 0.35, 0.30, 6500, 0.50, 0.55],
      ["Bruxo Sombrio", -4, 0.35, 0.25, 4200, 0.35, 0.60],
      ["Alienígena", 4, 0.25, 0.30, 8500, 0.80, 0.30],
      ["Mutante", -5, 0.20, 0.75, 3500, 0.45, 0.30],
      ["Sombra Sussurrante", -2, 0.50, 0.15, 3800, 0.55, 0.75],
      ["Rei do Submundo", -9, 0.40, 0.45, 2400, 0.30, 0.80],
    ],
    "Robôs e Ficção": [
      ["Robô Clássico", 0, 0.08, 0.40, 7000, 0.75, 0.10],
      ["IA da Nave", 2, 0.12, 0.15, 9000, 0.65, 0.20],
      ["Ciborgue", -3, 0.10, 0.50, 5500, 0.60, 0.15],
      ["Android Feminina", 5, 0.10, 0.20, 10000, 0.70, 0.15],
      ["Computador Retrô", 1, 0.15, 0.55, 4500, 0.50, 0.10],
      ["Astronauta no Rádio", 0, 0.20, 0.45, 3200, 0.20, 0.15],
      ["Piloto de Caça", -1, 0.15, 0.50, 3500, 0.15, 0.10],
      ["Holograma", 3, 0.30, 0.20, 9500, 0.85, 0.40],
      ["Máquina de Guerra", -7, 0.15, 0.65, 3000, 0.50, 0.25],
      ["Droid Engraçado", 8, 0.10, 0.35, 10500, 0.80, 0.10],
      ["Voz do Sistema", -2, 0.10, 0.25, 8000, 0.55, 0.20],
      ["Portal Dimensional", 0, 0.60, 0.30, 6000, 0.90, 0.85],
    ],
    "Engraçadas": [
      ["Voz de Hélio", 12, 0.05, 0.00, 12000, 0.20, 0.05],
      ["Voz de Trovão", -11, 0.25, 0.30, 2000, 0.15, 0.50],
      ["Bêbado de Bar", -2, 0.20, 0.20, 5000, 0.65, 0.20],
      ["Locutor de Futebol", 2, 0.15, 0.15, 9000, 0.10, 0.35],
      ["Vendedor de Feira", 3, 0.10, 0.25, 8500, 0.20, 0.20],
      ["Dublador de Novela", -3, 0.20, 0.05, 6500, 0.25, 0.40],
      ["Criança Travessa", 9, 0.05, 0.05, 11500, 0.25, 0.08],
      ["Velhinho Ranzinza", -4, 0.10, 0.35, 4200, 0.30, 0.15],
      ["Surfista Relax", -1, 0.25, 0.05, 7000, 0.45, 0.25],
      ["Cantor de Banheiro", 1, 0.45, 0.05, 8000, 0.30, 0.80],
      ["Telefone Antigo", 0, 0.10, 0.60, 2800, 0.10, 0.10],
      ["Megafone da Rua", 1, 0.20, 0.70, 4000, 0.10, 0.30],
    ],
  };

  const variants = [
    { suffix: "", pitch: 0, echo: 0, dist: 0 },
    { suffix: " Turbo", pitch: 1.5, echo: 0.08, dist: 0.08 },
    { suffix: " Sombrio", pitch: -1.5, echo: 0.12, dist: 0.12 },
  ];

  const presets = [];
  for (const [category, list] of Object.entries(bases)) {
    for (const [name, pitch, echo, dist, bright, chorus, reverb] of list) {
      for (const v of variants) {
        presets.push({
          id: (category + "-" + name + v.suffix).toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          name: name + v.suffix,
          category,
          pitch: Math.max(-12, Math.min(12, pitch + v.pitch)),
          echo: Math.min(0.8, echo + v.echo),
          dist: Math.min(1, dist + v.dist),
          bright,
          chorus,
          reverb,
        });
      }
    }
  }

  window.VOICEFORGE_PRESETS = presets;
  window.VOICEFORGE_CATEGORIES = Object.keys(bases);
})();
