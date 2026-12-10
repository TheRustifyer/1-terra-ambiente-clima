import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkStringify from "remark-stringify";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import remarkFrontmatter from "remark-frontmatter";
import { renderAnki } from "./anki.mjs";
import { root } from "./paths.mjs";

const parser = unified().use(remarkParse).use(remarkFrontmatter, ["yaml"]).use(remarkMath).use(remarkGfm).use(remarkStringify, {bullet: "-", fences: true});
const card = (question = "¿Pregunta?", answer = "Respuesta.", fence = "```") => `${fence}anki\ndeck: Física::Geofísica\ntags: [fisica]\n---\n> [!note] Pregunta\n> ${question}\n===\n> [!important] Respuesta\n> ${answer}\n${fence}`;
const label = node => node.children?.[0]?.children?.[0]?.value || "";
const quotes = text => parser.parse(text).children.filter(node => node.type === "blockquote");

function checkPairs(text, count) {
  const callouts = quotes(text).filter(node => /^\[!(?:note|success)\][+-]? (?:Pregunta|Respuesta)\b/.test(label(node)));
  assert.equal(callouts.length, count * 2, "Every card needs separate question and answer callouts");
  callouts.forEach((node, index) => {
    assert.match(label(node), index % 2 ? /^\[!success\]- Respuesta\b/ : /^\[!note\] Pregunta\b/);
    assert.doesNotMatch(JSON.stringify(node.children).replaceAll('\\n', '\n'), /\n\[!(?:note|important|success)\]/, "No callout header may be swallowed by a preceding callout");
  });
}

test("adjacent Airy cards remain six independent callouts, also after i18n serialization", async () => {
  const text = await fs.readFile(path.join(root, "wiki/Modelo de Airy.md"), "utf8");
  const rendered = renderAnki(text);
  checkPairs(rendered, 3);
  checkPairs(parser.stringify(parser.parse(rendered)), 3);
  for (const question of ["¿Qué variable cambia para compensar el relieve en el modelo de Airy?", "¿Cómo se calcula el espesor de una raíz montañosa en el modelo de Airy?", "¿Qué añade la antirraíz al balance de una cuenca?"]) assert.ok(rendered.includes(question));
});

test("boundaries survive missing spacing, trailing spaces, CRLF and alternative fences", () => {
  for (const fence of ["```", "````", "~~~"]) {
    const source = `> [!note] Contexto\n> Antes\n${card("Q", "A", fence)}\n${card("Q2", "A2", fence)}\n> [!tip] Después\n> Fin`;
    for (const text of [source, source.replaceAll("===", "===  "), source.replaceAll("\n", "\r\n")]) {
      const rendered = renderAnki(text);
      checkPairs(rendered, 2);
      assert.equal(quotes(rendered).length, 6);
    }
  }
});

test("preserves formulas, footnotes, wikilinks, images and all surrounding content", () => {
  const answer = String.raw`$b=\rho_c h/(\rho_m-\rho_c)$, [[Isostasia|balance]], [^mit] y ![raíz](assets/raiz.svg).`;
  const prefix = "---\ntitle: Prueba\n---\n\nTexto [fuente](https://example.org).\n";
  const suffix = "\n## Fuentes\n\n[^mit]: Referencia.\n";
  const rendered = renderAnki(prefix + card("¿Raíz?", answer) + suffix);
  assert.ok(rendered.startsWith(prefix));
  assert.ok(rendered.endsWith(suffix));
  assert.ok(rendered.includes(answer));
  assert.equal(renderAnki(rendered), rendered);
});

test("does not convert documentation examples inside a larger code fence", () => {
  const example = "````markdown\n" + card() + "\n````\n";
  assert.equal(renderAnki(example), example);
});

test("rejects malformed cards with the filename and source line instead of dropping content", () => {
  for (const source of ["```anki\ndeck: Test\nPregunta\n```", card().replace("===", ""), card().replace("===", "===\n===")]) {
    assert.throws(() => renderAnki(source, "rota.md"), /rota\.md:1: Anki/);
  }
});

const publication = JSON.parse(await fs.readFile(path.join(root, ".site/publication.json"), "utf8"));
const excluded = new Set([...publication.privateAttachments, ...publication.excludePages].map(p => p.normalize("NFC")));
async function notes(dir = root) {
  const result = [];
  for (const entry of await fs.readdir(dir, {withFileTypes: true})) {
    if (entry.name.startsWith(".") || entry.name === "node_modules" || entry.name.endsWith(".excalidraw.md")) continue;
    const file = path.join(dir, entry.name);
    if (excluded.has(path.relative(root, file).normalize("NFC")) || file === path.join(root, "README.md")) continue;
    if (entry.isDirectory()) result.push(...await notes(file));
    else if (entry.name.endsWith(".md")) result.push(file);
  }
  return result;
}

test("every published Anki card has independent callouts before and after the i18n round trip", async t => {
  let cards = 0, files = 0;
  for (const file of await notes()) {
    const text = await fs.readFile(file, "utf8");
    const count = parser.parse(text).children.filter(node => node.type === "code" && node.lang === "anki").length;
    if (!count) continue;
    const rendered = renderAnki(text, path.relative(root, file));
    checkPairs(rendered, count);
    checkPairs(parser.stringify(parser.parse(rendered)), count);
    assert.equal(parser.parse(rendered).children.filter(node => node.type === "code" && node.lang === "anki").length, 0);
    cards += count;
    files++;
  }
  assert.ok(cards > 0);
  t.diagnostic(`Validated ${cards} cards across ${files} published notes`);
});
