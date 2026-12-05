/* ==========================================================================
   BASE DE DATOS DE COLORIMETRÍA (COLORES BASE Y ESTACIONES)
   ========================================================================== */
const COLOR_DATABASE = {
  "azul-marino": {
    name: "Azul Marino",
    hex: "#1E293B",
    harmonyType: "Armonía Clásica & Complementaria Suave",
    description:
      "El azul marino proyecta autoridad, serenidad y elegancia atemporal. Funciona como un neutro estructurado que suaviza los contrastes frente al negro puro.",
    bestWith: [
      { name: "Blanco Marfil", hex: "#FAF8F5" },
      { name: "Camel / Tierra", hex: "#C19A6B" },
      { name: "Terracota", hex: "#B45309" },
      { name: "Gris Perla", hex: "#CBD5E1" },
      { name: "Burdeos", hex: "#7F1D1D" }
    ],
    garments: [
      "Blazer estructurado azul marino + camisa blanca de popelina + pantalón sastre camel.",
      "Suéter tejido marino + jeans crudos o beige + mocasines de cuero marrón.",
      "Abrigo largo marino como capa principal sobre un conjunto monocromático gris claro."
    ],
    avoid: "Evita combinarlo con negro muy opaco en prendas de textura similar, ya que puede parecer un error de tonalidad.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
        caption: "Sastrería azul marino combinada con tonos neutros cálidos."
      },
      {
        url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
        caption: "Contraste luminoso con blanco y acentos tierra."
      }
    ]
  },
  "beige": {
    name: "Beige & Arena",
    hex: "#D6C7B2",
    harmonyType: "Armonía Monocromática & Tierra",
    description:
      "Los tonos arena, crema y camel aportan luminosidad inmediata y una estética de lujo silencioso. Permiten jugar con texturas como lino, lana y algodón.",
    bestWith: [
      { name: "Blanco Puro", hex: "#FFFFFF" },
      { name: "Verde Oliva", hex: "#4D5D3B" },
      { name: "Negro Carbón", hex: "#18181B" },
      { name: "Azul Denim", hex: "#3B6998" },
      { name: "Chocolate", hex: "#4A2C2A" }
    ],
    garments: [
      "Gabardina (trench) beige + camiseta blanca básica + pantalón recto negro.",
      "Pantalón chino arena + camisa verde oliva + tenis minimalistas blancos.",
      "Look total beige mezclando distintas intensidades (crema, avena y camel)."
    ],
    avoid: "Evita tonos neón o pasteles excesivamente fríos que resten calidez natural a la paleta.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80",
        caption: "Capas en tonos arena y camel para un estilo minimalista."
      },
      {
        url: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=600&q=80",
        caption: "Equilibrio entre prendas crema y neutros oscuros."
      }
    ]
  },
  "verde-oliva": {
    name: "Verde Oliva",
    hex: "#4D5D3B",
    harmonyType: "Armonía Análoga & Orgánica",
    description:
      "Un tono versátil con subtono cálido que actúa casi como un neutro moderno. Aporta carácter utilitario y sofisticación relajada.",
    bestWith: [
      { name: "Crema / Crudo", hex: "#F5F5DC" },
      { name: "Terracota", hex: "#9A3412" },
      { name: "Negro", hex: "#18181B" },
      { name: "Camel", hex: "#C19A6B" },
      { name: "Mostaza Suave", hex: "#CA8A04" }
    ],
    garments: [
      "Sobrecamisa o chaqueta utility verde oliva + camiseta cruda + jeans oscuros.",
      "Pantalón cargo o sastre oliva + suéter cuello alto negro + botines.",
      "Vestido o falda midi oliva + accesorios en cuero coñac o terracota."
    ],
    avoid: "Ten precaución con rojos muy brillantes para no generar un contraste festivo demasiado literal.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=600&q=80",
        caption: "Prendas exteriores en verde oliva combinadas con neutros."
      },
      {
        url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
        caption: "Paleta orgánica con acentos cálidos."
      }
    ]
  },
  "terracota": {
    name: "Terracota & Burdeos",
    hex: "#9A3412",
    harmonyType: "Armonía Cálida de Alto Impacto",
    description:
      "Colores ricos y envolventes que funcionan excelente como punto focal (el 10% o 30% de tu look) o como protagonistas en otoño e invierno.",
    bestWith: [
      { name: "Beige Arena", hex: "#E5D3B3" },
      { name: "Azul Marino", hex: "#1E293B" },
      { name: "Blanco Hueso", hex: "#FAF8F5" },
      { name: "Verde Salvia", hex: "#84967E" },
      { name: "Marrón Oscuro", hex: "#3E2723" }
    ],
    garments: [
      "Suéter tejido terracota + pantalón sastre beige claro + cinturón café.",
      "Bolso o calzado burdeos como acento sobre un look total blanco o gris.",
      "Camisa satinada burdeos + falda o pantalón azul marino profundo."
    ],
    avoid: "Evita mezclarlo con fucsia o naranja neón, ya que compiten por la atención visual.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80",
        caption: "Tonos tierra y terracota elevados con bases claras."
      },
      {
        url: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80",
        caption: "Acentos cálidos integrados con fluidez."
      }
    ]
  },
  "negro": {
    name: "Negro Carbón",
    hex: "#18181B",
    harmonyType: "Contraste Gráfico & Monocromo",
    description:
      "El pilar del minimalismo urbano. Estiliza la silueta y permite destacar cortes arquitectónicos y accesorios metálicos.",
    bestWith: [
      { name: "Blanco Óptico", hex: "#FFFFFF" },
      { name: "Gris Plata", hex: "#94A3B8" },
      { name: "Camel", hex: "#C19A6B" },
      { name: "Rojo Carmín", hex: "#B91C1C" },
      { name: "Denim Medio", hex: "#476C9B" }
    ],
    garments: [
      "Total look negro jugando con texturas (cuero, punto fino y algodón).",
      "Pantalón sastre negro + camisa blanca estructurada + blazer gris.",
      "Top negro ajustado + jeans rectos azules + chaqueta camel."
    ],
    avoid: "Evita combinar prendas negras desgastadas con otras de negro intenso nuevo en el mismo conjunto.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
        caption: "Estética monocromática con contraste limpio."
      },
      {
        url: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80",
        caption: "Base negra suavizada con tonos neutros."
      }
    ]
  },
  "azul-denim": {
    name: "Azul Denim & Celeste",
    hex: "#3B6998",
    harmonyType: "Armonía Casual & Versátil",
    description:
      "El denim azul medio y las camisas celestes aportan frescura inmediata y conectan fácilmente estilos formales con relajados.",
    bestWith: [
      { name: "Blanco", hex: "#FFFFFF" },
      { name: "Camel / Cognac", hex: "#B87333" },
      { name: "Gris Jaspeado", hex: "#9CA3AF" },
      { name: "Azul Marino", hex: "#1E293B" },
      { name: "Amarillo Mantequilla", hex: "#FDE68A" }
    ],
    garments: [
      "Camisa celeste Oxford + pantalón chino beige + mocasines marrón.",
      "Jeans rectos azul medio + blazer negro + camiseta blanca.",
      "Conjunto denim sobre denim combinando dos lavados distintos (claro arriba, oscuro abajo)."
    ],
    avoid: "Evita que el denim superior e inferior tengan exactamente el mismo lavado si buscas un look estilizado.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
        caption: "Denim estructurado combinado con básicos blancos."
      },
      {
        url: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80",
        caption: "Tonos celestes y azules para un estilo limpio."
      }
    ]
  }
};

const SEASON_DATABASE = {
  primavera: {
    name: "Primavera Cálida",
    subtitle: "Subtonos dorados, luminosos y frescos",
    harmonyType: "Estación Cálida · Contraste Medio-Alto",
    description:
      "Favorece colores vibrantes, claros y con base amarilla o dorada. Los tonos apagados o demasiado oscuros pueden endurecer las facciones.",
    bestWith: [
      { name: "Coral Suave", hex: "#FB7185" },
      { name: "Camel Dorado", hex: "#D4A373" },
      { name: "Verde Menta Cálido", hex: "#6EE7B7" },
      { name: "Marfil Crema", hex: "#FEFCE8" },
      { name: "Azul Turquesa", hex: "#38BDF8" }
    ],
    garments: [
      "Blusa marfil o crema cerca del rostro en lugar de blanco óptico frío.",
      "Chaqueta ligera camel o beige dorado + denim claro.",
      "Acentos en coral, durazno o verde manzana en pañuelos y tops."
    ],
    avoid: "El negro puro cerca del rostro y los grises acero muy fríos.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=600&q=80",
        caption: "Luminosidad cálida ideal para paleta Primavera."
      },
      {
        url: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=600&q=80",
        caption: "Combinación fresca con marfil y tonos dorados."
      }
    ]
  },
  verano: {
    name: "Verano Suave",
    subtitle: "Subtonos fríos, empolvados y etéreos",
    harmonyType: "Estación Fría · Bajo Contraste",
    description:
      "Brilla con paletas pastel, tonos ahumados y armonías monocromáticas suaves sin saltos bruscos entre luz y sombra.",
    bestWith: [
      { name: "Azul Polvo", hex: "#93C5FD" },
      { name: "Lavanda Grisáceo", hex: "#C4B5FD" },
      { name: "Rosa Empolvado", hex: "#F9A8D4" },
      { name: "Gris Perla", hex: "#CBD5E1" },
      { name: "Blanco Suave", hex: "#F8FAFC" }
    ],
    garments: [
      "Camisa azul celeste suave + pantalón gris perla.",
      "Prendas de punto en malva, rosa viejo o verde salvia frío.",
      "Joyería en plata, oro blanco o perlas."
    ],
    avoid: "Naranjas intensos, amarillos neón y negros muy pesados.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
        caption: "Tonos pastel y suaves de bajo contraste."
      },
      {
        url: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80",
        caption: "Armonía fría y equilibrada."
      }
    ]
  },
  otono: {
    name: "Otoño Profundo",
    subtitle: "Subtonos tierra, especiados y envolventes",
    harmonyType: "Estación Cálida · Riqueza Cromática",
    description:
      "La paleta inspirada en la naturaleza otoñal: terracota, verde bosque, mostaza, chocolate y dorado envejecido.",
    bestWith: [
      { name: "Terracota", hex: "#9A3412" },
      { name: "Verde Oliva", hex: "#4D5D3B" },
      { name: "Mostaza", hex: "#CA8A04" },
      { name: "Chocolate", hex: "#4A2C2A" },
      { name: "Beige Arena", hex: "#D6C7B2" }
    ],
    garments: [
      "Abrigo camel o marrón chocolate + suéter terracota.",
      "Pantalones verde oliva + camisa cruda de lino o algodón grueso.",
      "Accesorios en cuero coñac, gamuza y metales dorados."
    ],
    avoid: "Fucsia eléctrico, azul hielo y gris metálico.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80",
        caption: "Capas cálidas en tonos tierra y camel."
      },
      {
        url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80",
        caption: "Texturas ricas propias de la paleta Otoño."
      }
    ]
  },
  invierno: {
    name: "Invierno Brillante",
    subtitle: "Subtonos fríos, nítidos y de alto contraste",
    harmonyType: "Estación Fría · Alto Contraste",
    description:
      "Soporta a la perfección el binomio blanco y negro, los colores joya profundos (esmeralda, rubí, zafiro) y acabados pulidos.",
    bestWith: [
      { name: "Negro Puro", hex: "#09090B" },
      { name: "Blanco Óptico", hex: "#FFFFFF" },
      { name: "Azul Zafiro", hex: "#1D4ED8" },
      { name: "Rojo Rubí", hex: "#BE123C" },
      { name: "Gris Antracita", hex: "#334155" }
    ],
    garments: [
      "Traje negro + camisa blanco óptico para máximo impacto.",
      "Suéter o vestido en azul cobalto o rojo cereza.",
      "Abrigos estructurados en gris carbón o negro."
    ],
    avoid: "Tonos beige apagados, naranja óxido y marrones amarillentos.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
        caption: "Alto contraste gráfico característico de Invierno."
      },
      {
        url: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
        caption: "Cortes limpios en tonos fríos y profundos."
      }
    ]
  }
};

/* ==========================================================================
   COMPATIBILIDAD DE COLORES PARA EL GENERADOR DE OUTFITS
   ========================================================================== */
const COLOR_META = {
  "blanco": { label: "Blanco / Marfil", hex: "#FAF8F5", matches: ["negro", "azul-marino", "beige", "azul-denim", "verde-oliva", "terracota", "gris"] },
  "negro": { label: "Negro", hex: "#18181B", matches: ["blanco", "beige", "gris", "azul-denim", "verde-oliva", "terracota", "negro"] },
  "beige": { label: "Beige / Arena", hex: "#D6C7B2", matches: ["blanco", "negro", "azul-marino", "verde-oliva", "terracota", "azul-denim", "beige"] },
  "azul-marino": { label: "Azul Marino", hex: "#1E293B", matches: ["blanco", "beige", "gris", "terracota", "azul-denim"] },
  "azul-denim": { label: "Azul Denim", hex: "#3B6998", matches: ["blanco", "negro", "beige", "azul-marino", "gris", "terracota"] },
  "verde-oliva": { label: "Verde Oliva", hex: "#4D5D3B", matches: ["blanco", "beige", "negro", "terracota", "azul-denim"] },
  "terracota": { label: "Terracota / Burdeos", hex: "#9A3412", matches: ["beige", "blanco", "azul-marino", "verde-oliva", "negro"] },
  "gris": { label: "Gris Carbón", hex: "#64748B", matches: ["blanco", "negro", "azul-marino", "azul-denim", "terracota"] }
};

const DEFAULT_CATEGORY_IMAGES = {
  superior: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80",
  inferior: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
  calzado: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80",
  accesorio: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
};

/* ==========================================================================
   PRENDAS INICIALES DEL ARMARIO VIRTUAL
   ========================================================================== */
const INITIAL_WARDROBE = [
  {
    id: "g1",
    name: "Camisa Popelina Blanca",
    category: "superior",
    color: "blanco",
    occasion: "oficina",
    img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g2",
    name: "Blazer Estructurado Azul Marino",
    category: "superior",
    color: "azul-marino",
    occasion: "oficina",
    img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g3",
    name: "Camiseta Algodón Orgánico Negra",
    category: "superior",
    color: "negro",
    occasion: "casual",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g4",
    name: "Suéter Tejido Terracota",
    category: "superior",
    color: "terracota",
    occasion: "casual",
    img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g5",
    name: "Sobrecamisa Verde Oliva",
    category: "superior",
    color: "verde-oliva",
    occasion: "casual",
    img: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g6",
    name: "Pantalón Sastre Beige Arena",
    category: "inferior",
    color: "beige",
    occasion: "oficina",
    img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g7",
    name: "Jeans Rectos Azul Denim",
    category: "inferior",
    color: "azul-denim",
    occasion: "casual",
    img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g8",
    name: "Pantalón Pinzas Negro",
    category: "inferior",
    color: "negro",
    occasion: "elegante",
    img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g9",
    name: "Pantalón Chino Gris Carbón",
    category: "inferior",
    color: "gris",
    occasion: "oficina",
    img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g10",
    name: "Tenis Minimalistas Blancos",
    category: "calzado",
    color: "blanco",
    occasion: "casual",
    img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g11",
    name: "Mocasines Clásicos Negros",
    category: "calzado",
    color: "negro",
    occasion: "oficina",
    img: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g12",
    name: "Bolso Estructurado Camel",
    category: "accesorio",
    color: "beige",
    occasion: "oficina",
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g13",
    name: "Gafas & Reloj Minimalista Negro",
    category: "accesorio",
    color: "negro",
    occasion: "elegante",
    img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
  }
];

/* ==========================================================================
   ESTADO DE LA APLICACIÓN
   ========================================================================== */
let state = {
  activeTab: "tendencias",
  colorMode: "base",
  selectedBaseColor: "azul-marino",
  selectedSeason: "primavera",
  wardrobe: [],
  wardrobeFilter: "todos",
  currentOutfit: null,
  savedOutfits: []
};

/* ==========================================================================
   RESPALDO AUTOMÁTICO DE IMÁGENES
   ========================================================================== */
window.handleImgError = function (imgElement, label = "Prenda") {
  imgElement.onerror = null;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="#EAE4DC"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
            font-family="Georgia, serif" font-size="28" fill="#52525B">
        ${label}
      </text>
    </svg>
  `;
  imgElement.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
};

/* ==========================================================================
   INICIALIZACIÓN
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  loadStorage();
  setupNavigation();
  renderFeaturedCapsules();
  setupColorimetryLab();
  setupWardrobe();
  generateSmartOutfit();
});

function loadStorage() {
  const savedWardrobe = localStorage.getItem("atelier_vogue_wardrobe");
  const savedLooks = localStorage.getItem("atelier_vogue_outfits");

  state.wardrobe = savedWardrobe ? JSON.parse(savedWardrobe) : [...INITIAL_WARDROBE];
  state.savedOutfits = savedLooks ? JSON.parse(savedLooks) : [];
  updateWardrobeBadge();
}

function saveWardrobeStorage() {
  localStorage.setItem("atelier_vogue_wardrobe", JSON.stringify(state.wardrobe));
  updateWardrobeBadge();
}

function saveOutfitsStorage() {
  localStorage.setItem("atelier_vogue_outfits", JSON.stringify(state.savedOutfits));
}

function updateWardrobeBadge() {
  const badge = document.getElementById("wardrobe-count-badge");
  if (badge) {
    badge.textContent = `${state.wardrobe.length} prendas`;
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ==========================================================================
   NAVEGACIÓN ENTRE PESTAÑAS
   ========================================================================== */
function setupNavigation() {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const goTabBtns = document.querySelectorAll("[data-go-tab]");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  goTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.goTab));
  });

  document.querySelector(".brand").addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("tendencias");
  });
}

function switchTab(tabId) {
  state.activeTab = tabId;

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabId}`);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==========================================================================
   PESTAÑA 1: CÁPSULAS DESTACADAS
   ========================================================================== */
function renderFeaturedCapsules() {
  const container = document.getElementById("featured-capsules");
  const capsules = [
    {
      key: "azul-marino",
      title: "Sastrería Costera",
      desc: "Azul marino, blanco marfil y acentos camel para un look pulido.",
      img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
      colors: ["#1E293B", "#FAF8F5", "#C19A6B"]
    },
    {
      key: "beige",
      title: "Lujo Silencioso Arena",
      desc: "Capas monocromáticas en tonos crema, avena y negro carbón.",
      img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80",
      colors: ["#D6C7B2", "#FFFFFF", "#18181B"]
    },
    {
      key: "verde-oliva",
      title: "Esencia Botánica Urbana",
      desc: "Verde oliva combinado con crudo y cuero cálido.",
      img: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=600&q=80",
      colors: ["#4D5D3B", "#F5F5DC", "#9A3412"]
    }
  ];

  container.innerHTML = capsules
    .map(
      (cap) => `
      <article class="capsule-card" data-capsule-color="${cap.key}">
        <img src="${cap.img}" alt="${cap.title}" onerror="handleImgError(this, '${cap.title}')" />
        <div class="capsule-body">
          <div class="capsule-swatches">
            ${cap.colors.map((hex) => `<span class="mini-dot" style="background:${hex}"></span>`).join("")}
          </div>
          <h3>${cap.title}</h3>
          <p>${cap.desc}</p>
        </div>
      </article>
    `
    )
    .join("");

  container.querySelectorAll(".capsule-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.colorMode = "base";
      state.selectedBaseColor = card.dataset.capsuleColor;
      updateColorModeUI();
      renderColorimetryWorkspace();
      switchTab("colorimetria");
    });
  });
}

/* ==========================================================================
   PESTAÑA 2: LABORATORIO DE COLORIMETRÍA
   ========================================================================== */
function setupColorimetryLab() {
  const modeBtns = document.querySelectorAll(".mode-btn");
  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.colorMode = btn.dataset.colorMode;
      updateColorModeUI();
      renderColorimetryWorkspace();
    });
  });

  renderBaseColorChips();
  renderSeasonButtons();
  renderColorimetryWorkspace();
}

function updateColorModeUI() {
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.colorMode === state.colorMode);
  });

  document
    .getElementById("base-color-selector")
    .classList.toggle("hidden", state.colorMode !== "base");
  document
    .getElementById("season-selector")
    .classList.toggle("hidden", state.colorMode !== "season");

  renderBaseColorChips();
  renderSeasonButtons();
}

function renderBaseColorChips() {
  const container = document.getElementById("base-color-selector");
  container.innerHTML = Object.entries(COLOR_DATABASE)
    .map(
      ([key, item]) => `
      <button class="color-chip ${state.selectedBaseColor === key ? "active" : ""}" data-color-key="${key}">
        <span class="chip-circle" style="background:${item.hex}"></span>
        <span>${item.name}</span>
      </button>
    `
    )
    .join("");

  container.querySelectorAll(".color-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.selectedBaseColor = chip.dataset.colorKey;
      renderBaseColorChips();
      renderColorimetryWorkspace();
    });
  });
}

function renderSeasonButtons() {
  const container = document.getElementById("season-selector");
  container.innerHTML = Object.entries(SEASON_DATABASE)
    .map(
      ([key, season]) => `
      <button class="season-card-btn ${state.selectedSeason === key ? "active" : ""}" data-season-key="${key}">
        <strong>${season.name}</strong>
        <span>${season.subtitle}</span>
      </button>
    `
    )
    .join("");

  container.querySelectorAll(".season-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedSeason = btn.dataset.seasonKey;
      renderSeasonButtons();
      renderColorimetryWorkspace();
    });
  });
}

function renderColorimetryWorkspace() {
  const workspace = document.getElementById("colorimetry-result");
  const data =
    state.colorMode === "base"
      ? COLOR_DATABASE[state.selectedBaseColor]
      : SEASON_DATABASE[state.selectedSeason];

  workspace.innerHTML = `
    <div class="color-analysis-card">
      <span class="harmony-badge">${data.harmonyType}</span>
      <h2>${data.name}</h2>
      <p style="color: var(--text-muted); margin-top: 0.5rem;">${data.description}</p>

      <h3 style="margin-top: 1.5rem; font-size: 1.25rem;">Paleta Recomendada (Clic para copiar HEX)</h3>
      <div class="palette-strip">
        ${data.bestWith
          .map(
            (swatch) => `
          <div class="palette-swatch-box" data-copy-hex="${swatch.hex}" title="Copiar ${swatch.hex}">
            <div class="swatch-fill" style="background:${swatch.hex}"></div>
            <div class="swatch-meta">
              <strong>${swatch.name}</strong>
              <code>${swatch.hex}</code>
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <h3 style="margin-top: 1.5rem; font-size: 1.25rem;">Prendas & Combinaciones Ideales</h3>
      <ul class="garment-advice-list">
        ${data.garments.map((tip) => `<li>${tip}</li>`).join("")}
      </ul>

      <div class="avoid-box">
        <strong>Qué evitar:</strong> ${data.avoid}
      </div>
    </div>

    <div class="color-visual-card">
      <h3 style="font-size: 1.35rem;">Ejemplos Visuales de Aplicación</h3>
      <p style="font-size: 0.88rem; color: var(--text-muted); margin-top: 0.25rem;">
        Referencias reales de cómo equilibrar proporciones y texturas con esta paleta.
      </p>
      <div class="lookbook-grid">
        ${data.images
          .map(
            (img) => `
          <figure class="lookbook-item">
            <img src="${img.url}" alt="${img.caption}" onerror="handleImgError(this, '${data.name}')" />
            <figcaption><p>${img.caption}</p></figcaption>
          </figure>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  workspace.querySelectorAll("[data-copy-hex]").forEach((el) => {
    el.addEventListener("click", () => {
      const hex = el.dataset.copyHex;
      navigator.clipboard?.writeText(hex);
      showToast(`Código ${hex} copiado al portapapeles`);
    });
  });
}

/* ==========================================================================
   PESTAÑA 3: ARMARIO VIRTUAL & GENERADOR DE OUTFITS
   ========================================================================== */
function setupWardrobe() {
  const toggleBtn = document.getElementById("toggle-add-form-btn");
  const closeBtn = document.getElementById("close-add-form-btn");
  const form = document.getElementById("add-garment-form");

  toggleBtn.addEventListener("click", () => form.classList.toggle("hidden"));
  closeBtn.addEventListener("click", () => form.classList.add("hidden"));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("garment-name").value.trim();
    const category = document.getElementById("garment-category").value;
    const color = document.getElementById("garment-color").value;
    const occasion = document.getElementById("garment-occasion").value;
    const customImg = document.getElementById("garment-img").value.trim();

    if (!name) return;

    const newGarment = {
      id: "g_" + Date.now(),
      name,
      category,
      color,
      occasion,
      img: customImg || DEFAULT_CATEGORY_IMAGES[category]
    };

    state.wardrobe.unshift(newGarment);
    saveWardrobeStorage();
    renderWardrobeGrid();
    form.reset();
    form.classList.add("hidden");
    showToast(`"${name}" añadida a tu armario`);
  });

  // Filtros de inventario
  document.querySelectorAll("#wardrobe-category-filters .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.wardrobeFilter = pill.dataset.cat;
      document
        .querySelectorAll("#wardrobe-category-filters .filter-pill")
        .forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderWardrobeGrid();
    });
  });

  // Botón generar outfit
  document.getElementById("generate-outfit-btn").addEventListener("click", generateSmartOutfit);

  renderWardrobeGrid();
  renderSavedOutfits();
}

function renderWardrobeGrid() {
  const grid = document.getElementById("wardrobe-grid");
  const filtered =
    state.wardrobeFilter === "todos"
      ? state.wardrobe
      : state.wardrobe.filter((item) => item.category === state.wardrobeFilter);

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color: var(--text-muted);">No hay prendas en esta categoría todavía.</p>`;
    return;
  }

  const categoryLabels = {
    superior: "Superior",
    inferior: "Inferior",
    calzado: "Calzado",
    accesorio: "Accesorio"
  };

  const occasionLabels = {
    casual: "Casual",
    oficina: "Oficina",
    elegante: "Elegante"
  };

  grid.innerHTML = filtered
    .map((item) => {
      const colorInfo = COLOR_META[item.color] || { label: item.color, hex: "#999" };
      return `
        <article class="garment-card">
          <button class="delete-garment-btn" data-delete-id="${item.id}" title="Eliminar prenda">&times;</button>
          <img src="${item.img}" alt="${item.name}" onerror="handleImgError(this, '${item.name}')" />
          <div class="garment-body">
            <div class="garment-tags">
              <span class="tag-mini">${categoryLabels[item.category] || item.category}</span>
              <span class="tag-mini">${occasionLabels[item.occasion] || item.occasion}</span>
            </div>
            <h4>${item.name}</h4>
            <span class="color-indicator">
              <span class="dot-inline" style="background:${colorInfo.hex}"></span>
              ${colorInfo.label}
            </span>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-delete-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.deleteId;
      state.wardrobe = state.wardrobe.filter((g) => g.id !== id);
      saveWardrobeStorage();
      renderWardrobeGrid();
      showToast("Prenda eliminada del armario");
    });
  });
}

function generateSmartOutfit() {
  const occasionFilter = document.getElementById("outfit-occasion-filter").value;
  const stage = document.getElementById("generated-outfit-display");

  const pool =
    occasionFilter === "todos"
      ? state.wardrobe
      : state.wardrobe.filter((g) => g.occasion === occasionFilter);

  const tops = pool.filter((g) => g.category === "superior");
  const bottoms = pool.filter((g) => g.category === "inferior");
  const shoes = pool.filter((g) => g.category === "calzado");
  const accessories = pool.filter((g) => g.category === "accesorio");

  // Fallback al armario completo si la ocasión elegida tiene muy pocas piezas
  const finalTops = tops.length ? tops : state.wardrobe.filter((g) => g.category === "superior");
  const finalBottoms = bottoms.length ? bottoms : state.wardrobe.filter((g) => g.category === "inferior");
  const finalShoes = shoes.length ? shoes : state.wardrobe.filter((g) => g.category === "calzado");
  const finalAcc = accessories.length ? accessories : state.wardrobe.filter((g) => g.category === "accesorio");

  if (!finalTops.length || !finalBottoms.length) {
    stage.innerHTML = `<p style="color: var(--text-muted);">Añade al menos una prenda superior y una inferior para generar combinaciones.</p>`;
    return;
  }

  const chosenTop = finalTops[Math.floor(Math.random() * finalTops.length)];
  const topColorRules = COLOR_META[chosenTop.color]?.matches || [];

  // Priorizar parte inferior compatible cromáticamente
  const compatibleBottoms = finalBottoms.filter((b) => topColorRules.includes(b.color));
  const bottomCandidates = compatibleBottoms.length ? compatibleBottoms : finalBottoms;
  const chosenBottom = bottomCandidates[Math.floor(Math.random() * bottomCandidates.length)];

  // Priorizar calzado compatible
  const compatibleShoes = finalShoes.filter(
    (s) => topColorRules.includes(s.color) || (COLOR_META[chosenBottom.color]?.matches || []).includes(s.color)
  );
  const shoeCandidates = compatibleShoes.length ? compatibleShoes : finalShoes;
  const chosenShoe = shoeCandidates.length
    ? shoeCandidates[Math.floor(Math.random() * shoeCandidates.length)]
    : null;

  const chosenAcc = finalAcc.length
    ? finalAcc[Math.floor(Math.random() * finalAcc.length)]
    : null;

  const pieces = [
    { role: "Prenda Superior (30%)", item: chosenTop },
    { role: "Prenda Inferior (60%)", item: chosenBottom },
    chosenShoe ? { role: "Calzado", item: chosenShoe } : null,
    chosenAcc ? { role: "Acento / Accesorio (10%)", item: chosenAcc } : null
  ].filter(Boolean);

  const isHarmonic = topColorRules.includes(chosenBottom.color);
  const topColorName = COLOR_META[chosenTop.color]?.label || chosenTop.color;
  const bottomColorName = COLOR_META[chosenBottom.color]?.label || chosenBottom.color;

  state.currentOutfit = {
    id: "out_" + Date.now(),
    title: `${chosenTop.name} + ${chosenBottom.name}`,
    pieces: pieces.map((p) => p.item)
  };

  stage.innerHTML = `
    <div class="outfit-result-header">
      <div>
        <strong style="font-size: 1.05rem;">Propuesta de Estilismo</strong>
        <p style="font-size: 0.86rem; color: var(--text-muted);">
          Base en <strong>${bottomColorName}</strong> equilibrada con <strong>${topColorName}</strong>.
        </p>
      </div>
      <span class="harmony-score-pill">
        ${isHarmonic ? "Armonía Cromática Óptima · 96%" : "Contraste Creativo · 85%"}
      </span>
    </div>

    <div class="outfit-cards-row">
      ${pieces
        .map(
          ({ role, item }) => `
        <div class="outfit-piece-card">
          <img src="${item.img}" alt="${item.name}" onerror="handleImgError(this, '${item.name}')" />
          <div class="outfit-piece-info">
            <span class="piece-role">${role}</span>
            <h4>${item.name}</h4>
            <span class="color-indicator">
              <span class="dot-inline" style="background:${COLOR_META[item.color]?.hex || "#888"}"></span>
              ${COLOR_META[item.color]?.label || item.color}
            </span>
          </div>
        </div>
      `
        )
        .join("")}
    </div>

    <div class="outfit-tip-banner">
      <span>
        <strong>Consejo de estilista:</strong> ${
          isHarmonic
            ? `La unión de ${topColorName.toLowerCase()} y ${bottomColorName.toLowerCase()} mantiene un equilibrio visual limpio. Añade textura mediante el calzado o el accesorio.`
            : "Para integrar mejor ambos tonos, repite el color del calzado en un accesorio sutil."
        }
      </span>
      <button class="btn-secondary" id="save-current-outfit-btn">Guardar Outfit</button>
    </div>
  `;

  document.getElementById("save-current-outfit-btn").addEventListener("click", () => {
    if (!state.currentOutfit) return;
    state.savedOutfits.unshift(state.currentOutfit);
    saveOutfitsStorage();
    renderSavedOutfits();
    showToast("Outfit guardado en tus favoritos");
  });
}

function renderSavedOutfits() {
  const section = document.getElementById("saved-outfits-section");
  const grid = document.getElementById("saved-outfits-grid");

  if (state.savedOutfits.length === 0) {
    section.classList.add("hidden");
    return;
  }

  section.classList.remove("hidden");
  grid.innerHTML = state.savedOutfits
    .map(
      (outfit) => `
      <div class="saved-outfit-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <strong style="font-size:0.92rem;">${outfit.title}</strong>
          <button class="close-btn" style="font-size:1.2rem;" data-remove-outfit="${outfit.id}" title="Eliminar">&times;</button>
        </div>
        <div class="saved-thumbs">
          ${outfit.pieces
            .map(
              (p) =>
                `<img src="${p.img}" alt="${p.name}" title="${p.name}" onerror="handleImgError(this, '${p.name}')" />`
            )
            .join("")}
        </div>
      </div>
    `
    )
    .join("");

  grid.querySelectorAll("[data-remove-outfit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.removeOutfit;
      state.savedOutfits = state.savedOutfits.filter((o) => o.id !== id);
      saveOutfitsStorage();
      renderSavedOutfits();
      showToast("Outfit eliminado");
    });
  });
}
