import { asset, dependencies, latest, neighbours, versionLabel } from "../history";
import { lineMatches } from "../search";
import { Branch, Calendar, Image, List, Package, Pin } from "./Icons";
import { Inline, Link, Marked } from "./Link";

const TYPES = {
  breaking: "Breaking",
  added: "Added",
  changed: "Changed",
  known: "Known issues",
};
const ORDER = ["breaking", "added", "changed", "known"];

// Anything that is not the latest release says so, with a way back to it.
function Banner({ entry }) {
  if (entry.latest) return null;
  const branch = entry.kind === "branch";
  return (
    <div className="banner rise" style={{ "--i": 0 }}>
      <p>
        {branch ? (
          <>
            <b>Side branch.</b> Runs alongside the day job, not merged into main.
          </>
        ) : (
          <>
            <b>Older release.</b> You are viewing {entry.version}, from {entry.years}.
          </>
        )}
      </p>
      <Link to={latest.path} className="ghost-btn">
        {branch ? "Back to main" : "View latest"} <span className="arr" aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

function Meta({ entry }) {
  if (entry.kind === "branch") {
    return (
      <ul className="meta">
        <li>
          <Branch />
          Forked from {entry.forkedFrom}
        </li>
        <li>
          <Calendar />
          {entry.status}
        </li>
      </ul>
    );
  }
  const [dates, ...rest] = entry.when.split(" · ");
  return (
    <ul className="meta">
      <li>
        <Calendar />
        {dates}
      </li>
      {rest.length > 0 && (
        <li>
          <Pin />
          {rest.join(" · ")}
        </li>
      )}
    </ul>
  );
}

// Every change in one list, each with its type in front, grouped in order.
function Changes({ notes, terms }) {
  const items = [...notes]
    .sort((a, b) => ORDER.indexOf(a.type) - ORDER.indexOf(b.type))
    .flatMap((g) => g.items.map((text) => ({ type: g.type, text })));
  return (
    <section className="card rise" style={{ "--i": 2 }} aria-labelledby="changes-h">
      <h2 className="card-h" id="changes-h">
        <span className="ic">
          <List />
        </span>
        Changes<span className="count">{items.length}</span>
      </h2>
      <ul className="entries">
        {items.map(({ type, text }) => (
          <li key={text} className={terms.length && !lineMatches(text, terms) ? "dim" : undefined}>
            <span className={`type ${type}`}>{TYPES[type]}</span>
            <span>
              <Inline text={text} terms={terms} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

// An older version lists the stack it ran on. The latest lists everything
// installed so far, grouped.
function Stack({ entry, terms }) {
  if (!entry.latest && !entry.stack) return null;
  return (
    <section className="card rise" style={{ "--i": 4 }} aria-labelledby="deps-h">
      <h2 className="card-h" id="deps-h">
        <span className="ic">
          <Package />
        </span>
        Dependencies
        <span className="count">{entry.latest ? "Everything installed so far" : "This release ran on"}</span>
      </h2>
      {entry.latest ? (
        <dl className="deps">
          {dependencies.map(({ group, items }) => (
            <div className="dep" key={group}>
              <dt>{group}</dt>
              <dd>
                <Tags items={items} terms={terms} />
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <Tags items={entry.stack} terms={terms} />
      )}
    </section>
  );
}

function Tags({ items, terms }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t} className={`tag mono${lineMatches(t, terms) ? " hit" : ""}`}>
          <Marked text={t} terms={terms} />
        </li>
      ))}
    </ul>
  );
}

function Photos({ photos }) {
  return (
    <section className="card rise" style={{ "--i": 3 }} aria-labelledby="photos-h">
      <h2 className="card-h" id="photos-h">
        <span className="ic">
          <Image />
        </span>
        Screenshots
      </h2>
      <div className="photos">
        {photos.map((p) => (
          <img
            key={p.src}
            src={asset(p.src)}
            srcSet={`${asset(p.src.replace(".webp", "-320.webp"))} 320w, ${asset(p.src)} 600w`}
            sizes="(max-width: 760px) 45vw, 200px"
            alt={p.alt}
            width="600"
            height="750"
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
    </section>
  );
}

const name = (e) => (e.kind === "branch" ? e.name : `${e.version} ${e.name}`);

function Pager({ entry }) {
  const { older, newer, forkedFrom } = neighbours(entry);
  const links = [
    older && { to: older, hint: "Previous release", side: "l" },
    forkedFrom && { to: forkedFrom, hint: "Forked from", side: "l" },
    newer && { to: newer, hint: newer.latest ? "Next release, the latest" : "Next release", side: "r" },
  ].filter(Boolean);
  if (!links.length) return null;
  return (
    <nav className="pager rise" style={{ "--i": 5 }} aria-label="Older and newer versions">
      {links.map((l) => (
        <Link key={l.hint} to={l.to.path} className={`pcard ${l.side}`}>
          <small>{l.hint}</small>
          <b>
            {l.side === "l" && (
              <span className="arr" aria-hidden="true">
                ←
              </span>
            )}
            {name(l.to)}
            {l.side === "r" && (
              <span className="arr" aria-hidden="true">
                →
              </span>
            )}
          </b>
        </Link>
      ))}
    </nav>
  );
}

function Chips({ entry, matches }) {
  return (
    <ul className="chips">
      <li className="chip mono">{versionLabel(entry)}</li>
      {entry.latest && <li className="chip green">Latest</li>}
      {entry.kind === "branch" && <li className="chip amber">Branch · {entry.status.toLowerCase()}</li>}
      {entry.kind === "main" && !entry.latest && <li className="chip">main</li>}
      {matches > 0 && (
        <li className="chip accent">
          {matches} {matches === 1 ? "match" : "matches"}
        </li>
      )}
    </ul>
  );
}

// One release, as the right side of the search box. While searching, the
// words found are highlighted and the lines without them fade back.
export default function Release({ entry, headingRef, terms = [], matches = 0, heading = "h1" }) {
  const H = heading;
  return (
    <article className="release" key={entry.slug}>
      <Banner entry={entry} />
      <header className="rel-head rise" style={{ "--i": 0 }}>
        <Chips entry={entry} matches={terms.length ? matches : 0} />
        <H className="h1" tabIndex={-1} ref={heading === "h1" ? headingRef : undefined}>
          <Marked text={entry.name} terms={terms} />
          <span className="sr-only">, {entry.kind === "branch" ? "side branch" : `version ${entry.version}`}</span>
        </H>
        <Meta entry={entry} />
      </header>
      <p className="summary rise" style={{ "--i": 1 }}>
        <Inline text={entry.summary} terms={terms} />
      </p>
      <Changes notes={entry.notes} terms={terms} />
      {entry.photos && <Photos photos={entry.photos} />}
      <Stack entry={entry} terms={terms} />
      <Pager entry={entry} />
    </article>
  );
}

export function NotFound({ headingRef }) {
  return (
    <article className="release">
      <header className="rel-head">
        <ul className="chips">
          <li className="chip mono">404</li>
        </ul>
        <h1 className="h1" tabIndex={-1} ref={headingRef}>
          Version not found
        </h1>
      </header>
      <p className="summary">This version of Ricardo was never released.</p>
      <nav className="pager" aria-label="Latest release">
        <Link to={latest.path} className="pcard l">
          <small>Latest release</small>
          <b>
            {name(latest)} <span className="arr" aria-hidden="true">→</span>
          </b>
        </Link>
      </nav>
    </article>
  );
}
