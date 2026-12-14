import { asset, latest, person } from "../history";
import { Link } from "./Link";

const DEFAULT_LINE = "I build software for a living.";

// The same header on every page. Its grey line tells the story of the version
// on screen; on the front page it says what I do. On a release page the
// release name is the page heading, so the greeting is a paragraph there.
export default function Hero({ shown, home, headingRef }) {
  const line = shown?.story ?? (home ? DEFAULT_LINE : "This version was never released.");
  const Tag = home ? "h1" : "p";
  return (
    <header className="hero">
      {home ? (
        <img className="avatar hero-avatar rise" style={{ "--i": 0 }} src={asset(person.photo)} alt="" width="64" height="64" />
      ) : (
        // With no top bar, the photo is the way back to the front page.
        <Link to="/" className="hero-home rise" style={{ "--i": 0 }} aria-label="Home">
          <img className="avatar hero-avatar" src={asset(person.photo)} alt="" width="64" height="64" />
        </Link>
      )}
      <Tag
        className="hero-h rise"
        style={{ "--i": 1 }}
        tabIndex={home ? -1 : undefined}
        ref={home ? headingRef : undefined}
      >
        Hi, I’m Ricardo.
        <span className="story" key={line}>
          {line}
        </span>
      </Tag>
      <p className="hero-sub rise" style={{ "--i": 2 }}>
        {person.role} at {latest.name}, in Haarlem.
      </p>
    </header>
  );
}
