import { asset, dependencies, latest, neighbours, plain } from "../history";
import { setTldr } from "../router";
import { Inline, Link } from "./Link";

const GROUPS = {
  breaking: "Breaking",
  added: "Added",
  changed: "Changed",
  known: "Known issues",
};
const ORDER = ["breaking", "added", "changed", "known"];

function Switch({ tldr }) {
  return (
    <div className="switch" role="group" aria-label="Detail">
      <button type="button" aria-pressed={!tldr} onClick={() => setTldr(false)}>
        Full notes
      </button>
      <button type="button" aria-pressed={tldr} onClick={() => setTldr(true)}>
        TL;DR
      </button>
    </div>
  );
}

// Anything that is not the latest release says so, with a way back to it.
function Notice({ entry }) {
  if (entry.latest) return null;
  const branch = entry.kind === "branch";
  return (
    <div className="notice">
      <p>
        {branch ? (
          <>
            <b>Side branch.</b> It runs alongside the day job and is not merged into main.
          </>
        ) : (
          <>
            <b>Older version.</b> You are reading {entry.version}, from {entry.years}.
          </>
        )}
      </p>
      <Link to={latest.path}>{branch ? "Back to main →" : `Go to the latest, ${latest.version} →`}</Link>
    </div>
  );
}

function Row({ label, className = "", children }) {
  return (
    <section className={`row ${className}`}>
      <h2 className="label">{label}</h2>
      <div className="body">{children}</div>
    </section>
  );
}

function Changelog({ notes }) {
  const groups = [...notes].sort((a, b) => ORDER.indexOf(a.type) - ORDER.indexOf(b.type));
  return groups.map((g) => (
    <Row key={g.type} label={GROUPS[g.type]} className={g.type}>
      <ul className="items">
        {g.items.map((text) => (
          <li key={text}>
            <Inline text={text} />
          </li>
        ))}
      </ul>
    </Row>
  ));
}

// An older version lists the stack it ran on. The latest release lists
// everything installed so far, grouped.
function Stack({ entry }) {
  if (!entry.latest) {
    if (!entry.stack) return null;
    return (
      <Row label="Dependencies">
        <p className="dep-line">{entry.stack.join(", ")}</p>
      </Row>
    );
  }
  return (
    <Row label="Dependencies">
      <p className="dep-lead">Everything installed so far.</p>
      <dl className="dep-table">
        {dependencies.map(({ group, items }) => (
          <div className="dep-row" key={group}>
            <dt>{group}</dt>
            <dd>{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Row>
  );
}

function Photos({ photos }) {
  return (
    <Row label="Screenshots">
      <div className="photos">
        {photos.map((p) => (
          <img
            key={p.src}
            src={asset(p.src)}
            srcSet={`${asset(p.src.replace(".webp", "-320.webp"))} 320w, ${asset(p.src)} 600w`}
            sizes="(max-width: 640px) 45vw, 180px"
            alt={p.alt}
            width="600"
            height="750"
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
    </Row>
  );
}

const name = (e) => (e.kind === "branch" ? e.name : `${e.version} ${e.name}`);

function Pager({ entry }) {
  const { older, newer, forkedFrom } = neighbours(entry);
  const links = [
    older && { to: older, hint: "Older", side: "l", text: `← ${name(older)}` },
    forkedFrom && { to: forkedFrom, hint: "Forked from", side: "l", text: `← ${name(forkedFrom)}` },
    newer && { to: newer, hint: newer.latest ? "Newer, the latest" : "Newer", side: "r", text: `${name(newer)} →` },
  ].filter(Boolean);
  if (!links.length) return null;
  return (
    <nav className="pager" aria-label="Older and newer versions">
      {links.map((l) => (
        <Link key={l.hint} to={l.to.path} className={l.side}>
          <small>{l.hint}</small>
          <b>{l.text}</b>
        </Link>
      ))}
    </nav>
  );
}

export default function Release({ entry, tldr, direction, headingRef }) {
  const line = entry.kind === "branch" ? entry.when : `main · ${entry.when}`;
  return (
    <article className="sheet">
      <Notice entry={entry} key={entry.kind} />
      <div className="sheet-body">
        <div className="head">
          <h1 className="title" tabIndex={-1} ref={headingRef}>
            Ricardo{" "}
            <span className={`v ${entry.kind}`} key={entry.slug}>
              {entry.badge}
            </span>
          </h1>
          <Switch tldr={tldr} />
        </div>
        <div className="swap" key={entry.slug} data-direction={direction}>
          <div className="row lead">
            <p className="label" aria-hidden="true">
              Release
            </p>
            <div className="body">
              <p className="when">{line}</p>
              <p className={plain(entry.summary).length > 140 ? "sum long" : "sum"}>
                <Inline text={entry.summary} />
              </p>
            </div>
          </div>
          <Full open={!tldr}>
            <Changelog notes={entry.notes} />
            <Stack entry={entry} />
            {entry.photos && <Photos photos={entry.photos} />}
          </Full>
        </div>
        <Pager entry={entry} />
      </div>
    </article>
  );
}

// The full notes fold away in TL;DR mode. `inert` takes them out of the tab
// order and the accessibility tree while they are closed.
function Full({ open, children }) {
  return (
    <div className="full" inert={!open}>
      <div className="full-inner">{children}</div>
    </div>
  );
}

export function NotFound() {
  return (
    <article className="sheet">
      <div className="sheet-body">
        <div className="head">
          <h1 className="title" tabIndex={-1}>
            Ricardo <span className="v">404</span>
          </h1>
        </div>
        <p className="sum">This version of Ricardo was never released.</p>
        <nav className="pager" aria-label="Latest release">
          <Link to={latest.path} className="l">
            <small>Latest release</small>
            <b>{name(latest)} →</b>
          </Link>
        </nav>
      </div>
    </article>
  );
}
