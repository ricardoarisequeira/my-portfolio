import { useEffect, useRef, useState } from "react";
import { neighbours } from "../history";
import Graph from "./Graph";
import { Link } from "./Link";

const label = (e) => (e.kind === "branch" ? e.name : `${e.version} ${e.name}`);

// The release history. On wide screens it is the graph, always open in the
// sidebar. On phones the graph folds into a dropdown: a bar with the current
// version and older/newer steps, which opens to the same graph.
export default function Picker({ current }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const panel = useRef(null);

  const { older, newer, forkedFrom } = current ? neighbours(current) : {};
  const back = older ?? forkedFrom;

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector("[aria-current]")?.focus({ preventScroll: true });
    function onKey(e) {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav className="picker" aria-label="Release history" data-open={open}>
      <div className="bar">
        {back ? (
          <Link className="step" to={back.path} aria-label={`Older: ${label(back)}`}>
            <Chevron dir="left" />
          </Link>
        ) : (
          <span className="step off" aria-hidden="true">
            <Chevron dir="left" />
          </span>
        )}
        <button
          ref={toggle}
          type="button"
          className={`current ${current?.kind ?? ""}`}
          aria-expanded={open}
          aria-controls="versions"
          onClick={() => setOpen(!open)}
        >
          <span className="dot" aria-hidden="true" />
          {current ? (
            <span className="cur-name">
              {current.kind === "main" && <span className="num">{current.version}</span>}
              {current.name}
            </span>
          ) : (
            <span className="cur-name">Versions</span>
          )}
          <Chevron dir={open ? "up" : "down"} />
        </button>
        {newer ? (
          <Link className="step" to={newer.path} aria-label={`Newer: ${label(newer)}`}>
            <Chevron dir="right" />
          </Link>
        ) : (
          <span className="step off" aria-hidden="true">
            <Chevron dir="right" />
          </span>
        )}
      </div>
      <div id="versions" className="panel" ref={panel}>
        <Graph current={current} onPick={() => setOpen(false)} />
        <p className="hint">← → walk the history</p>
      </div>
      {open && <div className="scrim" aria-hidden="true" onClick={() => setOpen(false)} />}
    </nav>
  );
}

const PATHS = {
  left: "M8 2 L4 6 L8 10",
  right: "M4 2 L8 6 L4 10",
  up: "M2 8 L6 4 L10 8",
  down: "M2 4 L6 8 L10 4",
};

function Chevron({ dir }) {
  return (
    <svg className="chev" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false">
      <path d={PATHS[dir]} />
    </svg>
  );
}
