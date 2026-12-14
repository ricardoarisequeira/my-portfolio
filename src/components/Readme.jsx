import { branchEntries, latest, overview, person } from "../history";
import { Brand, Mail } from "./Icons";
import { Inline, Link } from "./Link";

const nook = branchEntries[0];

// The front page's right side: an overview written like a project README.
export default function Readme() {
  return (
    <article className="readme" aria-labelledby="readme-h">
      <div className="md-body">
        <ul className="badges rise" style={{ "--i": 0 }} aria-label="At a glance">
          {overview.badges.map(([k, v, tone]) => (
            <li key={k} className={`badge ${tone}`}>
              <span>{k}</span>
              <span>{v}</span>
            </li>
          ))}
        </ul>
        <h2 id="readme-h" className="md-h rise" style={{ "--i": 1 }}>
          <span className="hash" aria-hidden="true">
            #
          </span>
          {person.name}
        </h2>
        <p className="rise" style={{ "--i": 1 }}>
          <Inline text={overview.summary} />
        </p>

        <h3 className="md-h rise" style={{ "--i": 2 }}>
          <span className="hash" aria-hidden="true">
            ##
          </span>
          Highlights
        </h3>
        <ul className="md-list rise" style={{ "--i": 2 }}>
          {overview.highlights.map((h) => (
            <li key={h}>
              <Inline text={h} />
            </li>
          ))}
        </ul>

        <h3 className="md-h rise" style={{ "--i": 3 }}>
          <span className="hash" aria-hidden="true">
            ##
          </span>
          Now
        </h3>
        <ul className="md-list rise" style={{ "--i": 3 }}>
          <li>
            <b>{latest.name}</b>: {latest.line}.{" "}
            <Link to={latest.path} className="md-link">
              Release notes <span className="arr" aria-hidden="true">→</span>
            </Link>
          </li>
          <li>
            <b>{nook.name}</b>, on a side branch: {nook.pitch.replace(/\.$/, "").replace(/^./, (c) => c.toLowerCase())}.{" "}
            <Link to={nook.path} className="md-link">
              See the branch <span className="arr" aria-hidden="true">→</span>
            </Link> ·{" "}
            <a href="https://join-nook.app" className="md-link">
              join-nook.app <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>

        <h3 className="md-h rise" style={{ "--i": 4 }}>
          <span className="hash" aria-hidden="true">
            ##
          </span>
          Stack
        </h3>
        <ul className="md-code rise" style={{ "--i": 4 }}>
          {overview.stack.map((t) => (
            <li key={t}>
              <code>{t}</code>
            </li>
          ))}
        </ul>

        <h3 className="md-h rise" style={{ "--i": 5 }}>
          <span className="hash" aria-hidden="true">
            ##
          </span>
          Contact
        </h3>
        <div className="contact rise" style={{ "--i": 5 }}>
          <a className="cbtn main" href={`mailto:${person.email}`}>
            <Mail /> Email me
          </a>
          {person.links.map((l) => (
            <a key={l.label} className="cbtn" href={l.url}>
              <Brand icon={l.icon} size={13} /> {l.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
