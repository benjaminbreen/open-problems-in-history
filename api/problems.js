// Machine-readable access for AI agents and scripts.
// GET /api/problems            all problems with live votes and counts
// GET /api/problems?id=<id>    one problem in full, with its comments and proposed approaches
import problems from "../data/problems.json" with { type: "json" };
import { db, parse } from "../src/lib/store.js";
import { impact } from "../src/lib/impact.js";

import { humanPotential, compareRank } from "../src/lib/potential.js";
import round from "../data/research-potential.json" with { type: "json" };

export default function handler(req, res) {
  return readProblems(req, res, problems, round, db);
}

export async function readProblems(req, res, problems, round, db) {
  res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=600");
  res.setHeader("Access-Control-Allow-Origin", "*");
  const destination = Object.hasOwn(round.readingLinks, req.query.id) && round.readingLinks[req.query.id];
  if (destination) {
    if (destination.startsWith("/leads/")) return res.status(410).json({ moved_to: destination });
    res.setHeader("Location", "/api/problems?id=" + destination.slice(3));
    return res.status(308).end();
  }
  const [tally, ccount, acount, ratings] = await Promise.all([db.hgetall("tally"), db.hgetall("ccount"), db.hgetall("acount"), db.hgetall("ratings")]);
  const approved = Object.values(ratings || {}).map(parse);
  const imp = impact(approved.filter((r) => r.scores));
  const human = humanPotential(approved, round.currentRoundId, round.unchangedIdsByRound);
  const live = (id) => {
    const up = Number(tally?.[`${id}:up`]) || 0, down = Number(tally?.[`${id}:down`]) || 0;
    return { potential: { ai: round.ai[id] ?? null, human: human[id] ?? null }, impact: imp[id]?.score ?? null, score: up - down, up, down, comments: Number(ccount?.[id]) || 0, proposed_approaches: Number(acount?.[id]) || 0 };
  };

  const id = req.query.id;
  if (id) {
    const p = problems.find((x) => x.id === id);
    if (!p) return res.status(404).json({ error: "not found" });
    const list = async (k) => Object.values((await db.hgetall(`${k}:${id}`)) || {}).map(parse).sort((a, b) => a.t - b.t);
    const [comments, approaches] = await Promise.all([list("c"), list("a")]);
    return res.status(200).json({ ...p, url: `/p/${p.id}`, ...live(p.id), comment_list: comments, proposed_approach_list: approaches });
  }

  res.status(200).json(problems
    .map((p) => ({ id: p.id, title: p.title, short: p.short, field: p.field, region: p.region, start: p.start, end: p.end, flags: p.flags, recent_items: p.recent?.items?.length || 0, last_moved: p.recent?.items?.map((r) => String(r.date)).sort().at(-1) || null, url: `/p/${p.id}`, json: `/api/problems?id=${p.id}`, ...live(p.id) }))
    .sort((a, b) => compareRank(round.ai, "historical", a, b)));
}
