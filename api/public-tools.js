"use strict";
const { handlePublicTools } = require("../private/api-handlers/public-tools");

module.exports = function handler(req, res) {
  const parsed = new URL(req.url || "/", "https://trtt.local");
  const route = String((req.query && req.query.route) || parsed.searchParams.get("route") || "");
  return handlePublicTools(req, res, route);
};
