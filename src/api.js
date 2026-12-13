// Public JSON API of the Curriculum app (curriculum.ilplatform.be/api), which
// reads Salesforce and the settings stored in its Intégrations page.
// Responses look like { data: { response: ..., status: 200 } }.
const API_BASE = (
  process.env.REACT_APP_CURRICULUM_API_URL || "https://curriculum.ilplatform.be/api"
).replace(/\/$/, "");

const cache = {};

// GET /api/<path>, returning data.response. Each path is fetched once per page load.
export const getApi = (path) => {
  if (!cache[path]) {
    cache[path] = fetch(`${API_BASE}/${path}`)
      .then((res) => res.json())
      .then((json) => {
        if (json?.data?.status !== 200) throw new Error(json?.data?.response || "API error");
        return json.data.response;
      })
      .catch((error) => {
        delete cache[path];
        throw error;
      });
  }
  return cache[path];
};
