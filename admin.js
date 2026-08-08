const STORE_NAME = "awareness-captures";
const LIST_KEY = "events";

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
    body: JSON.stringify(body),
  };
}

exports.handler = async (event) => {
  try {
    if (event.httpMethod !== "GET") {
      return json(405, { error: "Method not allowed" });
    }

    const token = event.headers.authorization?.replace(/^Bearer\s+/i, "");
    if (!process.env.ADMIN_TOKEN || token !== process.env.ADMIN_TOKEN) {
      return json(401, { error: "Unauthorized" });
    }

    const { getAwarenessStore } = require("./blob-store");
    const store = getAwarenessStore(event);
    const events = (await store.get(LIST_KEY, { type: "json" })) || [];

    return json(200, { events });
  } catch (error) {
    console.error(error);
    return json(500, { error: "Admin function failed", detail: error.message });
  }
};
