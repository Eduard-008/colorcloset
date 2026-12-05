// Imagen de respaldo local (nunca falla por red ni bloqueos)
const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">
      <rect width="400" height="260" fill="#1e293b"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
            fill="#cbd5e1" font-family="sans-serif" font-size="18" font-weight="600">
        AuraStyle • Moda
      </text>
    </svg>
  `);

// --- DATOS INICIALES DE COLORIMETRÍA ---
const colorPalettes = {
  invierno: {
    nombre: "Invierno",
    descripcion: "Tonos fríos, limpios y con alto contraste. Favorecen los tonos puros e intensos.",
    colores: [
      { nombre: "Negro", hex: "#000000" },
      { nombre: "Blanco Puro", hex: "#FFFFFF" },
      { nombre: "Azul Real", hex: "#1D4ED8" },
      { nombre: "Rojo Rubí", hex: "#BE123C" },
      { nombre: "Esmeralda", hex: "#047857" }
    ],
    looks: [
      {
        titulo: "Look Contraste Alto",
        desc: "Conjunto estructurado con contraste marcado y presencia limpia.",
        img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80"
      },
      {
        titulo: "Monocromático Intenso",
        desc: "Sastrería en tonos profundos con cortes definidos y elegantes.",
        img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  verano: {
    nombre: "Verano",
    descripcion: "Tonos fríos, suaves y empolvados. Los pasteles y grises perla son tus mejores aliados.",
    colores: [
      { nombre: "Gris Perla", hex: "#9CA3AF" },
      { nombre: "Rosa Palo", hex: "#F472B6" },
      { nombre: "Lavanda", hex: "#C084FC" },
      { nombre: "Azul Cielo", hex: "#7DD3FC" },
      { nombre: "Verde Salvia", hex: "#86EFAC" }
    ],
    looks: [
      {
        titulo: "Casual Suave",
        desc: "Prendas ligeras y tonos relajados ideales para el día a día.",
        img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  otono: {
    nombre: "Otoño",
    descripcion: "Tonos cálidos, terrosos y dorados. Transmiten calidez, profundidad y elegancia rústica.",
    colores: [
      { nombre: "Terracota", hex: "#C2410C" },
      { nombre: "Mostaza", hex: "#D97706" },
      { nombre: "Verde Oliva", hex: "#4D7C0F" },
      { nombre: "Marrón Chocolate", hex: "#451A03" },
      { nombre: "Beige Cálido", hex: "#D7C4B7" }
    ],
    looks: [
      {
        titulo: "Estilo Tierra Cálido",
        desc: "Capas en tonos tierra y texturas naturales con carácter.",
        img: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  primavera: {
    nombre: "Primavera",
    descripcion: "Colores cálidos, luminosos y alegres. Amarillos dorados, corales y turquesas.",
    colores: [
      { nombre: "Coral", hex: "#FB7185" },
      { nombre: "Turquesa", hex: "#2DD4BF" },
      { nombre: "Amarillo Melocotón", hex: "#FCD34D" },
      { nombre: "Verde Manzana", hex: "#4ADE80" },
      { nombre: "Marfil", hex: "#FEF3C7" }
    ],
    looks: [
      {
        titulo: "Vibrante de Día",
        desc: "Conjunto luminoso y fresco con líneas limpias para exteriores.",
        img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"
      }
    ]
  }
};

// --- PRENDAS POR DEFECTO PARA EL ARMARIO ---
const defaultCloset = [
  {
    id: 1,
    name: "Camisa Lino Arena",
    category: "superior",
    color: "#e2d5c1",
    img: "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    name: "Pantalón Estilo Urbano",
    category: "inferior",
    color: "#3f4e3a",
    img: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    name: "Conjunto Clásico Oscuro",
    category: "superior",
    color: "#111827",
    img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 4,
    name: "Look Casual Diario",
    category: "calzado",
    color: "#f8fafc",
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=80"
  }
];

let closet = JSON.parse(localStorage.getItem("closet_items")) || defaultCloset;

// --- GESTIÓN DE NAVEGACIÓN ENTRE PESTAÑAS ---
const navButtons = document.querySelectorAll(".nav-btn");
const tabContents = document.querySelectorAll(".tab-content");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    navButtons.forEach((b) => b.classList.remove("active"));
    tabContents.forEach((tab) => tab.classList.remove("active"));

    btn.classList.add("active");
    const target = btn.getAttribute("data-tab");
    document.getElementById(target).classList.add("active");
  });
});

// --- RENDERIZADO DE COLORIMETRÍA ---
const seasonSelect = document.getElementById("seasonSelect");
const paletteTitle = document.getElementById("paletteTitle");
const paletteDesc = document.getElementById("paletteDesc");
const swatchesContainer = document.getElementById("swatchesContainer");
const inspirationGrid = document.getElementById("inspirationGrid");

function renderColorimetry(seasonKey) {
  const data = colorPalettes[seasonKey];
  if (!data) return;

  paletteTitle.textContent = data.nombre;
  paletteDesc.textContent = data.descripcion;

  swatchesContainer.innerHTML = data.colores
    .map(
      (c) => `
      <div class="swatch-item">
        <div class="swatch" style="background-color: ${c.hex};"></div>
        <span class="swatch-label">${c.nombre}</span>
      </div>
    `
    )
    .join("");

  inspirationGrid.innerHTML = data.looks
    .map(
      (l) => `
      <div class="look-card">
        <img src="${l.img}" alt="${l.titulo}" loading="lazy" onerror="this.onerror=null; this.src='${FALLBACK_IMG}';" />
        <h4>${l.titulo}</h4>
        <p style="font-size: 0.85rem; color: #6b7280; margin-top: 0.3rem;">${l.desc}</p>
      </div>
    `
    )
    .join("");
}

seasonSelect.addEventListener("change", (e) => renderColorimetry(e.target.value));

// --- GESTIÓN DEL ARMARIO VIRTUAL ---
const clothForm = document.getElementById("clothForm");
const closetGrid = document.getElementById("closetGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function saveCloset() {
  localStorage.setItem("closet_items", JSON.stringify(closet));
}

function renderCloset(filter = "todos") {
  const filtered = filter === "todos" ? closet : closet.filter((item) => item.category === filter);

  if (filtered.length === 0) {
    closetGrid.innerHTML = <p style="grid-column: 1/-1; color:#9ca3af;">No hay prendas en esta categoría.</p>;
    return;
  }

  closetGrid.innerHTML = filtered
    .map(
      (item) => `
      <div class="cloth-card">
        <img class="cloth-img" src="${item.img || FALLBACK_IMG}" alt="${item.name}" loading="lazy" onerror="this.onerror=null; this.src='${FALLBACK_IMG}';" />
        <strong>${item.name}</strong>
        <span style="font-size:0.8rem; text-transform:capitalize; color:#6b7280;">
          <span class="cloth-color-tag" style="background-color: ${item.color};"></span> ${item.category}
        </span>
        <button class="delete-btn" onclick="deleteCloth(${item.id})">Eliminar</button>
      </div>
    `
    )
    .join("");
}

clothForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("clothName").value.trim();
  const category = document.getElementById("clothCategory").value;
  const color = document.getElementById("clothColor").value;
  const img = document.getElementById("clothImage").value.trim();

  const newCloth = {
    id: Date.now(),
    name,
    category,
    color,
    img: img || FALLBACK_IMG
  };

  closet.push(newCloth);
  saveCloset();
  renderCloset();
  clothForm.reset();
});

window.deleteCloth = function (id) {
  closet = closet.filter((c) => c.id !== id);
  saveCloset();
  renderCloset();
};

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCloset(btn.getAttribute("data-filter"));
  });
});

// --- GENERADOR DE OUTFITS ---
const generateOutfitBtn = document.getElementById("generateOutfitBtn");
const outfitDisplay = document.getElementById("outfitDisplay");

generateOutfitBtn.addEventListener("click", () => {
  const tops = closet.filter((c) => c.category === "superior");
  const bottoms = closet.filter((c) => c.category === "inferior");
  const shoes = closet.filter((c) => c.category === "calzado");

  if (tops.length === 0 || bottoms.length === 0) {
    outfitDisplay.innerHTML = `
      <div class="empty-state">
        <p>⚠️ Necesitas al menos una prenda <strong>Superior</strong> y una <strong>Inferior</strong> en tu armario para generar un outfit.</p>
      </div>`;
    return;
  }

  const randomTop = tops[Math.floor(Math.random() * tops.length)];
  const randomBottom = bottoms[Math.floor(Math.random() * bottoms.length)];
  const randomShoe = shoes.length > 0 ? shoes[Math.floor(Math.random() * shoes.length)] : null;

  outfitDisplay.innerHTML = `
    <div class="cloth-card">
      <small style="color:#d97706; font-weight:700;">PARTE SUPERIOR</small>
      <img class="cloth-img" src="${randomTop.img || FALLBACK_IMG}" alt="${randomTop.name}" onerror="this.onerror=null; this.src='${FALLBACK_IMG}';" />
      <strong>${randomTop.name}</strong>
      <span style="font-size:0.8rem;"><span class="cloth-color-tag" style="background:${randomTop.color}"></span> Color base</span>
    </div>

    <div class="cloth-card">
      <small style="color:#d97706; font-weight:700;">PARTE INFERIOR</small>
      <img class="cloth-img" src="${randomBottom.img || FALLBACK_IMG}" alt="${randomBottom.name}" onerror="this.onerror=null; this.src='${FALLBACK_IMG}';" />
      <strong>${randomBottom.name}</strong>
      <span style="font-size:0.8rem;"><span class="cloth-color-tag" style="background:${randomBottom.color}"></span> Color base</span>
    </div>

    ${
      randomShoe
        ? `
      <div class="cloth-card">
        <small style="color:#d97706; font-weight:700;">CALZADO</small>
        <img class="cloth-img" src="${randomShoe.img || FALLBACK_IMG}" alt="${randomShoe.name}" onerror="this.onerror=null; this.src='${FALLBACK_IMG}';" />
        <strong>${randomShoe.name}</strong>
        <span style="font-size:0.8rem;"><span class="cloth-color-tag" style="background:${randomShoe.color}"></span> Color base</span>
      </div>`
        : ""
    }
  `;
});

// --- INICIALIZACIÓN ---
renderColorimetry("invierno");
renderCloset();
