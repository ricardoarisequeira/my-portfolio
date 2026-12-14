import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { entryForPath, isHome, pageTitle, person, plain } from "./history";
import { setServerUrl } from "./router";

export { routes, person } from "./history";

export function render(url) {
  setServerUrl(url);
  const home = isHome(url);
  const entry = entryForPath(url);
  return {
    html: renderToString(<App />),
    title: pageTitle(entry, home),
    description: home
      ? `${person.name}, ${person.role.toLowerCase()}: every job and degree so far as release notes, from 1.0 to the latest.`
      : entry
        ? plain(entry.summary)
        : "This version of Ricardo was never released.",
    canonical: home ? "/" : (entry?.path ?? null),
  };
}
