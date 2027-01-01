// Public API served by the Curriculum app (Api::PublicController), which
// replaced the old Firebase functions. Responses keep the Firebase shape:
// { data: { response, status } }.
const API_URL =
  process.env.REACT_APP_API_URL || "https://curriculum.ilplatform.be/api";

const getJson = async (path) => {
  const res = await fetch(`${API_URL}/${path}`);
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
  return res.json();
};

const getCamps = () => getJson("camps");

// data.response of GET /api/<path>, fetched once per page load (teachers, config).
const cache = {};
const getApi = (path) => {
  if (!cache[path]) {
    cache[path] = getJson(path)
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

export { API_URL, getCamps, getApi };
