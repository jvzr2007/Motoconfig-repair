const motorData = {
  street: {
    name: "MC Street 125",
    description: "Configuración urbana basada en una plataforma de 125 cc.",
    base: 1850,
    parts: [
      ["juntas", "Kit de juntas", "Mantenimiento", 65],
      ["inyector", "Inyector 125 cc", "Inyección de combustible", 95],
      ["bujia", "Bujía urbana", "Encendido", 18]
    ]
  },
  trail: {
    name: "MC Trail 300",
    description: "Configuración trail basada en el motor Kawasaki EX300 de 296 cc.",
    base: 3450,
    parts: [
      ["piston", "Pistón forjado", "Mayor resistencia", 420],
      ["levas", "Árbol de levas Trail", "Respuesta media", 280],
      ["inyector", "Inyector 300 cc", "Inyección de combustible", 190],
      ["ciguenal", "Cigüeñal reforzado", "Uso intensivo", 760],
      ["juntas", "Kit de juntas", "Mantenimiento", 85]
    ]
  },
  racing: {
    name: "MC Racing 600",
    description: "Configuración de competición para máxima respuesta.",
    base: 6900,
    parts: [
      ["ciguenal", "Cigüeñal reforzado", "Uso intensivo", 760],
      ["inyector", "Inyector 600 cc", "Inyección de combustible", 310],
      ["piston", "Pistón de competición", "Preparación", 590],
      ["levas", "Árbol de levas racing", "Respuesta alta", 440],
      ["embrague", "Embrague antirrebote", "Cambio deportivo", 680],
      ["radiador", "Radiador de competición", "Refrigeración", 520],
      ["ecu", "Centralita programable", "Gestión electrónica", 890],
      ["escape", "Escape de titanio", "Flujo optimizado", 1150]
    ]
  },
  turbo: {
    name: "MC Turbo 2.0 EA888",
    description: "Configuración turbo para el motor EA888 del grupo VAG.",
    base: 8750,
    parts: [
      ["turbo", "Turbocompresor IS38", "Sobrealimentación", 1650],
      ["intercooler", "Intercooler frontal", "Refrigeración del aire de admisión", 480],
      ["inyectores", "Inyectores de alto caudal", "Combustible", 390],
      ["bomba", "Bomba de combustible reforzada", "Alimentación", 520],
      ["downpipe", "Downpipe deportivo", "Escape", 690],
      ["admision", "Kit de admisión", "Admisión de aire", 310],
      ["bobinas", "Bobinas de encendido", "Encendido", 185],
      ["ecu", "Reprogramación ECU", "Gestión electrónica", 650]
    ]
  }
};

const params = new URLSearchParams(window.location.search);
const motor = motorData[params.get("motor")] || motorData.trail;
const euro = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const form = document.querySelector("#parts-form");
const partsPrice = document.querySelector("#parts-price");
const totalPrice = document.querySelector("#total-price");
const selectedSummary = document.querySelector("#selected-summary");

document.querySelector("#config-title").textContent = `Configura ${motor.name}`;
document.querySelector("#config-description").textContent = motor.description;
document.querySelector("#base-price").textContent = euro.format(motor.base);

motor.parts.forEach(([id, name, category, price]) => {
  const label = document.createElement("label");
  label.className = "part-option";
  label.innerHTML = `<input type="checkbox" name="part" value="${id}" data-price="${price}" data-name="${name}"><span><strong>${name}</strong><small>${category}</small></span><b>${euro.format(price)}</b>`;
  form.append(label);
});

function updateTotal() {
  const selected = [...form.elements.part].filter((input) => input.checked);
  const partsTotal = selected.reduce((total, input) => total + Number(input.dataset.price), 0);
  partsPrice.textContent = euro.format(partsTotal);
  totalPrice.textContent = euro.format(motor.base + partsTotal);
  selectedSummary.textContent = selected.length
    ? `Añadidas: ${selected.map((input) => input.dataset.name).join(", ")}.`
    : "No has añadido piezas.";
}

form.addEventListener("change", updateTotal);
document.querySelector("#model-rotation").addEventListener("input", (event) => {
  const degrees = event.target.value;
  document.querySelector(".engine-model").style.transform = `rotateY(${degrees}deg) rotateX(8deg)`;
  document.querySelector("#rotation-value").textContent = `${degrees}°`;
});
updateTotal();
