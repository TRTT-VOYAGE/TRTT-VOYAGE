"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { handlePublicTools } = require("../private/api-handlers/public-tools");

function response() {
  return {
    headers: {}, statusCode: 200, body: null, ended: false,
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
    end() { this.ended = true; return this; }
  };
}
function request(method, url, query = {}) { return { method, url, query, headers: {} }; }

test("health route preserves GET and OPTIONS behavior", () => {
  const res = response();
  handlePublicTools(request("GET", "/api/public-tools?route=health"), res, "health");
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.ok, true);
  assert.equal(res.headers["Cache-Control"], "no-store");
  const options = response();
  handlePublicTools(request("OPTIONS", "/api/public-tools?route=health"), options, "health");
  assert.equal(options.statusCode, 204);
  assert.equal(options.ended, true);
});

test("sample flight endpoint preserves explicit non-live data mode", () => {
  const res = response();
  handlePublicTools(request("GET", "/api/public-tools?route=flight-tracker&from=MXP&to=ROM", { from: "MXP", to: "ROM" }), res, "flight-tracker");
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.dataMode, "sample");
  assert.equal(res.body.liveAvailability, false);
  assert.equal(res.body.from, "MXP");
  assert.equal(res.body.to, "ROM");
});

test("telegram join endpoint returns the public channel link", () => {
  const res = response();
  handlePublicTools(request("GET", "/api/public-tools?route=telegram-join"), res, "telegram-join");
  assert.equal(res.body.url, "https://t.me/trttnews24bd");
});

test("vault click endpoint explicitly reports that events are not persisted", () => {
  const res = response();
  handlePublicTools(request("GET", "/api/public-tools?route=vault-click&m=787950&src=header&tool=search", { m: "787950", src: "header", tool: "search" }), res, "vault-click");
  assert.equal(res.body.accepted, true);
  assert.equal(res.body.persisted, false);
  assert.equal(res.body.marker, "787950");
});

test("visa endpoint remains general information, not an eligibility decision", () => {
  const res = response();
  handlePublicTools(request("GET", "/api/public-tools?route=visa-check&country=Italy&nationality=Bangladesh", { country: "Italy", nationality: "Bangladesh" }), res, "visa-check");
  assert.equal(res.body.dataMode, "general-information");
  assert.equal(res.body.verifiedForTraveller, false);
  assert.equal(res.body.nationality, "Bangladesh");
});

test("unknown route is rejected", () => {
  const res = response();
  handlePublicTools(request("GET", "/api/public-tools?route=unknown"), res, "unknown");
  assert.equal(res.statusCode, 404);
});
