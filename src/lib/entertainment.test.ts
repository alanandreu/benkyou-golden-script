import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { entertainmentCategories } from "./entertainment";

describe("Selección de entretenimiento", () => {
  test("música contiene cuatro artistas", () => {
    assert.equal(entertainmentCategories.find((category) => category.id === "musica")?.items.length, 4);
  });
  test("animación contiene cuatro animes", () => {
    assert.equal(entertainmentCategories.find((category) => category.id === "pantalla")?.items.length, 4);
  });
  test("videojuegos contiene cuatro juegos", () => {
    assert.equal(entertainmentCategories.find((category) => category.id === "videojuegos")?.items.length, 4);
  });
  test("literatura contiene cuatro tipos de libros", () => {
    assert.equal(entertainmentCategories.find((category) => category.id === "libros")?.items.length, 4);
  });
});