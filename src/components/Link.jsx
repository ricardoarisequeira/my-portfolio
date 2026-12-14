import { onLinkClick } from "../router";
import { markParts } from "../search";

// A real <a href>, so it works without JS, opens in a new tab with a modifier
// key and is announced as a link. Plain clicks stay inside the app.
export function Link({ to, focus, onClick, children, ...props }) {
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e);
        onLinkClick(e, to, { focus });
      }}
      {...props}
    >
      {children}
    </a>
  );
}

const MARKUP = /\[([^\]]+)\]\(([^)]+)\)/g;

// Text with the search words wrapped in <mark>.
export function Marked({ text, terms = [] }) {
  if (!terms.length) return text;
  return markParts(text, terms).map((p, i) => (p.hit ? <mark key={i}>{p.t}</mark> : p.t));
}

// Changelog lines are plain strings with [label](href) links in them. With
// search terms, the matching words are highlighted.
export function Inline({ text, terms }) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(MARKUP)) {
    const [whole, label, href] = m;
    if (m.index > last) out.push(<Marked key={`t${last}`} text={text.slice(last, m.index)} terms={terms} />);
    const inner = <Marked text={label} terms={terms} />;
    out.push(
      href.startsWith("/") ? (
        <Link key={m.index} to={href}>
          {inner}
        </Link>
      ) : (
        <a key={m.index} href={href}>
          {inner}
        </a>
      )
    );
    last = m.index + whole.length;
  }
  out.push(<Marked key={`t${last}`} text={text.slice(last)} terms={terms} />);
  return out;
}
