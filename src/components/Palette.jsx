import { useEffect, useRef, useState } from "react";
import { person } from "../history";
import { navigate } from "../router";
import { Branch, Brand, File, Mail, Search } from "./Icons";
import { Link } from "./Link";

const PROMPT = "Search jobs, skills, places…";

// The prompt types itself out once, after the page has loaded. It is empty in
// the prerendered page so server and client markup match.
function useTypedPrompt() {
  const [shown, setShown] = useState("");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(PROMPT);
      return;
    }
    let i = 0;
    let id;
    const start = setTimeout(() => {
      id = setInterval(() => {
        i += 1;
        setShown(PROMPT.slice(0, i));
        if (i >= PROMPT.length) clearInterval(id);
      }, 45);
    }, 500);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, []);
  return shown;
}

function open(item) {
  if (item.entry) navigate(item.entry.path, { focus: false });
  else window.location.href = item.link?.url ?? `mailto:${person.email}`;
}

// The search box. On the front page it is a list of everything; on a release
// page it splits, with the list on the left and the release (children) on the
// right. Typing filters the list; the release on the right shows the matches.
export default function Palette({ query, setQuery, found, current, shown, split, home, children }) {
  const prompt = useTypedPrompt();
  const [inputFocused, setInputFocused] = useState(false);
  const [mod, setMod] = useState("⌘");
  const input = useRef(null);
  const list = useRef(null);
  const links = useRef(new Map());
  const { hits, terms } = found;
  const searching = terms.length > 0;

  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) setMod("Ctrl");
  }, []);

  // ⌘K, Ctrl+K or "/" jump to the search from anywhere on the page.
  useEffect(() => {
    function onKey(e) {
      const combo = e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey);
      const slash = e.key === "/" && !e.target.closest?.("input, textarea, [contenteditable=true]");
      if (!combo && !slash) return;
      e.preventDefault();
      input.current?.focus();
      input.current?.select();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // On phones the list is one sideways row; keep the open version in view.
  useEffect(() => {
    const row = list.current;
    const el = links.current.get(current ? current.slug : "overview");
    if (!row || !el || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2 });
  }, [current]);

  // Keyboard order of the list: the overview first (when not searching), then
  // every result.
  const keys = [...(searching ? [] : ["overview"]), ...hits.map((h) => h.key)];
  const focusAt = (i) => {
    if (i < 0) return input.current?.focus();
    links.current.get(keys[Math.min(i, keys.length - 1)])?.focus();
  };

  function onInputKey(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusAt(0);
    } else if (e.key === "Enter" && hits.length) {
      e.preventDefault();
      open(hits[0]);
    } else if (e.key === "Escape" && query) {
      e.preventDefault();
      setQuery("");
    }
  }

  function onItemKey(e, i) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      focusAt(i + (e.key === "ArrowDown" ? 1 : -1));
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      focusAt(e.key === "Home" ? 0 : keys.length - 1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      input.current?.focus();
    } else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey && e.key !== " ") {
      // Typing on a result goes back to the search box, character and all.
      input.current?.focus();
    }
  }

  const groups = [...new Set(hits.map((h) => h.group))];
  let index = searching ? -1 : 0;

  return (
    <section className={`palette rise${split ? " split" : ""}${searching ? " searching" : ""}`} style={{ "--i": 3 }} aria-label="Search and releases">
      <div className="pal-in" role="search">
        <Search />
        <input
          ref={input}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onInputKey}
          onFocus={() => setInputFocused(true)}
          onBlur={() => setInputFocused(false)}
          placeholder={prompt}
          aria-label="Search releases, branches and links"
          aria-controls="results"
          aria-describedby="palette-keys"
          autoComplete="off"
          spellCheck="false"
        />
        {query ? (
          <button
            type="button"
            className="clear"
            onClick={() => {
              setQuery("");
              input.current?.focus();
            }}
          >
            Clear
          </button>
        ) : (
          <span className="kbd" aria-hidden="true">
            <kbd>{mod}</kbd>
            <kbd>K</kbd>
          </span>
        )}
      </div>
      <div className="pal-body">
        <nav id="results" ref={list} className="pal-list" aria-label={searching ? "Search results" : "All releases"}>
          {searching && split && (
            <p className="pal-count">
              {hits.length} {hits.length === 1 ? "match" : "matches"}
            </p>
          )}
          {!searching && (
            <section className="pal-g pal-top" aria-label="Overview">
              <ul>
                <li>
                  <Link
                    to="/"
                    focus={false}
                    ref={(el) => (el ? links.current.set("overview", el) : links.current.delete("overview"))}
                    className={`pi${home ? " on" : ""}`}
                    aria-current={home ? "page" : undefined}
                    onKeyDown={(ev) => onItemKey(ev, 0)}
                  >
                    <span className="pi-ic accent">
                      <File />
                    </span>
                    <span className="pi-name">Overview</span>
                    <span className="pi-y mono">README</span>
                  </Link>
                </li>
              </ul>
            </section>
          )}
          {groups.map((group) => (
            <section className="pal-g" key={group} aria-labelledby={`g-${group}`}>
              <h2 className="pal-label" id={`g-${group}`}>
                {group}
              </h2>
              <ul>
                {hits
                  .filter((h) => h.group === group)
                  .map((item) => {
                    index += 1;
                    const i = index;
                    const e = item.entry;
                    const isCurrent = e && current?.slug === e.slug;
                    const isPeek = e && shown?.slug === e.slug && !isCurrent;
                    const cls = ["pi", i === 0 && inputFocused && searching && "sel", isCurrent && "on", isPeek && "peek"]
                      .filter(Boolean)
                      .join(" ");
                    const props = {
                      ref: (el) => (el ? links.current.set(item.key, el) : links.current.delete(item.key)),
                      className: cls,
                      onKeyDown: (ev) => onItemKey(ev, i),
                    };
                    return (
                      <li key={item.key}>
                        {e ? (
                          <Link to={e.path} focus={false} aria-current={isCurrent ? "page" : undefined} {...props}>
                            {e.kind === "main" ? (
                              <span className="pi-v mono">{e.version}</span>
                            ) : (
                              <span className="pi-ic amber">
                                <Branch />
                              </span>
                            )}
                            <span className="pi-name">{e.name}</span>
                            <span className="pi-hint">{e.kind === "main" ? e.line : e.pitch}</span>
                            {searching ? (
                              <span className="pi-count mono" aria-label={`${item.count} ${item.count === 1 ? "match" : "matches"}`}>
                                {item.count}
                              </span>
                            ) : (
                              <span className="pi-y mono">
                                {e.kind === "branch" ? "branch" : e.years}
                              </span>
                            )}
                            <span className="pi-ret mono" aria-hidden="true">
                              ↵
                            </span>
                          </Link>
                        ) : (
                          <a href={item.link?.url ?? `mailto:${person.email}`} {...props}>
                            <span className="pi-ic">{item.link ? <Brand icon={item.link.icon} size={12} /> : <Mail />}</span>
                            <span className="pi-name">{item.link?.label ?? "Email"}</span>
                            <span className="pi-ret mono" aria-hidden="true">
                              ↗
                            </span>
                          </a>
                        )}
                      </li>
                    );
                  })}
              </ul>
            </section>
          ))}
          {!hits.length && (
            <p className="pal-empty">
              Nothing in the release notes matches “{query}”.{" "}
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  input.current?.focus();
                }}
              >
                Show everything
              </button>
            </p>
          )}
        </nav>
        {split && (
          <div className="pane" id="pane">
            {children}
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {searching ? `${hits.length} ${hits.length === 1 ? "result" : "results"}` : ""}
      </p>
    </section>
  );
}
