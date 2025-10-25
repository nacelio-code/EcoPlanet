const collectionList = document.getElementById("collection-list");
const materialSelect = document.getElementById("material-select");

// Lista de pontos de coleta simulados
const collectionPoints = [
  { name: "EcoCenter Centro", material: "plastico" },
  { name: "Recicla Fácil Bairro Norte", material: "papel" },
  { name: "Ponto Verde Sul", material: "metal" },
  { name: "EcoPonto Leste", material: "plastico" },
  { name: "Recicla Aqui Oeste", material: "papel" }
];

function displayPoints(filter = "") {
  collectionList.innerHTML = "";
  const filtered = collectionPoints.filter(p => !filter || p.material === filter);
  filtered.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.name} - ${p.material}`;
    collectionList.appendChild(li);
  });
}

// Inicializa com todos os pontos
displayPoints();

materialSelect.addEventListener("change", () => {
  displayPoints(materialSelect.value);
});
