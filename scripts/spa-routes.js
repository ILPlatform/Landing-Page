// GitHub Pages has no rewrites. Copy build/index.html into a folder for every
// route the app knows, so each page (including a single camp or programme)
// answers with HTTP 200 instead of falling back to 404.html.
// Run after `npm run build`: node scripts/spa-routes.js
const fs = require("fs");
const path = require("path");

const BUILD = path.join(__dirname, "..", "build");
const API_URL =
  process.env.REACT_APP_API_URL || "https://curriculum.ilplatform.be/api";
const LANGUAGES = ["fr", "en", "nl"];

const staticRoutes = [
  "about",
  "contact",
  "partners",
  "programme",
  "privacy",
  "terms",
  "camps",
  "camps/all",
];

const programmeRoutes = () => {
  const ids = new Set();
  for (const lang of LANGUAGES) {
    const file = path.join(__dirname, "..", "src", "data", lang, "information.json");
    const groups = JSON.parse(fs.readFileSync(file, "utf8"))?.programme?.groups || {};
    Object.keys(groups).forEach((id) => ids.add(id));
  }
  return [...ids].map((id) => `programme/${id}`);
};

// Camps live in Salesforce (via the Curriculum API). If the API cannot be
// reached the build still succeeds: those pages then load via 404.html.
const campRoutes = async () => {
  try {
    const res = await fetch(`${API_URL}/camps`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const weeks = (await res.json())?.data?.response || [];
    return weeks
      .map((week) => week?.Id)
      .filter((id) => typeof id === "string" && /^[A-Za-z0-9]+$/.test(id))
      .map((id) => `camps/${id}`);
  } catch (error) {
    console.warn(`Could not load camps from ${API_URL}: ${error.message}`);
    return [];
  }
};

const main = async () => {
  const index = fs.readFileSync(path.join(BUILD, "index.html"));
  const routes = [...staticRoutes, ...programmeRoutes(), ...(await campRoutes())];
  for (const route of routes) {
    fs.mkdirSync(path.join(BUILD, route), { recursive: true });
    fs.writeFileSync(path.join(BUILD, route, "index.html"), index);
  }
  fs.writeFileSync(path.join(BUILD, "404.html"), index);
  console.log(`Wrote index.html for ${routes.length} routes.`);
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
