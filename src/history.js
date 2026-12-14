import content from "./content.json";

// Everything the site shows is derived from content.json. Adding a version or a
// branch is a data change: rows, routes and navigation follow from it.

export const person = content.person;
export const overview = content.overview;

const images = import.meta.glob("./assets/**/*.{webp,png,jpg}", {
  eager: true,
  import: "default",
});
export const asset = (src) => images[`./assets/${src}`];

const latestVersion = content.main[0].version;

// Rows of the history, top to bottom: open branches first (their tips are
// the newest commits), then main from the current release down to 1.0.
export const entries = [
  ...content.branches.map((b) => ({
    ...b,
    kind: "branch",
    path: `/${b.slug}`,
    label: b.slug,
    badge: `/${b.slug}`,
    tab: `branch: ${b.slug}`,
  })),
  ...content.main.map((v) => ({
    ...v,
    kind: "main",
    slug: v.version,
    path: `/${v.version}`,
    label: v.version,
    badge: v.version,
    tab: "main",
    latest: v.version === latestVersion,
  })),
].map((e, row) => ({ ...e, row }));

export const latest = entries.find((e) => e.latest);
export const mainEntries = entries.filter((e) => e.kind === "main");
export const branchEntries = entries.filter((e) => e.kind === "branch");

const bySlug = new Map(entries.map((e) => [e.slug, e]));
// Every URL that serves a page: the front page, then one per version and
// branch. Every release lives at its own number, so /6.0 keeps meaning 6.0
// after 7.0 ships.
export const routes = ["/", ...entries.map((e) => e.path)];

const slugOf = (pathname) => decodeURIComponent(pathname).replace(/^\/+|\/+$/g, "");

export const isHome = (pathname) => slugOf(pathname) === "";

export function entryForPath(pathname) {
  return bySlug.get(slugOf(pathname)) ?? null;
}

// Older and newer only make sense along main. A branch points back to where it
// forked and to the latest release.
export function neighbours(entry) {
  if (entry.kind === "branch") {
    return { forkedFrom: bySlug.get(entry.forkedFrom) };
  }
  const i = mainEntries.indexOf(entry);
  return { older: mainEntries[i + 1], newer: mainEntries[i - 1] };
}

// Every skill installed so far: the groups in content.json, plus anything a
// version's stack lists that no group does, under "Other".
export const dependencies = (() => {
  const groups = Object.entries(content.stackGroups).map(([group, items]) => ({ group, items }));
  const grouped = new Set(groups.flatMap((g) => g.items));
  const other = [...new Set(entries.flatMap((e) => e.stack ?? []))].filter((n) => !grouped.has(n));
  if (other.length) groups.push({ group: "Other", items: other });
  return groups;
})();

// "v6.0" for a release, the slug for a branch.
export const versionLabel = (e) => (e.kind === "branch" ? e.slug : `v${e.version}`);

export const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export function pageTitle(entry, home = false) {
  if (home) return person.name;
  if (!entry) return `Not found · ${person.name}`;
  return `${entry.name} · ${person.name}`;
}
