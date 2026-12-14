// Netlify "ignore" command. Exit 0 = skip this build, exit 1 = build as usual.
//
// A release pull request (staging into main) has the same commit that Netlify
// already built as the staging branch deploy, so its own preview adds nothing.
// Skipping it also means a flaky preview can no longer block the release.
process.exit(process.env.CONTEXT === "deploy-preview" && process.env.HEAD === "staging" ? 0 : 1);
