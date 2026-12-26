const RoutesDB = {
  routes: [
    { origin: "São Paulo, SP", destination: "Rio de Janeiro, RJ", distanceKm: 430 },
    { origin: "São Paulo, SP", destination: "Belo Horizonte, MG", distanceKm: 586 },
    { origin: "São Paulo, SP", destination: "Curitiba, PR", distanceKm: 408 },
    { origin: "São Paulo, SP", destination: "Campinas, SP", distanceKm: 96 },
    { origin: "São Paulo, SP", destination: "Brasília, DF", distanceKm: 1015 },
    { origin: "São Paulo, SP", destination: "Salvador, BA", distanceKm: 1962 },
    { origin: "São Paulo, SP", destination: "Porto Alegre, RS", distanceKm: 1120 },
    { origin: "Rio de Janeiro, RJ", destination: "Belo Horizonte, MG", distanceKm: 434 },
    { origin: "Rio de Janeiro, RJ", destination: "Vitória, ES", distanceKm: 521 },
    { origin: "Rio de Janeiro, RJ", destination: "Brasília, DF", distanceKm: 1148 },
    { origin: "Belo Horizonte, MG", destination: "Brasília, DF", distanceKm: 716 },
    { origin: "Belo Horizonte, MG", destination: "Salvador, BA", distanceKm: 1372 },
    { origin: "Curitiba, PR", destination: "Florianópolis, SC", distanceKm: 300 },
    { origin: "Curitiba, PR", destination: "Porto Alegre, RS", distanceKm: 711 },
    { origin: "Florianópolis, SC", destination: "Porto Alegre, RS", distanceKm: 460 },
    { origin: "Recife, PE", destination: "Fortaleza, CE", distanceKm: 800 },
    { origin: "Recife, PE", destination: "Salvador, BA", distanceKm: 839 },
    { origin: "Recife, PE", destination: "Natal, RN", distanceKm: 297 },
    { origin: "Fortaleza, CE", destination: "Natal, RN", distanceKm: 537 },
    { origin: "Goiânia, GO", destination: "Brasília, DF", distanceKm: 209 }
  ],

  getAllCities() {
    const cities = new Set();
    for (const route of this.routes) {
      cities.add(route.origin);
      cities.add(route.destination);
    }
    return Array.from(cities).sort((a, b) => a.localeCompare(b, "pt-BR"));
  },

  findDistance(origin, destination) {
    const norm = (value) => value.trim().toLowerCase();
    const o = norm(origin);
    const d = norm(destination);
    if (!o || !d) return null;

    const match = this.routes.find(
      (route) =>
        (norm(route.origin) === o && norm(route.destination) === d) ||
        (norm(route.origin) === d && norm(route.destination) === o)
    );
    return match ? match.distanceKm : null;
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = RoutesDB;
}
