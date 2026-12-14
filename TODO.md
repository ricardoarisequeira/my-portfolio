# Redesign to-do

Work in progress on the `redesign/versions` branch. `main` is still the live site.

To pick this up: `git checkout redesign/versions && npm install && npm run dev`, or ask Claude to "pick up TODO.md". Tick items with `[x]` as you go and delete them once done.

All content lives in `src/content.json`; see the README for how versions, branches and skills are structured.

## 1. Facts only I can give

- [ ] **Hotelspecials (6.0)**: the thinnest page and the first one people read.
  - What do the services I build do (search, bookings, pricing, partners…)?
  - Which AWS services (Lambda, ECS, DynamoDB…)? Terraform or other IaC?
  - Team size, and anything shipped or improved that I can say publicly.
- [ ] **One headline result** for the front page README's Highlights (and maybe the 6.0 summary): scale, users or a launch, from freiheit.com or Hotelspecials.
- [x] **Years of experience**: the summary says "more than five"; Altran + freiheit.com + Hotelspecials adds up to almost six.
- [ ] **Where each skill was used.** These appear only in the 6.0 Dependencies list until placed in a version's `stack`:
  Docker, Terraform, Jenkins, Azure, Azure DevOps, Google Cloud, Datadog, Grafana, TypeScript, React, Tailwind, HTML and CSS, REST APIs, data modelling, Agile, technical writing, responsive design, UX.
- [ ] **MSc (3.0)**: specialisation, thesis topic, projects or courses worth naming, final grade if I want it shown.
- [ ] **BSc (1.0)**: anything beyond the degree and the two diplomas.
- [ ] **Freiheit.com (4.0)**: one concrete outcome from any of the four projects (clients stay anonymous).
- [ ] **Altran (2.0)**: client or project, if I can say.

## 2. Copy to approve, rewrite or delete

Facts come from me or the old site; these wordings or claims were written for me.

- [ ] Old-version banner: "Older release. You are viewing 5.0, from 2024." Branch banner: "Side branch. Runs alongside the day job, not merged into main."
- [ ] Front page README (`overview` in content.json): the summary sentence, the three highlights, the badges (release, 5+ years, branch, Haarlem) and the stack list.
- [ ] 6.0 summary now repeats the README's first sentence. Trim 6.0 to just the Hotelspecials job?
- [ ] Front page heading: "Hi, I'm Ricardo. I build software for a living." and the line under it: "Software Engineer at Hotelspecials, in Haarlem. 15:42 here".
- [ ] Front page search prompt: "Search jobs, skills, places…" and the empty result: "Nothing in the release notes matches “…”."
- [ ] Header line per version (`story` in content.json): "Now I build Go microservices on AWS.", "In 2024 I took a year away from the desk.", "I built cloud products at freiheit.com.", "I went back to Técnico for a master's.", "I got my first job, at Altran.", "It started with a BSc in Lisbon.", "On the side, I'm building Nook."
- [ ] Front page one-liners per release (`line` in content.json): "Go microservices on AWS", "A year away, four countries", "Cloud products, first team lead", "Master's at Técnico", "First job in the industry", "Initial release: the BSc".
- [ ] "Screenshots" as the label for the sabbatical photos on 5.0.
- [ ] 6.0 summary: "Software engineer with more than five years of building cloud products, mobile apps and backends for clients like Germany's largest car manufacturer, and leading a team of six along the way. Now building Go microservices on AWS at Hotelspecials in Haarlem, with an app of my own, Nook, on a side branch."
- [ ] 6.0: "Moved to the Netherlands."
- [ ] 6.0: "Back on a desk after a year without one."
- [ ] 6.0: "Will bring up sourdough unprompted."
- [ ] 6.0: "Off the clock: the garden, the kitchen, and any trail within reach."
- [ ] 5.0 summary: "…coming back with skills no sprint teaches."
- [ ] 5.0: "A lot of trails."
- [ ] 5.0: "The trip paid for itself, one seasonal job at a time."
- [ ] 4.0 summary: "Nearly four years…" and "for some of Germany's biggest companies" and "my first time leading a team"
- [ ] 4.0: "built for smooth performance and a polished UX"
- [ ] 3.0 summary: "Back to Técnico for the master's, with a year of industry behind me."
- [ ] 3.0: "Came back with a year of industry experience and better questions."
- [ ] 2.0 summary: "First job in the industry…"
- [ ] 2.0: "Code now has users."
- [ ] 1.0: "No production experience yet."
- [ ] Nook: "Runs on evenings and weekends."
- [ ] 6.0 Dependencies: "Everything installed so far."
- [ ] 404 page: "This version of Ricardo was never released."

## 3. Decisions before merging to `main`

- [ ] **Old photos in git history** still contain GPS location data (removed from the working tree, not from history). Rewrite history or leave it?
- [ ] **Netlify build settings**: build command `npm run build`, publish directory `dist`. Check before merging; the prerender step depends on it.
- [ ] **Test on real devices**: verified so far in Chromium only. Check Safari, Firefox and a real phone, and ideally a screen reader.
- [ ] **Social image** (`public/og.png`) still shows "Ricardo 6.0" in the previous Swiss style. Redo it in the new look (and again when 7.0 ships).

## 4. Optional ideas

- [ ] Black-and-white profile photo: keep it, or show it in colour (one line in `src/styles.css`, `.avatar`).
