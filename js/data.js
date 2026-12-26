// Fish Count species and habitats.
// Every painting faces LEFT, so facesRight is false for all of them.
// plural is the name used in "How many …?" and "Yay! 7 …!".
window.HABITATS = {
  reef:     { id: "reef",     name: "Coral Reef",       bg: "img/bg/reef.webp",     fallback: "#29a8df" },
  lagoon:   { id: "lagoon",   name: "Turquoise Lagoon", bg: "img/bg/tropical.webp", fallback: "#1fb6d8" },
  aquarium: { id: "aquarium", name: "Planted Aquarium", bg: "img/bg/aquarium.webp", fallback: "#4c9956" },
  river:    { id: "river",    name: "Sunlit River",     bg: "img/bg/river.webp",    fallback: "#3b8f9c" },
  ocean:    { id: "ocean",    name: "Open Ocean",       bg: "img/bg/ocean.webp",    fallback: "#185fb8" },
  kelp:     { id: "kelp",     name: "Kelp Forest",      bg: "img/bg/kelp.webp",     fallback: "#1b6fa3" },
};

window.SPECIES = [
  { slug: "clownfish",            name: "Clownfish",            plural: "Clownfish",            facesRight: false, habitats: ["reef", "lagoon"] },
  { slug: "blue-tang",            name: "Blue Tang",            plural: "Blue Tangs",           facesRight: false, habitats: ["lagoon", "reef"] },
  { slug: "goldfish",             name: "Goldfish",             plural: "Goldfish",             facesRight: false, habitats: ["aquarium"] },
  { slug: "koi",                  name: "Koi",                  plural: "Koi",                  facesRight: false, habitats: ["aquarium", "river"] },
  { slug: "betta",                name: "Betta",                plural: "Bettas",               facesRight: false, habitats: ["aquarium"] },
  { slug: "queen-angelfish",      name: "Queen Angelfish",      plural: "Queen Angelfish",      facesRight: false, habitats: ["reef", "lagoon"] },
  { slug: "discus",               name: "Discus",               plural: "Discus",               facesRight: false, habitats: ["aquarium"] },
  { slug: "neon-tetra",           name: "Neon Tetra",           plural: "Neon Tetras",          facesRight: false, habitats: ["aquarium"] },
  { slug: "lionfish",             name: "Lionfish",             plural: "Lionfish",             facesRight: false, habitats: ["reef", "lagoon"] },
  { slug: "moorish-idol",         name: "Moorish Idol",         plural: "Moorish Idols",        facesRight: false, habitats: ["lagoon", "reef"] },
  { slug: "porcupine-pufferfish", name: "Porcupine Pufferfish", plural: "Porcupine Pufferfish", facesRight: false, habitats: ["reef", "lagoon"] },
  { slug: "lined-seahorse",       name: "Lined Seahorse",       plural: "Lined Seahorses",      facesRight: false, habitats: ["kelp", "lagoon"] },
  { slug: "parrotfish",           name: "Parrotfish",           plural: "Parrotfish",           facesRight: false, habitats: ["reef", "lagoon"] },
  { slug: "picasso-triggerfish",  name: "Picasso Triggerfish",  plural: "Picasso Triggerfish",  facesRight: false, habitats: ["lagoon", "reef"] },
  { slug: "mandarinfish",         name: "Mandarinfish",         plural: "Mandarinfish",         facesRight: false, habitats: ["reef", "lagoon"] },
  { slug: "rainbow-trout",        name: "Rainbow Trout",        plural: "Rainbow Trout",        facesRight: false, habitats: ["river"] },
  { slug: "great-white-shark",    name: "Great White Shark",    plural: "Great White Sharks",   facesRight: false, habitats: ["ocean"] },
  { slug: "hammerhead",           name: "Hammerhead Shark",     plural: "Hammerhead Sharks",    facesRight: false, habitats: ["ocean"] },
  { slug: "royal-gramma",         name: "Royal Gramma",         plural: "Royal Grammas",        facesRight: false, habitats: ["reef", "lagoon"] },
  { slug: "yellow-boxfish",       name: "Yellow Boxfish",       plural: "Yellow Boxfish",       facesRight: false, habitats: ["lagoon", "reef"] },
];
