/* CNG साथी backend — single-file Node server: static app + shared-reports API (SQLite) */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");
const { DatabaseSync } = require("node:sqlite");

const PORT = process.env.PORT || 8642;
const ROOT = __dirname;

const db = new DatabaseSync(path.join(ROOT, "cng.db"));
db.exec(`
CREATE TABLE IF NOT EXISTS reports(rid INTEGER PRIMARY KEY, station TEXT, s TEXT, q INTEGER, t INTEGER);
CREATE INDEX IF NOT EXISTS idx_reports_station ON reports(station, t);
CREATE TABLE IF NOT EXISTS stations(id TEXT PRIMARY KEY, name TEXT, lat REAL, lon REAL, src TEXT, t INTEGER);
CREATE TABLE IF NOT EXISTS nocng(id TEXT PRIMARY KEY, t INTEGER);
CREATE TABLE IF NOT EXISTS prices(pid INTEGER PRIMARY KEY, station TEXT, price REAL, t INTEGER);
CREATE TABLE IF NOT EXISTS open24(oid INTEGER PRIMARY KEY, station TEXT, val INTEGER, t INTEGER);
`);
for (const m of ["ALTER TABLE reports ADD COLUMN device TEXT", "ALTER TABLE open24 ADD COLUMN device TEXT", "ALTER TABLE reports ADD COLUMN rt INTEGER"]) {
  try { db.exec(m); } catch {}
}

const ins = {
  report: db.prepare("INSERT INTO reports(station,s,q,t,device,rt) VALUES(?,?,?,?,?,?)"),
  station: db.prepare("INSERT OR REPLACE INTO stations(id,name,lat,lon,src,t) VALUES(?,?,?,?,?,?)"),
  nocng: db.prepare("INSERT OR REPLACE INTO nocng(id,t) VALUES(?,?)"),
  price: db.prepare("INSERT INTO prices(station,price,t) VALUES(?,?,?)"),
  open24del: db.prepare("DELETE FROM open24 WHERE station=? AND device=?"),
  open24: db.prepare("INSERT INTO open24(station,val,t,device) VALUES(?,?,?,?)"),
  rlStation: db.prepare("SELECT COUNT(*) c FROM reports WHERE station=? AND device=? AND rt>?"),
  rlDaily: db.prepare("SELECT COUNT(*) c FROM reports WHERE device=? AND rt>?"),
};

function getData() {
  const reports = {};
  for (const r of db.prepare(
    "SELECT station,s,q,t,device FROM reports WHERE rid IN (SELECT rid FROM reports r2 WHERE r2.station=reports.station ORDER BY t DESC LIMIT 20) ORDER BY t"
  ).all()) {
    (reports[r.station] ||= []).push({
      s: r.s, t: r.t,
      ...(r.q ? { q: r.q } : {}),
      ...(r.device ? { d: String(r.device).slice(0, 6) } : {}),
    });
  }
  const prices = {};
  for (const p of db.prepare("SELECT station,price,t FROM prices ORDER BY t").all()) {
    prices[p.station] = { price: p.price, t: p.t };
  }
  const open24 = {};
  const lastVote = new Map();
  for (const o of db.prepare("SELECT oid,station,val,device FROM open24 ORDER BY oid").all()) {
    lastVote.set(o.station + "|" + (o.device || o.oid), o);
  }
  for (const o of lastVote.values()) {
    const v = (open24[o.station] ||= { yes: 0, no: 0 });
    o.val ? v.yes++ : v.no++;
  }
  return {
    reports,
    stations: db.prepare("SELECT id,name,lat,lon,src,t FROM stations").all(),
    nocng: db.prepare("SELECT id FROM nocng").all().map((r) => r.id),
    prices,
    open24,
  };
}

const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".png": "image/png", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json",
};

function send(req, res, code, body, type) {
  const headers = {
    "Content-Type": type || "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  };
  let buf = typeof body === "string" ? Buffer.from(body) : body;
  if (buf && buf.length > 1024 && code === 200 && /\bgzip\b/.test(req.headers["accept-encoding"] || "")) {
    headers["Content-Encoding"] = "gzip";
    buf = zlib.gzipSync(buf);
  }
  res.writeHead(code, headers);
  res.end(buf || "");
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (req.method === "OPTIONS") return send(req, res, 204, "");

  if (url.pathname.startsWith("/api/")) {
    if (req.method === "GET" && url.pathname === "/api/data") {
      return send(req, res, 200, JSON.stringify(getData()));
    }
    if (req.method === "POST") {
      let body = "";
      req.on("data", (c) => { body += c; if (body.length > 1e5) req.destroy(); });
      req.on("end", () => {
        try {
          const b = JSON.parse(body);
          const t = Math.min(+b.t || Date.now(), Date.now() + 60000);
          const dev = String(b.d || "anon").slice(0, 32);
          if (url.pathname === "/api/report" && ["yes", "no", "queue"].includes(b.s)) {
            const spam = ins.rlStation.get(String(b.station), dev, Date.now() - 600000).c > 0 ||
              ins.rlDaily.get(dev, Date.now() - 86400000).c >= 100;
            if (spam) return send(req, res, 200, '{"ok":true,"limited":true}');
            ins.report.run(String(b.station), b.s, b.q ? +b.q : null, t, dev, Date.now());
          } else if (url.pathname === "/api/station" && isFinite(+b.lat) && isFinite(+b.lon)) {
            ins.station.run(String(b.id), String(b.name || "").slice(0, 80), +b.lat, +b.lon, String(b.src || "user"), t);
          } else if (url.pathname === "/api/nocng") {
            ins.nocng.run(String(b.station), t);
          } else if (url.pathname === "/api/price" && +b.price > 0 && +b.price < 500) {
            ins.price.run(String(b.station), +(+b.price).toFixed(2), t);
          } else if (url.pathname === "/api/open24") {
            ins.open24del.run(String(b.station), dev);
            ins.open24.run(String(b.station), b.val ? 1 : 0, t, dev);
          } else {
            return send(req, res, 400, '{"err":"bad request"}');
          }
          send(req, res, 200, '{"ok":true}');
        } catch {
          send(req, res, 400, '{"err":"bad json"}');
        }
      });
      return;
    }
    return send(req, res, 404, '{"err":"not found"}');
  }

  // static files
  let file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
  file = path.normalize(file).replace(/^([.][.][/\\])+/, "");
  const full = path.join(ROOT, file);
  if (!full.startsWith(ROOT) || file === "cng.db" || file === "server.js") return send(req, res, 404, "not found", "text/plain");
  fs.readFile(full, (err, data) => {
    if (err) return send(req, res, 404, "not found", "text/plain");
    send(req, res, 200, data, MIME[path.extname(full)] || "application/octet-stream");
  });
}).listen(PORT, () => console.log(`CNG Saathi server on http://localhost:${PORT}`));
