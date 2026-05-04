const propiedades_venta = [
  {
    nombre: "Casa Moderna en Las Condes",
    src: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80",
    descripcion:
      "Hermosa casa de dos pisos con jardín y amplio garage, ideal para familias.",
    ubicacion: "Las Condes, Santiago",
    habitaciones: 4,
    costo: 12500,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Departamento Vista al Mar",
    src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    descripcion:
      "Moderno departamento con vista panorámica al océano Pacífico.",
    ubicacion: "Viña del Mar, Valparaíso",
    habitaciones: 3,
    costo: 9800,
    smoke: false,
    pets: false,
  },
  {
    nombre: "Cabaña en la Montaña",
    src: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=600&q=80",
    descripcion:
      "Acogedora cabaña rodeada de naturaleza, perfecta para descanso y retiro.",
    ubicacion: "Cajón del Maipo, RM",
    habitaciones: 2,
    costo: 4500,
    smoke: true,
    pets: true,
  },
  {
    nombre: "Penthouse Centro Histórico",
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    descripcion:
      "Exclusivo penthouse en el corazón de la ciudad con terraza privada.",
    ubicacion: "Santiago Centro, RM",
    habitaciones: 5,
    costo: 22000,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Villa con Piscina en Colina",
    src: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80",
    descripcion:
      "Espaciosa villa con piscina temperada, quincho y amplio jardín.",
    ubicacion: "Colina, RM",
    habitaciones: 6,
    costo: 31000,
    smoke: true,
    pets: true,
  },
];

const propiedades_alquiler = [
  {
    nombre: "Estudio Amoblado Providencia",
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80",
    descripcion:
      "Estudio completamente amoblado a pasos del metro, ideal para ejecutivos.",
    ubicacion: "Providencia, Santiago",
    habitaciones: 1,
    costo: 650,
    smoke: false,
    pets: false,
  },
  {
    nombre: "Casa Familiar en Ñuñoa",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    descripcion:
      "Casa acogedora con jardín trasero y estacionamiento para dos vehículos.",
    ubicacion: "Ñuñoa, Santiago",
    habitaciones: 3,
    costo: 980,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Loft Industrial Barrio Italia",
    src: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80",
    descripcion:
      "Loft de diseño con techos altos y detalles industriales en zona bohemia.",
    ubicacion: "Barrio Italia, Santiago",
    habitaciones: 1,
    costo: 750,
    smoke: true,
    pets: false,
  },
  {
    nombre: "Departamento Frente al Parque",
    src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80",
    descripcion: "Luminoso departamento con vista al parque y balcón privado.",
    ubicacion: "La Reina, Santiago",
    habitaciones: 2,
    costo: 820,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Casa Playa Algarrobo",
    src: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600&q=80",
    descripcion:
      "Casa a media cuadra de la playa, perfecta para temporada de verano.",
    ubicacion: "Algarrobo, Valparaíso",
    habitaciones: 4,
    costo: 1200,
    smoke: true,
    pets: true,
  },
];

function generarTemplatePropiedad(propiedad) {
  const smokeTexto = propiedad.smoke
    ? "✅ Permitido fumar"
    : "🚫 No se permite fumar";
  const smokeClase = propiedad.smoke ? "badge badge--ok" : "badge badge--no";
  const petsTexto = propiedad.pets
    ? "✅ Se aceptan mascotas"
    : "🚫 No se aceptan mascotas";
  const petsClase = propiedad.pets ? "badge badge--ok" : "badge badge--no";

  return `
    <div class="card">
      <img src="${propiedad.src}" alt="${propiedad.nombre}" class="card__img" />
      <div class="card__body">
        <h3 class="card__title">${propiedad.nombre}</h3>
        <p class="card__desc">${propiedad.descripcion}</p>
        <ul class="card__info">
          <li>📍 <strong>Ubicación:</strong> ${propiedad.ubicacion}</li>
          <li>🛏️ <strong>Habitaciones:</strong> ${propiedad.habitaciones}</li>
          <li>💰 <strong>Precio:</strong> $${propiedad.costo.toLocaleString("es-CL")} UF</li>
        </ul>
        <div class="card__badges">
          <span class="${smokeClase}">${smokeTexto}</span>
          <span class="${petsClase}">${petsTexto}</span>
        </div>
      </div>
    </div>
  `;
}

function renderizarPropiedades(arreglo, idContenedor, limite) {
  const contenedor = document.getElementById(idContenedor);
  if (!contenedor) return;

  const lista = limite ? arreglo.slice(0, limite) : arreglo;
  let html = "";

  for (let i = 0; i < lista.length; i++) {
    html += generarTemplatePropiedad(lista[i]);
  }

  contenedor.innerHTML = html;
}

const pagina = window.location.pathname;

if (pagina.includes("propiedades_venta.html")) {
  // Mostrar TODAS las propiedades en venta
  renderizarPropiedades(propiedades_venta, "contenedor-venta", null);
} else if (pagina.includes("propiedades_alquiler.html")) {
  // Mostrar TODAS las propiedades en alquiler
  renderizarPropiedades(propiedades_alquiler, "contenedor-alquiler", null);
} else {
  // index.html: mostrar solo 3 de cada tipo
  renderizarPropiedades(propiedades_venta, "contenedor-venta", 3);
  renderizarPropiedades(propiedades_alquiler, "contenedor-alquiler", 3);
}
