import { useRef, useState } from "react";
import { ancestry, entries, laneCount, laneOf, segments } from "../history";
import { navigate } from "../router";
import { Link } from "./Link";

// The history graph is the navigation: main runs down the page, newest at the
// top, with branches forking off to the right. It sits in the sidebar on wide
// screens and inside the version picker on phones.

const ROW = 44; // px per row
const LANE = 20; // px per lane
const X0 = 9; // centre of the main lane
const N = entries.length;

const pt = ({ t, l }) => `${X0 + l * LANE} ${t * ROW + ROW / 2}`;

function d(seg) {
  if (seg.kind === "line") return `M${pt(seg.from)} L${pt(seg.to)}`;
  const mid = (seg.from.t + seg.bend.t) / 2;
  const c1 = pt({ t: mid, l: seg.from.l });
  const c2 = pt({ t: mid, l: seg.bend.l });
  return `M${pt(seg.from)} C${c1} ${c2} ${pt(seg.bend)} L${pt(seg.to)}`;
}

// Up is newer, down is older. Left and right do the same, so the arrow keys
// that walk the history elsewhere on the page also work here.
const STEP = { ArrowUp: -1, ArrowRight: -1, ArrowDown: 1, ArrowLeft: 1 };

function sub(e) {
  if (e.kind === "branch") return `branch · ${e.status.toLowerCase()}`;
  return e.latest ? `${e.years} · latest` : e.years;
}

export default function Graph({ current, onPick }) {
  const [hover, setHover] = useState(null);
  const links = useRef([]);
  const lit = hover ?? current ? ancestry(hover ?? current) : new Set();

  function onKeyDown(e) {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    const from = links.current.indexOf(document.activeElement);
    let to;
    if (e.key in STEP) to = from + STEP[e.key];
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = N - 1;
    else return;
    e.preventDefault();
    e.stopPropagation();
    const next = entries[Math.max(0, Math.min(N - 1, to))];
    links.current[next.row].focus();
    navigate(next.path, { focus: false });
  }

  return (
    <div
      className="graph"
      style={{ "--row": `${ROW}px`, "--lane": `${LANE}px`, "--lanes": laneCount }}
      onPointerLeave={() => setHover(null)}
    >
      <svg aria-hidden="true" focusable="false" width={X0 * 2 + (laneCount - 1) * LANE} height={N * ROW}>
        {segments.map((seg) => (
          <path
            key={seg.id}
            d={d(seg)}
            className={[seg.kind === "fork" && "fork", lit.has(seg.id) && "lit"].filter(Boolean).join(" ")}
          />
        ))}
      </svg>
      <ul onKeyDown={onKeyDown}>
        {entries.map((e) => {
          const on = current?.slug === e.slug;
          return (
            <li key={e.slug} style={{ "--l": laneOf(e) }}>
              <Link
                to={e.path}
                focus={false}
                ref={(el) => (links.current[e.row] = el)}
                tabIndex={on || (!current && e.latest) ? 0 : -1}
                aria-current={on ? "page" : undefined}
                className={[on && "on", lit.has(e.slug) && "lit", e.kind].filter(Boolean).join(" ")}
                onPointerEnter={() => setHover(e)}
                onClick={onPick}
              >
                <span className="dot" aria-hidden="true" />
                <span className="name">
                  {e.kind === "main" && <span className="num">{e.version}</span>}
                  {e.name}
                </span>
                <span className="sub">{sub(e)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
