const MONSTRUOS_LIDERES = [
  {
    id: 1,
    nombre: "Escarabajo Magma",
    elemento: "Fuego",
    terreno: "Tierras de Magma",
    coste: 0,
    atk: 5,
    def: 8,
    origen: "lider",
    img: "cartas/lider_1.webp",
    pasiva: "Aura Ígnea: +1 ATK permanente a tus cartas de Fuego y quema 1 al atacante.",
    floop: "Erupción: Destruye escudos e inflige 3 de daño directo."
  },
  {
    id: 2,
    nombre: "Zorro Nube",
    elemento: "Agua",
    terreno: "Llanuras Azules",
    coste: 0,
    atk: 4,
    def: 8,
    origen: "lider",
    img: "cartas/lider_2.webp",
    pasiva: "Flujo Congelante: Reduce en 1 el ATK del enemigo de enfrente cada turno.",
    floop: "Tsunami Neón: Congela al enemigo 1 turno y te da +1 energía."
  },
  {
    id: 3,
    nombre: "Cangrejo Cristal",
    elemento: "Tierra",
    terreno: "Campos Dorados",
    coste: 0,
    atk: 4,
    def: 10,
    origen: "lider",
    img: "cartas/lider_3.webp",
    pasiva: "Coraza de Gemas: Tus aliados reciben 1 punto menos de daño físico.",
    floop: "Muralla de Cristal: Cura +3 HP y levanta escudo protector."
  },
  {
    id: 4,
    nombre: "Gato-Murciélago",
    elemento: "Aire",
    terreno: "Tierras Áridas",
    coste: 0,
    atk: 5,
    def: 7,
    origen: "lider",
    img: "cartas/lider_4.webp",
    pasiva: "Brisa Veloz: Robas 1 carta adicional cada 2 turnos.",
    floop: "Tornado Amatista: Empuja a una criatura rival y ataca directo."
  }
];

const TERRENOS = ["Campos Dorados", "Llanuras Azules", "Tierras de Magma", "Pantano Oscuro", "Tierras Dulces", "Tierras Áridas"];
const TIPOS = ["Criatura", "Criatura", "Criatura", "Hechizo", "Edificio"];
const NOMBRES_BASE = [
  "Pulpo Trompeta","Calabaza Calavera","Nube Bigote","Árbol Cerebro","Tostadora Furiosa","Búho Reloj de Arena","Helado Derretido","Caballero Cubeta","Bomba de Chile",
  "Caracol Cohete","Rey Brócoli","Calcetín Fantasma","Castillo de Gelatina","Pimiento Lanzallamas","Cactus Saxofón","Lluvia de Tacos","Pez Bombilla","Cráneo de Cristal",
  "Sandía Pirata","Nube de Algodón","Perro Salchicha Dragón","Espejo de Lodo","Robot de Cartón","Medusa Paraguas","Zanahoria Cohete","Murciélago Reloj","Torre de Donas",
  "Tiburón Guitarra","Monstruo Espagueti","Sombrero Volador","Silla Trono","Dragón Palomitas","Flamenco Helado","Llave Inglesa Gigante","Búho Lámpara","Caldero Bailarín",
  "Castillo de Hielo","Rey León de Trigo","Zombi Gelatina","Volcán Pastel","Fénix Pimienta","Escorpión Reloj","Rayo Embotellado","Espantapájaros Calabaza","Rana Rey del Lodo",
  "Rana Cohete","Gólem de Queso","Espada de Humo","Árbol de Fuego","Calamar Reloj","Caballo de Maíz","Torre de Gelatina","Murciélago Lava","Nube de Lodo",
  "Chile Cohete","Ballena Nube","Hongo Hipnótico","Muro de Galleta","Toro de Piedra","Espantapájaros Ninja","Poción Burbuja","Calabaza Bomba","Fénix de Caramelo",
  "Cocodrilo Reloj","Sol de Queso","Medusa Eléctrica","Horno Volcán","Unicornio de Algodón","Escarabajo Brújula","Soplete de Lava","Tortuga Isla","Fantasma de Humo",
  "Pingüino Tostadora","Monstruo Maíz Rey","Árbol Calavera","Dragón Helado","Volcán Sombrero","Cactus Guitarra","Lluvia de Peces","Bomba de Miel","Caballero Calabaza",
  "Tostadora Cohete","Rey Queso Suizo","Nube Paraguas","Espantapájaros Guitarra","Sapo Caldero","Cactus Cohete","Ballena Submarino","Calabaza Reloj","Pastel Explosivo",
  "Pato Corneta","Volcán Helado","Gusano Libro","Fantasma Calcetín","Castillo de Queso","Escorpión Trompeta","Lluvia de Dulces","Pez Guitarra","Zombi Brócoli",
  "Pulpo Reloj","Panqueque Guerrero","Torre de Tiza","Dragón Taza de Té","Calabaza Pirata","Espantapájaros Helado","Rayo de Queso","Gólem de Ladrillo","Nube de Chispas",
  "Cebolla Caballero","Nube de Helado","Cangrejo Volcán","Farol Fantasma","Ballena Globo","Reloj de Arena Viviente","Tormenta de Palomitas","Sapo Paraguas","Pastel Gigante",
  "Tostadora Dragón","Pingüino Helado Gigante","Calabaza Espantapájaros","Castillo de Algodón","Sapo Esqueleto","Cactus Tornado","Pez Reloj","Mago Queso Derretido","Bomba de Magma",
  "Rey Panqueque","Pulpo Volcán","Árbol Reloj","Fantasma Helado","Maíz Caballero","Caldero de Lodo","Tiburón Cohete","Gato Taza de Té","Escorpión de Lava",
  "Cangrejo Helado","Rey Chile","Torre de Palomitas","Búho Reloj","Sapo Volcán","Espantapájaros Cohete","Nube de Queso","Tiburón Lava","Murciélago Trompeta",
  "Caracol Volcán","Pingüino Paraguas","Árbol de Queso","Escorpión Arena","Calabaza Fantasma","Gallo de Trigo","Torre de Helado","Pulpo Chispa","Dragón Caldero",
  "Cactus Helado","Rey Tomate","Bomba de Humo","Torre de Lava","Gato Paraguas","Reloj Volador","Tiburón Trompeta","Calabaza Volcán","Sapo de Queso",
  "Pulpo Helado","Rey Elote Dorado","Sapo Bomba","Torre Queso Fundido","Dragón Tostadora","Reloj Caminante","Ballena Trompeta","Calabaza Espada","Volcán de Helado",
  "Cangrejo Tostadora","Rey Calabaza Lava","Nube Rayo","Torre de Maíz","Sapo Reloj","Cactus Guitarra Eléctrica","Pingüino Volcán","Castillo Gelatina Real","Fantasma Trompeta",
  "Dragón Paraguas","Rey Elote Fuego","Nube de Caramelo","Torre de Relojes","Sapo Trompeta","Caballero Panqueque","Pulpo Tostadora","Fantasma Glacial","Cactus Caldero",
  "Rey Tortuga Lava","Nube de Espagueti","Pingüino Reloj","Torre de Calabaza","Dragón Helado Fresa","Escorpión Cactus","Bomba de Queso","Gato Volcán","Ballena Paraguas",
  "Rey Queso Volcán","Pulpo de Algodón","Caballero Reloj","Torre Hielo Eterno","Sapo Espantapájaros","Fantasma Caldero","Tiburón Tostadora","Nube Trompeta Celestial"
];

const CATALOGO_CARTAS = Array.from({ length: 233 }, (_, i) => {
  const id = i + 5;
  const imgNum = i + 1;
  const esTorneo = i >= 156;
  const tipo = TIPOS[i % TIPOS.length];
  const terreno = TERRENOS[i % TERRENOS.length];
  const coste = esTorneo ? ((i % 2) + 2) : ((i % 3) + 1);
  const atk = tipo === "Hechizo" ? 0 : (esTorneo ? 4 + (i % 3) : 1 + (i % 4));
  const def = tipo === "Hechizo" ? 0 : (esTorneo ? 5 + (i % 6) : 3 + (i % 5));
  const nombre = NOMBRES_BASE[i % NOMBRES_BASE.length] + (i >= NOMBRES_BASE.length ? ` #${Math.floor(i / NOMBRES_BASE.length) + 1}` : "");

  return {
    id,
    nombre,
    tipo,
    terreno,
    coste,
    atk,
    def,
    origen: esTorneo ? "torneo" : "sobre",
    rareza: esTorneo ? "Exclusiva Torneo" : (coste === 3 ? "Épica" : (coste === 2 ? "Rara" : "Común")),
    img: `cartas/${imgNum}.webp`,
    floop: esTorneo
      ? "Poder Supremo: Inflige 3 de daño directo y otorga escudo a tu línea."
      : "FLOOP Especial: Activa ventaja elemental en su carril."
  };
});

window.TODAS_LAS_CARTAS = [...MONSTRUOS_LIDERES, ...CATALOGO_CARTAS];
