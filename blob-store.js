function getAwarenessStore(event) {
  const { connectLambda, getStore } = require("@netlify/blobs");
  const siteID = process.env.SITE_ID;
  const token = process.env.BLOBS_TOKEN || process.env.NETLIFY_AUTH_TOKEN;

  if (event) {
    connectLambda(event);
  }

  if (siteID && token) {
    return getStore({
      name: "awareness-captures",
      siteID,
      token,
    });
  }

  return getStore("awareness-captures");
}

module.exports = { getAwarenessStore };
