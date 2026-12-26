const Calculator = {
  calculateEmission(distanceKm, transportMode, factors) {
    if (typeof distanceKm !== "number" || Number.isNaN(distanceKm) || distanceKm < 0) {
      throw new Error("A distância deve ser um número maior ou igual a zero.");
    }
    if (!(transportMode in factors)) {
      throw new Error(`Meio de transporte desconhecido: ${transportMode}`);
    }
    return Number((distanceKm * factors[transportMode]).toFixed(2));
  },

  calculateAllModes(distanceKm, factors) {
    const carEmission = this.calculateEmission(distanceKm, "car", factors);
    const items = Object.keys(factors).map((mode) => {
      const emission = this.calculateEmission(distanceKm, mode, factors);
      const percentageVsCar =
        carEmission > 0 ? Number(((emission / carEmission) * 100).toFixed(1)) : 0;
      return { mode, emission, percentageVsCar };
    });
    return items.sort((a, b) => a.emission - b.emission);
  },

  calculateSavings(emissionKg, baselineEmissionKg) {
    const savedKg = Number((baselineEmissionKg - emissionKg).toFixed(2));
    const percentage =
      baselineEmissionKg > 0 ? Number(((savedKg / baselineEmissionKg) * 100).toFixed(1)) : 0;
    return { savedKg, percentage };
  },

  calculateCarbonCredits(emissionKg, creditConfig) {
    const credits = Number((emissionKg / creditConfig.KG_PER_CREDIT).toFixed(4));
    return {
      credits,
      minPrice: Number((credits * creditConfig.PRICE_MIN_BRL).toFixed(2)),
      maxPrice: Number((credits * creditConfig.PRICE_MAX_BRL).toFixed(2)),
      averagePrice: Number(
        (credits * ((creditConfig.PRICE_MIN_BRL + creditConfig.PRICE_MAX_BRL) / 2)).toFixed(2)
      )
    };
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = Calculator;
}
