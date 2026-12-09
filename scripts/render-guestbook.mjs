#!/usr/bin/env node
/**
 * 把带 guestbook 标签的 issue 渲染成两张 SVG 留言板。
 * 用法：node scripts/render-guestbook.mjs [issues.json]
 * 输入：gh issue list --label guestbook --state open --limit 30 \
 *         --json number,title,body,author,createdAt
 * 输出：assets/guestbook-board-dark.svg / assets/guestbook-board-light.svg
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = process.argv[2] || "issues.json";
const MAX = 6;
const W = 1240, PAD = 32;
const PASTEL = ["#CDB4DB", "#FFC8DD", "#FFAFCC", "#BDE0FE", "#A2D2FF"];

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function clean(s) {
  return String(s || "")
    .replace(/\r/g, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[*_~`>#|-]{1,}/g, " ")
    .replace(/[\u0000-\u001f]/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([，。、；：！？）】」』》])/g, "$1")
    .replace(/([（【「『《])\s+/g, "$1")
    .replace(/([，。、；：！？]) \s*/g, "$1")
    .replace(/(?<=[\u4e00-\u9fa5])\s+(?=[\u4e00-\u9fa5])/g, "")
    .trim();
}

const width = (ch) => (/[\u1100-\uFFEF]/.test(ch) ? 12.6 : 6.9);

function wrap(text, maxW, maxLines) {
  const chars = [...text];
  const lines = [];
  let cur = "", w = 0;
  for (const ch of chars) {
    const cw = width(ch);
    if (w + cw > maxW && cur) {
      lines.push(cur);
      cur = ""; w = 0;
      if (lines.length === maxLines) break;
    }
    cur += ch; w += cw;
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  if (lines.length === maxLines) {
    const consumed = lines.join("").length;
    if (consumed < chars.length) {
      let last = lines[maxLines - 1];
      while ([...last].length > 1 && [...last].reduce((s, c) => s + width(c), 0) > maxW - 14) last = [...last].slice(0, -1).join("");
      lines[maxLines - 1] = last + "…";
    }
  }
  return lines;
}

function build(issues, light) {
  const c = light
    ? { bg: "#FFFFFF", stroke: "#E7DEF3", ink: "#2A1B3D", muted: "#6B5A7D", faint: "#A294B4", rule: "#EFE7F7", av: "0.40", avt: "#2A1B3D" }
    : { bg: "#1A1B27", stroke: "#3A2F52", ink: "#F3EFFA", muted: "#A99BB8", faint: "#8E7FA3", rule: "#2B2440", av: "0.16", avt: null };

  const n = issues.length;
  const H = n === 0 ? 156 : 64 + n * 76 + 14;
  const head = `
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="18" fill="${c.bg}" stroke="${c.stroke}"/>
  <text x="${PAD}" y="40" font-size="15" font-weight="750" letter-spacing="1.4" fill="#CDB4DB" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace">GUESTBOOK</text>
  <text x="${W - PAD}" y="40" text-anchor="end" font-size="12" fill="${c.faint}">${n === 0 ? "还没有留言" : n + " 条留言"}</text>
  <line x1="${PAD}" y1="56" x2="${W - PAD}" y2="56" stroke="${c.rule}"/>`;

  let body = "";
  if (n === 0) {
    body = `
  <text x="${W / 2}" y="96" text-anchor="middle" font-size="14" fill="${c.muted}">还没有人留言。</text>
  <text x="${W / 2}" y="122" text-anchor="middle" font-size="13" fill="${c.faint}">点上面的卡片，写下第一条 —— 三十字以内最好。</text>`;
  } else {
    issues.forEach((it, i) => {
      const y = 56 + i * 76;
      const col = PASTEL[i % PASTEL.length];
      const who = it.author?.login || "someone";
      const initial = esc([...who][0].toUpperCase());
      const date = String(it.createdAt || "").slice(0, 10);
      const msg = clean(it.body) || "（没有正文）";
      const lines = wrap(msg, 940, 2);
      body += `
  <circle cx="${PAD + 16}" cy="${y + 30}" r="16" fill="${col}" fill-opacity="${c.av}" stroke="${col}" stroke-opacity="0.55"/>
  <text x="${PAD + 16}" y="${y + 35}" text-anchor="middle" font-size="14" font-weight="700" fill="${c.avt || col}" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace">${initial}</text>
  <text x="${PAD + 44}" y="${y + 26}" font-size="13" font-weight="700" fill="${c.ink}" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace">@${esc(who)}</text>
  <text x="${W - PAD}" y="${y + 26}" text-anchor="end" font-size="11" fill="${c.faint}">${esc(date)}</text>`;
      lines.forEach((ln, k) => {
        body += `
  <text x="${PAD + 44}" y="${y + 46 + k * 18}" font-size="12.5" fill="${c.muted}">${esc(ln)}</text>`;
      });
      if (i < n - 1) body += `
  <line x1="${PAD}" y1="${y + 76}" x2="${W - PAD}" y2="${y + 76}" stroke="${c.rule}"/>`;
    });
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="留言板">
  <g font-family="ui-sans-serif,-apple-system,'Segoe UI',Inter,Helvetica,Arial,sans-serif">${head}${body}
  </g>
</svg>
`;
}

let issues = [];
try {
  const raw = JSON.parse(readFileSync(SRC, "utf8"));
  issues = raw
    .filter((i) => i && (i.state ? i.state === "OPEN" || i.state === "open" : true))
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
    .slice(0, MAX);
} catch {
  issues = [];
}

writeFileSync(join(ROOT, "assets/guestbook-board-dark.svg"), build(issues, false));
writeFileSync(join(ROOT, "assets/guestbook-board-light.svg"), build(issues, true));
console.log("guestbook board rendered:", issues.length, "entries");
