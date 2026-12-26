document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("trip-form");
  const originInput = document.getElementById("origin");
  const destinationInput = document.getElementById("destination");
  const citiesList = document.getElementById("cities-list");
  const manualToggle = document.getElementById("manual-distance-toggle");
  const distanceInput = document.getElementById("distance");
  const distanceHint = document.getElementById("distance-hint");
  const errorBox = document.getElementById("form-error");

  const resultsSection = document.getElementById("results-section");
  const resultsContent = document.getElementById("results-content");
  const comparisonSection = document.getElementById("comparison-section");
  const comparisonContent = document.getElementById("comparison-content");
  const creditsSection = document.getElementById("carbon-credits-section");
  const creditsContent = document.getElementById("carbon-credits-content");

  const cities = RoutesDB.getAllCities();
  for (const city of cities) {
    const option = document.createElement("option");
    option.value = city;
    citiesList.appendChild(option);
  }

  function updateAutoDistance() {
    if (manualToggle.checked) return;

    const origin = originInput.value.trim();
    const destination = destinationInput.value.trim();
    if (!origin || !destination) {
      distanceInput.value = "";
      distanceHint.textContent = "Selecione uma rota conhecida ou marque a opção manual.";
      return;
    }

    const found = RoutesDB.findDistance(origin, destination);
    if (found !== null) {
      distanceInput.value = String(found);
      distanceHint.textContent = `Distância encontrada na base simulada: ${found} km.`;
    } else {
      distanceInput.value = "";
      distanceHint.textContent = "Rota não encontrada na base. Marque a opção manual para informar os km.";
    }
  }

  originInput.addEventListener("input", updateAutoDistance);
  destinationInput.addEventListener("input", updateAutoDistance);

  manualToggle.addEventListener("change", () => {
    const isManual = manualToggle.checked;
    distanceInput.readOnly = !isManual;
    if (isManual) {
      distanceHint.textContent = "Informe a distância da viagem em quilômetros.";
      distanceInput.focus();
    } else {
      updateAutoDistance();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    UI.hideError(errorBox);

    const origin = originInput.value.trim();
    const destination = destinationInput.value.trim();
    const distanceKm = Number(distanceInput.value);
    const selectedRadio = form.querySelector('input[name="transport"]:checked');
    const selectedMode = selectedRadio ? selectedRadio.value : "car";

    if (!manualToggle.checked && (!origin || !destination)) {
      UI.showError(errorBox, "Informe a origem e o destino ou marque a opção de distância manual.");
      return;
    }

    if (Number.isNaN(distanceKm) || distanceKm <= 0) {
      UI.showError(errorBox, "Informe uma distância válida maior que zero.");
      return;
    }

    const emissionKg = Calculator.calculateEmission(distanceKm, selectedMode, CONFIG.EMISSION_FACTORS);
    const carEmissionKg = Calculator.calculateEmission(distanceKm, "car", CONFIG.EMISSION_FACTORS);
    const savingsVsCar = Calculator.calculateSavings(emissionKg, carEmissionKg);
    const comparison = Calculator.calculateAllModes(distanceKm, CONFIG.EMISSION_FACTORS);
    const creditData = Calculator.calculateCarbonCredits(emissionKg, CONFIG.CARBON_CREDIT);

    UI.renderResults(resultsContent, {
      origin,
      destination,
      distanceKm,
      modeMeta: CONFIG.TRANSPORT_MODES[selectedMode],
      emissionKg,
      savingsVsCar
    });
    UI.renderComparison(comparisonContent, comparison, selectedMode, CONFIG.TRANSPORT_MODES);
    UI.renderCredits(creditsContent, creditData);

    resultsSection.hidden = false;
    comparisonSection.hidden = false;
    creditsSection.hidden = false;
    resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
