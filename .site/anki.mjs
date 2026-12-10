import { unified } from "unified";
import remarkParse from "remark-parse";

const parser = unified().use(remarkParse);

// Replace actual top-level Anki fences, leaving examples in other code fences intact.
// Keep the surrounding Markdown byte-for-byte, including Obsidian links and math.
export function renderAnki(markdown, filename = "Markdown") {
  const cards = parser.parse(markdown).children.filter(node => node.type === "code" && node.lang === "anki");
  for (const card of cards.reverse()) {
    const body = card.value.replace(/\r\n?/g, "\n");
    const metadata = /\n---[ \t]*\n/.exec(body);
    const error = reason => new Error(`${filename}:${card.position.start.line}: ${reason}`);
    if (!metadata) throw error("Anki metadata separator is missing");
    const sides = body.slice(metadata.index + metadata[0].length).split(/^===[ \t]*$/m);
    if (sides.length !== 2 || sides.some(side => !side.trim())) {
      throw error("Anki card must have one question and one answer separated by ===");
    }
    const question = sides[0].trim();
    const answer = sides[1].trim().replace(/^> \[!(?:important|success)\][+-]?(?= Respuesta\b)/m, "> [!success]-");
    // Both boundaries are needed: adjacent fences need not have blank lines in Obsidian.
    // Never use \s* on a separator: it can consume the newlines that delimit callouts.
    const rendered = `\n\n${question}\n\n${answer}\n\n`;
    markdown = markdown.slice(0, card.position.start.offset) + rendered + markdown.slice(card.position.end.offset);
  }
  return markdown;
}
