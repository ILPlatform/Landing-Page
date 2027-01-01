# ILPlatform Landing Page

This is the source code for the ILPlatform landing website, hosted on [www.ilplatform.be](https://www.ilplatform.be).
The website is built using React.js and is hosted on GitHub Pages: every push to `master` is built and deployed by
`.github/workflows/pages.yml`. Camp data comes from the Curriculum app's public API
(`https://curriculum.ilplatform.be/api`, override with `REACT_APP_API_URL`).

## Publishing

- Merging to `master` publishes the site. A pull request only builds it.
- The site is also rebuilt every day at 04:00 UTC, because `scripts/spa-routes.js` makes one folder per page, including one per camp, so
  that direct links answer 200. A new camp gets its page at the next build.
- The build needs `NODE_OPTIONS=--openssl-legacy-provider` (react-scripts 4) and `CI=false`; the workflow sets both.
- The site must be served over `https`: the API refuses other origins, and the camps would not load. Keep **Enforce HTTPS** on in the
  repository's Pages settings.
- The contact form (`src/components/Form.js`) posts to the Curriculum API, which emails the message.
- This repository is public: never commit keys or internal notes.

## Quick start

1. Make sure you have node.js (<https://nodejs.org/en/>) installed
2. Type `npm install` in terminal/console in the source folder where `package.json` is located
3. Run in terminal `npm start`
