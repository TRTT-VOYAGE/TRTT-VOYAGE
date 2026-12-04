"use strict";

function send(res, status, body) {
  return res.status(status).json(body);
}

function queryOf(req) {
  const parsed = new URL(req.url || "/", "https://trtt.local");
  return { ...Object.fromEntries(parsed.searchParams.entries()), ...(req.query || {}) };
}

function handlePublicTools(req, res, route) {
  const query = queryOf(req);
  switch (route) {
    case "health": {
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type");
      res.setHeader("Cache-Control", "no-store");
      if (req.method === "OPTIONS") return res.status(204).end();
      if (req.method !== "GET") return send(res, 405, { ok: false, error: "Method not allowed" });
      return send(res, 200, { ok: true, service: "TRTT Vercel API", timestamp: new Date().toISOString() });
    }
    case "flight-tracker": {
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Cache-Control", "no-store");
      if (req.method !== "GET") return send(res, 405, { success: false, error: "Method not allowed" });
      return send(res, 200, {
        success: true,
        dataMode: "sample",
        liveAvailability: false,
        from: String(query.from || "JFK"),
        to: String(query.to || "ROM"),
        samplePrice: "$549",
        currency: "USD",
        message: "Illustrative sample only. Check the flight-search page for current options."
      });
    }
    case "telegram-join": {
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Cache-Control", "no-store");
      if (req.method !== "GET") return send(res, 405, { success: false, error: "Method not allowed" });
      return send(res, 200, {
        success: true,
        channel: "t.me/trttnews24bd",
        url: "https://t.me/trttnews24bd",
        status: "Active"
      });
    }
    case "vault-click": {
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type");
      res.setHeader("Cache-Control", "no-store");
      if (req.method === "OPTIONS") return res.status(204).end();
      if (req.method !== "GET") return send(res, 405, { success: false, error: "Method not allowed" });
      return send(res, 200, {
        success: true,
        accepted: true,
        persisted: false,
        marker: String(query.m || ""),
        source: String(query.src || "menu"),
        tool: String(query.tool || "menu"),
        timestamp: Number(query.t) || Date.now(),
        message: "Request accepted; persistent analytics storage is not configured."
      });
    }
    case "visa-check": {
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Cache-Control", "no-store");
      if (req.method !== "GET") return send(res, 405, { success: false, error: "Method not allowed" });
      return send(res, 200, {
        success: true,
        dataMode: "general-information",
        verifiedForTraveller: false,
        destination: String(query.country || "Italy"),
        nationality: query.nationality ? String(query.nationality) : null,
        message: "Visa requirements depend on passport nationality, residence status, purpose and dates. Confirm with the destination's official immigration authority before travel."
      });
    }
    case "command-center-health": {
      if (req.method !== "GET") return send(res, 405, { error: "Method not allowed." });
      const { authorize } = require("../../lib/command-center/auth");
      const { getProviderStatus } = require("../../lib/command-center/providers");
      const auth = authorize(req);
      res.setHeader("Cache-Control", "no-store");
      if (!auth.ok) return res.status(auth.status).json({ error: auth.error, diagnostic: auth.diagnostic });
      return send(res, 200, {
        service: "TRTT AI Command Center",
        status: "scaffolded",
        providers: getProviderStatus(),
        note: "Configured means environment variables exist; it does not prove external OAuth consent or API access."
      });
    }
    default:
      return send(res, 404, { error: "Unknown API route." });
  }
}

module.exports = { handlePublicTools };
