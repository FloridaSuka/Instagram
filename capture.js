const crypto = require("crypto");

const STORE_NAME = "awareness-captures";
const LIST_KEY = "events";
const MAX_EVENTS = 500;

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

function getClientIp(event) {
  return (
    event.headers["x-nf-client-connection-ip"] ||
    event.headers["x-forwarded-for"] ||
    event.headers["client-ip"] ||
    ""
  )
    .split(",")[0]
    .trim();
}

function hashValue(value) {
  if (!value) return "";
  return crypto.createHash("sha256").update(value).digest("hex").slice(0, 16);
}

exports.handler = async (event) => {
  try {
    if (event.httpMethod !== "POST") {
      return json(405, { error: "Method not allowed" });
    }

    let body;
    try {
      body = JSON.parse(event.body || "{}");
    } catch {
      return json(400, { error: "Invalid JSON" });
    }

    const identifier = String(body.identifier || "")
      .trim()
      .slice(0, 120);
    const passwordLength = Number(body.passwordLength || 0);
    // const consent = body.consent === true;

    if (!identifier || !Number.isFinite(passwordLength) || passwordLength < 8) {
      return json(400, { error: "Missing required demo fields" });
    }

    const record = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      identifier,
      password: "[not stored]",
      passwordLength,
      userAgent: event.headers["user-agent"] || "",
      ipHash: hashValue(getClientIp(event)),
    };

    try {
      const { getAwarenessStore } = require("./blob-store");
      const store = getAwarenessStore(event);
      const existing = (await store.get(LIST_KEY, { type: "json" })) || [];
      await store.setJSON(LIST_KEY, [record, ...existing].slice(0, MAX_EVENTS));

      return json(200, { ok: true, stored: true, id: record.id });
    } catch (storeError) {
      console.warn("Capture storage skipped:", storeError.message);
    }

    return json(200, { ok: true, stored: false, id: record.id });
  } catch (error) {
    console.error(error);
    return json(500, {
      error: "Capture function failed",
      detail: error.message,
    });
  }
};
