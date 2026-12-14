// Writes dist/version.json: the commit this site was built from. Netlify sets
// COMMIT_REF, BRANCH and CONTEXT while it builds, so each deploy answers for
// itself; Agent Office reads it to tell when a merged pull request is live.
// Missing values (local builds) come back as null.
import { writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const version = {
  commit: process.env.COMMIT_REF ?? null,
  branch: process.env.BRANCH ?? null,
  context: process.env.CONTEXT ?? null,
};
await writeFile(join(dist, "version.json"), JSON.stringify(version) + "\n");
