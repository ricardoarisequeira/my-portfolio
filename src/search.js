import { branchEntries, mainEntries, person, plain } from "./history";

// Lower case without accents, so "tecnico" finds Técnico.
export const fold = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

export const termsOf = (query) => fold(query).split(/\s+/).filter(Boolean);

const contains = (text, terms) => {
  const f = fold(text);
  return terms.some((t) => f.includes(t));
};

// Splits text into plain and matching runs, for <mark>. Folding works one
// character at a time so positions line up with the original text.
export function markParts(text, terms) {
  if (!terms.length) return [{ t: text, hit: false }];
  const chars = Array.from(text);
  const folded = chars.map((c) => fold(c).charAt(0) || " ").join("");
  const hit = new Array(chars.length).fill(false);
  for (const t of terms) {
    for (let i = folded.indexOf(t); i >= 0; i = folded.indexOf(t, i + 1)) {
      for (let k = i; k < i + t.length; k++) hit[k] = true;
    }
  }
  const out = [];
  chars.forEach((c, i) => {
    const last = out[out.length - 1];
    if (last && last.hit === hit[i]) last.t += c;
    else out.push({ t: c, hit: hit[i] });
  });
  return out;
}

// Does this line of the notes match? Used to dim the lines that do not.
export const lineMatches = (text, terms) => terms.length > 0 && contains(plain(text), terms);

const notesOf = (e) => e.notes.flatMap((n) => n.items);

// Everything the search can open. Releases and branches are searchable by
// every word of their notes, so "kubernetes" or "iceland" find the version
// they belong to.
const ITEMS = [
  ...mainEntries.map((e) => ({
    key: e.slug,
    group: "Timeline",
    entry: e,
    words: [e.version, e.name, e.line, e.story, e.years, e.when, e.summary, ...(e.stack ?? []), ...notesOf(e)],
  })),
  ...branchEntries.map((e) => ({
    key: e.slug,
    group: "Branches",
    entry: e,
    words: [e.slug, e.name, e.pitch, e.story, e.summary, "branch side project app", ...notesOf(e)],
  })),
  ...person.links.map((l) => ({ key: l.label, group: "Elsewhere", link: l, words: [l.label, "profile social"] })),
  { key: "email", group: "Elsewhere", email: true, words: ["email mail contact write hello"] },
].map((item) => ({ ...item, text: fold(plain(item.words.join(" "))) }));

export const GROUPS = ["Timeline", "Branches", "Elsewhere"];

// How many parts of a release match: its name, its summary, each line of its
// notes and each piece of its stack count once.
function countMatches(e, terms) {
  const parts = [`${e.version ?? e.slug} ${e.name}`, e.summary, ...notesOf(e), ...(e.stack ?? [])];
  return parts.filter((p) => contains(plain(p), terms)).length;
}

// Matches in the name come first, then matches anywhere in the notes. Groups
// keep their items together, ordered by their best match.
export function search(query) {
  const terms = termsOf(query);
  if (!terms.length) return { terms, hits: ITEMS };
  const q = terms.join(" ");
  const score = (item) => {
    const bare = fold(item.entry?.name ?? item.link?.label ?? "email");
    const name = item.entry?.version ? `${item.entry.version} ${bare}` : bare;
    if (bare.startsWith(q) || name.startsWith(q)) return 3;
    if (name.includes(q)) return 2;
    return 1;
  };
  const hits = ITEMS.filter((item) => terms.every((t) => item.text.includes(t))).map((item) => ({
    ...item,
    score: score(item),
    count: item.entry ? Math.max(1, countMatches(item.entry, terms)) : 1,
  }));
  const best = (g) => Math.max(0, ...hits.filter((h) => h.group === g).map((h) => h.score));
  const order = [...GROUPS].sort((a, b) => best(b) - best(a));
  return {
    terms,
    hits: order.flatMap((g) => hits.filter((h) => h.group === g).sort((a, b) => b.score - a.score)),
  };
}
