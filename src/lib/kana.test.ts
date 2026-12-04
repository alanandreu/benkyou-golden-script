import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { characterGroups, findCharacter, tableRows } from "./kana";

describe("Catálogos de kana", () => {
  test("ambos silabarios incluyen los 46 kana básicos", () => {
    for (const script of ["Hiragana", "Katakana"] as const) {
      assert.equal(characterGroups[script].find((g) => g.id === "basic")?.characters.length, 46);
    }
  });
  test("incluye wi y we obsoletos en ambos silabarios", () => {
    assert.equal(findCharacter("Hiragana", "ゐ")?.character.reading, "wi");
    assert.equal(findCharacter("Hiragana", "ゑ")?.character.reading, "we");
    assert.equal(findCharacter("Katakana", "ヰ")?.character.reading, "wi");
    assert.equal(findCharacter("Katakana", "ヱ")?.character.reading, "we");
  });
  test("incluye las 293 fichas NINJAL con identificadores únicos", () => {
    const variants = characterGroups.Hentaigana.find((g) => g.id === "hentaigana")?.characters ?? [];
    assert.equal(variants.length, 293);
    assert.equal(new Set(variants.map((c) => c.id)).size, 293);
    assert.equal(variants.filter((c) => c.unicode).length, 265);
    assert.equal(variants.filter((c) => c.image && !c.unicode && c.glyph === "").length, 28);
  });
  test("conserva el hiragana,字母 y los códigos de la ficha NINJAL", () => {
    const c = findCharacter("Hentaigana", "010010010")?.character;
    assert.equal(c?.glyph, "𛀂"); assert.equal(c?.hiragana, "あ"); assert.equal(c?.jibo, "安");
    assert.equal(c?.unicode, "U+1B002"); assert.equal(c?.mj, "MJ090001");
    assert.equal(findCharacter("Hentaigana", "040020010")?.character.reading, "e");
  });
  test("selecciona variantes sin código sin confundirlas con su hiragana", () => {
    const c = findCharacter("Hentaigana", "010010020")?.character;
    assert.equal(c?.id, "010010020"); assert.equal(c?.glyph, ""); assert.ok(c?.image);
    assert.equal(findCharacter("Hentaigana", "040010010")?.character.jibo, "得");
  });
  test("conserva las lecturas alternativas documentadas por NINJAL", () => {
    assert.equal(findCharacter("Hentaigana", "010020010")?.character.alternateKana, "を");
    assert.equal(findCharacter("Hentaigana", "060060010")?.character.alternateKana, "け");
  });
  test("man’yōgana tiene ejemplos fonéticos documentados", () => {
    assert.equal(findCharacter("Man’yōgana", "阿")?.character.reading, "a");
    assert.equal(findCharacter("Man’yōgana", "為")?.character.reading, "wi");
  });
  test("la tabla gojūon coloca や en columna a y を en columna o", () => {
    const g = characterGroups.Hiragana.find((x) => x.id === "basic");
    assert.ok(g);
    const rows = tableRows("Hiragana", g);
    assert.equal(rows.length, 11);
    assert.equal(rows[7]?.[0]?.glyph, "や"); assert.equal(rows[7]?.[1], null);
    assert.equal(rows[9]?.[4]?.glyph, "を");
    const k = characterGroups.Katakana[0]; assert.ok(k);
    assert.equal(tableRows("Katakana", k)[0]?.[0]?.glyph, "ア");
  });
  test("hentaigana ya no está dentro de hiragana", () => {
    assert.equal(characterGroups.Hiragana.some((g) => g.id === "hentaigana"), false);
  });
});
