import { useEffect, useMemo, useRef, useState } from "react";
import Hero from "./components/Hero";
import Palette from "./components/Palette";
import Readme from "./components/Readme";
import Release, { NotFound } from "./components/Release";
import { entries, entryForPath, isHome, pageTitle } from "./history";
import { lastNavigation, navigate, useUrl } from "./router";
import { search } from "./search";

function isTyping(el) {
  return el?.closest?.("input, textarea, select, [contenteditable=true]");
}

export default function App() {
  const { pathname } = useUrl();
  const home = isHome(pathname);
  const entry = entryForPath(pathname);
  const page = home ? "home" : (entry?.slug ?? "404");
  const heading = useRef(null);
  const [announce, setAnnounce] = useState("");
  const previous = useRef(page);

  // The search lives here so it survives moving between pages: search on the
  // front page, open a result, and the words stay highlighted.
  const [query, setQuery] = useState("");
  const found = useMemo(() => search(query), [query]);
  const entryHits = found.hits.filter((h) => h.entry);
  const hitFor = (e) => entryHits.find((h) => h.entry.slug === e?.slug);

  // While searching, the release on the right is the one on this page if it
  // matches, otherwise the best match. The header's grey line follows it.
  const searching = found.terms.length > 0;
  const shown = searching && !hitFor(entry) ? (entryHits[0]?.entry ?? null) : entry;
  const shownForHero = home && !searching ? null : shown;

  useEffect(() => {
    if (previous.current === page) return;
    previous.current = page;
    document.title = pageTitle(entry, home);
    if (home) setAnnounce("Home");
    else if (entry) setAnnounce(`${entry.name}, ${entry.kind === "branch" ? "side branch" : `version ${entry.version}`}`);
    else return;
    // Opening a release from the list leaves focus in the list; bring the
    // release into view if it starts above the window.
    const pane = document.getElementById("pane");
    if (pane && pane.getBoundingClientRect().top < 0) pane.scrollIntoView({ block: "start" });
    if (!lastNavigation().focus) return;
    if (home) window.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [page, entry, home]);

  // Left and right walk the history from anywhere on the page, except while
  // typing in the search.
  useEffect(() => {
    function onKey(e) {
      if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (isTyping(e.target) || !entry) return;
      const next = entries[entry.row + (e.key === "ArrowLeft" ? 1 : -1)];
      if (next) navigate(next.path, { focus: false });
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entry]);

  return (
    <div className="page">
      <a className="skip" href="#pane">
        {home ? "Skip to the overview" : "Skip to the release notes"}
      </a>
      <main id="notes" className="stage wide">
        <div className="dotgrid" aria-hidden="true" />
        <div className="glow" aria-hidden="true" />
        <div className="stage-in">
          <Hero shown={shownForHero} home={home} headingRef={heading} />
          <Palette query={query} setQuery={setQuery} found={found} current={entry} shown={shown} home={home} split>
            {home && !searching ? (
              <Readme />
            ) : shown ? (
              <Release
                entry={shown}
                headingRef={heading}
                heading={home ? "h2" : "h1"}
                terms={hitFor(shown) ? found.terms : []}
                matches={hitFor(shown)?.count ?? 0}
              />
            ) : searching ? (
              <p className="pal-empty">No release matches “{query}”.</p>
            ) : (
              <NotFound headingRef={heading} />
            )}
          </Palette>
          {home && (
            <p className="pal-keys mono rise" style={{ "--i": 4 }} id="palette-keys">
              ↑ ↓ to move · ↵ to open · esc to clear
            </p>
          )}
        </div>
      </main>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}
