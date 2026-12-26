const CONFIG = {
  EMISSION_FACTORS: {
    bicycle: 0,
    car: 0.12,
    bus: 0.089,
    truck: 0.96
  },

  TRANSPORT_MODES: {
    bicycle: { label: "Bicicleta", icon: "🚲" },
    car: { label: "Carro", icon: "🚗" },
    bus: { label: "Ônibus", icon: "🚌" },
    truck: { label: "Caminhão", icon: "🚚" }
  },

  CARBON_CREDIT: {
    KG_PER_CREDIT: 1000,
    PRICE_MIN_BRL: 50,
    PRICE_MAX_BRL: 150
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = CONFIG;
}
