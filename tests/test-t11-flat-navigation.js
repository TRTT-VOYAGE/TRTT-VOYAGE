"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");

const html = fs.readFileSync("index.html", "utf8");
const nav = html.match(/<nav class="main-nav" id="primary-nav"[\s\S]*?<\/nav>/);

assert.ok(nav, "primary navigation must exist");
const links = [...nav[0].matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)];
const labels = links.map(([, label]) => label.replace(/<[^>]+>/g, "").trim());

assert.deepEqual(labels, [
  "Home",
  "News",
  "Flights",
  "Passenger Rights",
  "Explore",
  "About",
  "Travel Tools ↗"
]);
assert.equal((nav[0].match(/<a\b/g) || []).length, 7, "primary menu must stay compact");
assert.ok(nav[0].includes(`href="https://cocvghuj-trtt-news-bot.vercel.app/?marker=787950"`), "existing Travel Tools URL and marker must be preserved");
assert.match(html, /aria-controls="primary-nav"/, "mobile toggle must still control the menu");
assert.match(html, /id="ride-stay"/, "secondary travel destinations remain reachable in page content");
assert.match(html, /id="experiences"/, "experience destination remains reachable in page content");
assert.match(html, /id="sanluri"/, "local diary remains reachable in page content");

console.log("PASS: compact seven-link primary navigation preserves the tools destination and secondary travel sections.");
