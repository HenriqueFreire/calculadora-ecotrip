const UI = {
  formatNumber(value, decimals = 2) {
    return value.toLocaleString("pt-BR", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  },

  formatCurrency(value) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  },

  showError(element, message) {
    element.textContent = message;
    element.hidden = false;
  },

  hideError(element) {
    element.textContent = "";
    element.hidden = true;
  },

  renderResults(container, { origin, destination, distanceKm, modeMeta, emissionKg, savingsVsCar }) {
    const routeLabel = origin && destination ? `${origin} → ${destination}` : "Distância manual";
    const savingsMarkup =
      savingsVsCar.savedKg > 0
        ? `
          <div class="metric">
            <span class="metric__label">Economia vs. carro</span>
            <span class="metric__value">${this.formatNumber(savingsVsCar.savedKg)} kg (${this.formatNumber(savingsVsCar.percentage, 1)}%)</span>
          </div>
        `
        : "";

    container.innerHTML = `
      <div class="metric">
        <span class="metric__label">Rota</span>
        <span class="metric__value" style="font-size: 1.05rem;">${routeLabel}</span>
      </div>
      <div class="metric">
        <span class="metric__label">Distância</span>
        <span class="metric__value">${this.formatNumber(distanceKm, 1)} km</span>
      </div>
      <div class="metric">
        <span class="metric__label">Transporte</span>
        <span class="metric__value" style="font-size: 1.15rem;">${modeMeta.icon} ${modeMeta.label}</span>
      </div>
      <div class="metric">
        <span class="metric__label">Emissão estimada</span>
        <span class="metric__value">${this.formatNumber(emissionKg)} kg CO₂</span>
      </div>
      ${savingsMarkup}
    `;
  },

  renderComparison(container, items, selectedMode, transportModes) {
    const maxEmission = Math.max(...items.map((item) => item.emission), 1);

    container.innerHTML = items
      .map((item) => {
        const meta = transportModes[item.mode];
        const isSelected = item.mode === selectedMode;
        const barWidth = item.emission === 0 ? 0 : Math.max((item.emission / maxEmission) * 100, 3);
        const badge = isSelected ? `<span class="comparison__badge">Selecionado</span>` : "";

        return `
          <article class="comparison__item${isSelected ? " comparison__item--selected" : ""}">
            <div class="comparison__header">
              <span class="comparison__mode">${meta.icon} ${meta.label}${badge}</span>
              <span class="comparison__stats">
                ${this.formatNumber(item.emission)} kg CO₂ (${this.formatNumber(item.percentageVsCar, 1)}% do carro)
              </span>
            </div>
            <div class="comparison__bar-track" aria-hidden="true">
              <div class="comparison__bar-fill" style="width: ${barWidth}%;"></div>
            </div>
          </article>
        `;
      })
      .join("");
  },

  renderCredits(container, creditData) {
    container.innerHTML = `
      <div class="metric">
        <span class="metric__label">Créditos necessários</span>
        <span class="metric__value">${this.formatNumber(creditData.credits, 4)}</span>
      </div>
      <div class="metric">
        <span class="metric__label">Custo médio estimado</span>
        <span class="metric__value">${this.formatCurrency(creditData.averagePrice)}</span>
      </div>
      <div class="metric">
        <span class="metric__label">Faixa de mercado</span>
        <span class="metric__value" style="font-size: 1.05rem;">
          ${this.formatCurrency(creditData.minPrice)} – ${this.formatCurrency(creditData.maxPrice)}
        </span>
      </div>
    `;
  }
};
