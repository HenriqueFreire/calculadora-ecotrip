import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
const RoutesDB = require("../js/routes-data.js");
const CONFIG = require("../js/config.js");
const Calculator = require("../js/calculator.js");

test("RoutesDB encontra distância nos dois sentidos", () => {
  assert.equal(RoutesDB.findDistance("São Paulo, SP", "Rio de Janeiro, RJ"), 430);
  assert.equal(RoutesDB.findDistance("Rio de Janeiro, RJ", "São Paulo, SP"), 430);
  assert.equal(RoutesDB.findDistance("Cidade A", "Cidade B"), null);
});

test("RoutesDB retorna lista de cidades ordenada e sem duplicatas", () => {
  const cities = RoutesDB.getAllCities();
  assert.ok(cities.length >= 10);
  assert.equal(new Set(cities).size, cities.length);
});

test("calculateEmission calcula corretamente por transporte", () => {
  assert.equal(Calculator.calculateEmission(100, "bicycle", CONFIG.EMISSION_FACTORS), 0);
  assert.equal(Calculator.calculateEmission(100, "car", CONFIG.EMISSION_FACTORS), 12);
  assert.equal(Calculator.calculateEmission(100, "bus", CONFIG.EMISSION_FACTORS), 8.9);
  assert.equal(Calculator.calculateEmission(100, "truck", CONFIG.EMISSION_FACTORS), 96);
});

test("calculateEmission valida entradas inválidas", () => {
  assert.throws(() => Calculator.calculateEmission(-10, "car", CONFIG.EMISSION_FACTORS));
  assert.throws(() => Calculator.calculateEmission(100, "airplane", CONFIG.EMISSION_FACTORS));
});

test("calculateAllModes ordena do menor para o maior emissor", () => {
  const results = Calculator.calculateAllModes(100, CONFIG.EMISSION_FACTORS);
  assert.deepEqual(
    results.map((item) => item.mode),
    ["bicycle", "bus", "car", "truck"]
  );
  assert.equal(results[2].percentageVsCar, 100);
});

test("calculateSavings calcula economia em kg e percentual", () => {
  const savings = Calculator.calculateSavings(8.9, 12);
  assert.equal(savings.savedKg, 3.1);
  assert.equal(savings.percentage, 25.8);
});

test("calculateCarbonCredits calcula créditos e faixa de preço", () => {
  const credits = Calculator.calculateCarbonCredits(500, CONFIG.CARBON_CREDIT);
  assert.equal(credits.credits, 0.5);
  assert.equal(credits.minPrice, 25);
  assert.equal(credits.maxPrice, 75);
  assert.equal(credits.averagePrice, 50);
});
