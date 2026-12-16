function buildDone(D) {
  const cat = D.catalog || {};
  const weapons = cat.weapons || [];
  const enemies = cat.enemies || [];
  const quests = cat.quests || [];
  const skills = cat.skills || [];
  const shopItems = cat.shopItems || [];
  const vfxCount = (D.media || []).filter((m) => m.path.startsWith("assets/vfx/")).length || 10;
  return [
    { icon: "🗺️", title: "Dunia & Map", unit: "zona", count: 12, items: [
      "The Prairie multi-elevasi + Havenbrook Village 2-tier",
      "The Forest 10x sebagai hub (Prairie, Big Bay, Desert, South Frontier)",
      "Big Bay & Dojo's Approach (Terrain Water, tekstur)",
      "The Mountain 368 stud, 5 jalur pendakian, Mountain Outpost",
      "Dead Man's Grotto, Bandit Mine & King's Den + Cold Trail cliff",
      "Lighting & color grading per zona, fix Z-fighting",
    ]},
    { icon: "⚔️", title: "Combat & Senjata", unit: "senjata", count: weapons.length || 4, items: [
      "CombatService + DamageService server-authoritative",
      ...(weapons.length ? [`Katalog: ${weapons.join(", ")}`] : ["Old Sword, Wooden Dagger, Copper Sword, Magic Branch"]),
      "Parry recoil, poise stagger & sizeClass (Small/Medium/Big)",
      "Unparryable Red Eye Flare & 4-pt Heavy Flash",
    ]},
    { icon: "👹", title: "Musuh & AI", unit: "musuh", count: enemies.length || 3, items: [
      ...(enemies.length ? enemies.map((e) => `${e} aktif di EnemyConfig`) : ["Thief", "Armored Thief", "Prairie Slime"]),
      "AI ambush, burrowing Mossbud, & combo Living Rock",
    ]},
    { icon: "🖌️", title: "UI hand-drawn", unit: "layar", count: 10, items: [
      "Main Menu gaya Persona + 5 slot save",
      "HUD gameplay, Hotbar, Status, Cooldown, Quest Banner",
      "Bag (Materials/Key Items) + Backpack senjata (E) + tooltip",
      "Book UI 5 tab + Bestiary 3D ViewportFrame",
      "Character Customizer, NPC Dialogue camera & Ink Admin Panel",
      "Tema ink 9-slice + font Bodoni + HUD Size 75%–140%",
    ]},
    { icon: "🕺", title: "Animasi R6", unit: "set clip", count: 3, items: [
      "Locomotion R6 (walk/sprint) & upright unarmed Idle",
      "Combo Old Sword & gerak musuh R6",
      "Minum potion, makan apple & idle 60 dtk duduk",
    ]},
    { icon: "✨", title: "VFX & Audio", unit: "tekstur", count: vfxCount, items: [
      `${vfxCount} tekstur PNG menggantikan neon cube/sphere`,
      "Pooling, catch-up hit-stop, camera shake & blizzard",
      "Sistem Audio 2-layer zona & pooled Combat/UI SFX",
    ]},
    { icon: "📜", title: "NPC & Quest", unit: "quest", count: quests.length || 2, items: [
      "Elder-ton (Classic Skeleton R6) + cutscene interaktif",
      ...(quests.length ? [`Quest aktif: ${quests.join(", ")}`] : ["Captain Bram: Bandit Trouble & Meadow Bounty"]),
      "Dialog NPC Mountain Outpost & portrait camera",
    ]},
    { icon: "💾", title: "Sistem inti", unit: "skill", count: skills.length || 8, items: [
      "PlayerData: 5 slot, session lease 90 dtk, autosave",
      `Economy, Shop (${shopItems.length || 12} item), Bank, Cabinet`,
      `Progression + ${skills.length || 8} skill (Base/Aced) + Mining & TreeGathering`,
      "Fast travel: 4 bed + 6 mirror",
    ]},
    { icon: "🛠️", title: "Tooling", unit: "tool", count: 1, items: [
      "rojo-sync (GUI + CLI) untuk Rojo 7.7.1",
      "WORKFLOW.md & SYNC_GUIDE.md untuk 2 developer",
      "AGENTS.md + prompt-timeline.jsonl live tracker",
    ]},
  ];
}

function buildRoadmap(D) {
  const cat = D.catalog || {};
  const active = new Set((cat.enemies || []).map((e) => e.toLowerCase().replace(/\s+/g, "_")));
  const planned = (cat.plannedEnemies || []).filter((e) => !active.has(e.toLowerCase()) && e !== "Thief" && e !== "ArmoredThief");
  const pendingBranches = Object.keys(D.pending || {});
  const items = [];
  if (pendingBranches.length) {
    items.push([`Merge branch: ${pendingBranches.join(", ")}`, `${pendingBranches.length} branch fitur masih punya commit yang belum masuk main.`]);
  }
  if (planned.length) {
    items.push([`Musuh terencana: ${planned.join(", ")}`, "Terdeteksi otomatis dari plannedEnemies di WorldZones.luau."]);
  }
  items.push(
    ["Teknik senjata", "Ground Slam / Air Stomp disiapkan untuk weapon technique."],
    ["Isi zona Desert of Foreboding Terror & Bjorn Cave", "Zona dan mirror Desert Gate sudah ada, belum ada builder khusus."],
    [`Tambah quest (saat ini ${(cat.quests || []).length || 2} quest)`, "Terdeteksi otomatis dari QuestDefs.luau."],
  );
  return items;
}

const TAGS = [
  ["Dunia", /world|map|zona|forest|prairie|mountain|cave|grotto|bay|tebing|gua|mine|terrain|lighting/i],
  ["UI", /\bui\b|hud|menu|hotbar|banner|backpack|bag|customizer|tooltip/i],
  ["Combat", /combat|hitstun|stagger|parry|heavy|sword|dagger|weapon/i],
  ["Musuh/AI", /enem|\bai\b|thief|slime|mossbud|rock|pebble|brute/i],
  ["Animasi", /anim|R6|idle|locomotion/i],
  ["VFX", /vfx|glint|camera shake/i],
  ["Audio", /audio|sfx|music|ambience|sound/i],
  ["Quest/NPC", /quest|npc|elder|bram|dialog|cutscene/i],
  ["Tooling", /AGENTS|WORKFLOW|README|rojo|Initial/i],
];

const $ = (s) => document.querySelector(s);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const tagsOf = (m) => TAGS.filter(([, re]) => re.test(m)).map(([t]) => t);
const fmtDate = (d) => new Date(d + "T00:00").toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
const fmtExact = (c) => c.ts
  ? new Date(c.ts).toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
  : fmtDate(c.date);
function timeAgo(ts) {
  if (!ts) return "";
  const sec = Math.max(0, Math.floor((Date.now() - new Date(ts).getTime()) / 1000));
  if (sec < 60) return "baru saja";
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min} menit lalu`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} jam lalu`;
  const day = Math.floor(hr / 24);
  if (day < 30) return `${day} hari lalu`;
  const mo = Math.floor(day / 30);
  return `${mo} bulan lalu`;
}

function render(D) {
const wip = new Set(Object.values(D.pending || {}).flat());
const commits = D.commits.filter((c) => !c.msg.startsWith("Merge"));
const authors = [...new Set(D.commits.map((c) => c.author))];

// Hero
const days = new Set(D.commits.map((c) => c.date)).size;
$("#stats").innerHTML = [
  [commits.length, "commit"],
  [D.loc.toLocaleString("id-ID"), "baris Luau"],
  [D.luauFiles, "file script"],
  [D.branches.length, "branch"],
  [days, "hari aktif"],
  [authors.length, "kontributor"],
].map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");
const latest = D.commits[0];
renderContrib(commits, latest ? latest.date : "");
$("#meta").innerHTML = `Commit terakhir <strong class="ago" data-ts="${latest.ts || ""}" title="${esc(fmtExact(latest))}">${timeAgo(latest.ts) || fmtDate(latest.date)}</strong> (${esc(fmtExact(latest))}) · data diambil ${esc(D.generated)}`;
$("#repoLink").href = D.repo;
$("#repoLink").textContent = D.repo.replace("https://", "");

// Pending
const byHash = Object.fromEntries(D.commits.map((c) => [c.hash, c]));
const pendingHtml = Object.entries(D.pending || {}).map(([branch, hashes]) => {
  const list = hashes.map((h) => byHash[h]).filter(Boolean).filter((c) => !c.msg.startsWith("Merge"));
  const tagCount = {};
  list.forEach((c) => tagsOf(c.msg).forEach((t) => (tagCount[t] = (tagCount[t] || 0) + 1)));
  const who = [...new Set(list.map((c) => c.author))].join(", ");
  const add = list.reduce((s, c) => s + c.add, 0);
  return `<article class="branch">
    <header><span class="pulse"></span><h3>${esc(branch)}</h3>
      <span class="chip hot">${list.length} commit belum merge</span>
      <span class="chip">oleh ${esc(who)}</span><span class="chip">+${add.toLocaleString("id-ID")} baris</span>
      <span class="chip">terakhir <span class="ago" data-ts="${list[0].ts || ""}" title="${esc(fmtExact(list[0]))}">${timeAgo(list[0].ts) || fmtDate(list[0].date)}</span></span></header>
    <div class="chips">${Object.entries(tagCount).sort((a, b) => b[1] - a[1]).map(([t, n]) => `<span class="chip">${t} · ${n}</span>`).join("")}</div>
    <ul>${list.map((c) => `<li class="clickable" data-hash="${c.hash}">${esc(c.msg)}</li>`).join("")}</ul>
  </article>`;
}).join("");
$("#pending").innerHTML = pendingHtml || `<p class="empty">Semua branch sudah di-merge ke main.</p>`;
$("#pending").querySelectorAll("li[data-hash]").forEach((el) => (el.onclick = () => openCommitModal(el.dataset.hash)));

// Done
$("#doneGrid").innerHTML = buildDone(D).map((d) => `<article class="card">
  <div class="count">${d.count}<small>${d.unit}</small></div>
  <div class="icon">${d.icon}</div><h3>${d.title}</h3>
  <ul>${d.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></article>`).join("");

// Media gallery
renderMedia(D);

// Roadmap
$("#roadmap").innerHTML = buildRoadmap(D).map(([t, s]) => `<li><div><b>${esc(t)}</b><span>${esc(s)}</span></div></li>`).join("");

// Activity
const perDay = {};
commits.forEach((c) => (perDay[c.date] = (perDay[c.date] || 0) + 1));
const dayKeys = Object.keys(perDay).sort();
const max = Math.max(...Object.values(perDay));
$("#bars").innerHTML = dayKeys.map((d) => `<div class="bar" title="${d}: ${perDay[d]} commit">
  <em>${perDay[d]}</em><i style="height:${(perDay[d] / max) * 80}%"></i><small>${d.slice(8)}/${d.slice(5, 7)}</small></div>`).join("");

const perAuthor = authors.map((a) => {
  const cs = commits.filter((c) => c.author === a);
  return { a, n: cs.length, add: cs.reduce((s, c) => s + c.add, 0) };
}).sort((x, y) => y.n - x.n);
$("#authors").innerHTML = perAuthor.map((p) => `<div class="author">
  <div><span>${esc(p.a)}</span><span>${p.n} commit · +${p.add.toLocaleString("id-ID")}</span></div>
  <div class="track"><i style="width:${(p.n / perAuthor[0].n) * 100}%"></i></div></div>`).join("");

// Prompt Timeline
renderPrompts(D);

// Timeline
const keepA = $("#fAuthor").value, keepT = $("#fTag").value;
$("#fAuthor").innerHTML = `<option value="">Semua kontributor</option>` + authors.map((a) => `<option>${esc(a)}</option>`).join("");
$("#fTag").innerHTML = `<option value="">Semua kategori</option>` + TAGS.map(([t]) => `<option>${t}</option>`).join("");
$("#fAuthor").value = keepA; $("#fTag").value = keepT;

function renderLog() {
  const q = $("#q").value.toLowerCase(), fa = $("#fAuthor").value, ft = $("#fTag").value;
  const list = commits.filter((c) =>
    (!q || c.msg.toLowerCase().includes(q)) && (!fa || c.author === fa) && (!ft || tagsOf(c.msg).includes(ft)));
  const groups = {};
  list.forEach((c) => (groups[c.date] ||= []).push(c));
  $("#log").innerHTML = Object.entries(groups).map(([d, cs]) => `<div class="day" data-day="${d}"><time>${fmtDate(d)}</time><div>
    ${cs.map((c) => `<div class="entry ${wip.has(c.hash) ? "wip" : ""}">
      <div class="msg" data-hash="${c.hash}" title="Klik untuk lihat file yang berubah">${esc(c.msg)}</div>
      <div class="sub"><a href="${D.repo}/commit/${c.hash}" target="_blank" rel="noopener">${c.hash}</a>
        <span>${esc(c.author)}</span>
        ${c.ts ? `<span class="ago" data-ts="${c.ts}" title="${esc(fmtExact(c))}">${timeAgo(c.ts)}</span>` : ""}
        <span class="add">+${c.add}</span><span class="del">−${c.del}</span>
        ${tagsOf(c.msg).map((t) => `<span class="tag">#${t}</span>`).join("")}
        ${wip.has(c.hash) ? `<span class="del">● belum merge</span>` : ""}
        ${isNew.has(c.hash) ? `<span class="new">BARU</span>` : ""}</div></div>`).join("")}
  </div></div>`).join("") || `<p class="empty">Tidak ada commit yang cocok.</p>`;
}
["#q", "#fAuthor", "#fTag"].forEach((s) => ($(s).oninput = renderLog));
renderLog();
$("#log").onclick = (e) => {
  const m = e.target.closest(".msg[data-hash]");
  if (m) openCommitModal(m.dataset.hash);
};
}

// New-commit notifications
const seen = new Set(window.REPO_DATA.commits.map((c) => c.hash));
const isNew = new Set();
const promptKey = (p) => `${p.ts || ""}|${p.prompt || ""}`;
const seenPrompts = new Set((window.REPO_DATA.prompts || []).map(promptKey));
const isNewPrompt = new Set();
const baseTitle = document.title;
let unread = 0;

const SOUNDS = {
  "Konfirmasi 2": "confirmation_002.ogg",
  "Konfirmasi 1": "confirmation_001.ogg",
  "Konfirmasi 4": "confirmation_004.ogg",
  "Bong": "bong_001.ogg",
  "Kaca": "glass_002.ogg",
  "Petik": "pluck_001.ogg",
  "Tanya": "question_001.ogg",
  "Muncul": "maximize_006.ogg",
};
const pref = { sound: localStorage.getItem("rolnuk.sound") || "confirmation_002.ogg", muted: localStorage.getItem("rolnuk.muted") === "1" };
let audioUnlocked = false;

function chime() {
  if (pref.muted) return;
  const a = new Audio("sounds/" + pref.sound);
  a.volume = 0.8;
  a.play().then(() => (audioUnlocked = true)).catch(() => {
    // Browser blocks sound until the user interacts with the page once.
    $("#soundBtn").classList.add("blink");
  });
}

function setupSoundUI() {
  const sel = $("#soundSel"), btn = $("#soundBtn");
  sel.innerHTML = Object.entries(SOUNDS).map(([n, f]) => `<option value="${f}">${n}</option>`).join("");
  sel.value = pref.sound;
  const paint = () => (btn.textContent = pref.muted ? "🔕" : "🔔");
  paint();
  sel.onchange = () => { pref.sound = sel.value; localStorage.setItem("rolnuk.sound", sel.value); pref.muted = false; localStorage.setItem("rolnuk.muted", "0"); paint(); chime(); };
  btn.onclick = () => {
    btn.classList.remove("blink");
    pref.muted = audioUnlocked ? !pref.muted : false;
    localStorage.setItem("rolnuk.muted", pref.muted ? "1" : "0");
    paint(); chime();
  };
  $("#soundTest").onclick = () => notify([{ hash: "test", author: "Tes", msg: "Ini contoh notifikasi commit baru" }], true);
}
setupSoundUI();

function notify(fresh, test = false) {
  if (!test) { unread += fresh.length; document.title = `(${unread}) ${baseTitle}`; }
  chime();
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `<b>🔔 ${fresh.length} commit baru</b>
    ${fresh.slice(0, 4).map((c) => `<p><span>${esc(c.author)}</span> ${esc(c.msg)}</p>`).join("")}
    ${fresh.length > 4 ? `<p class="more">+${fresh.length - 4} lainnya</p>` : ""}
    <a href="#timeline">Lihat timeline →</a>`;
  t.onclick = () => t.remove();
  $("#toasts").prepend(t);
  setTimeout(() => t.classList.add("out"), 15000);
  setTimeout(() => t.remove(), 15600);
}
window.addEventListener("focus", () => { unread = 0; document.title = baseTitle; });


// ---------------------------------------------------------------------------
// Media gallery (loaded live from raw.githubusercontent.com)
// ---------------------------------------------------------------------------
const IMG_RE = /\.(png|jpe?g|webp|gif|svg)$/i;
const mediaUI = { cat: "Semua", bg: "checker" };

function mediaCat(path) {
  const parts = path.split("/");
  if (parts.length >= 2 && parts[0] === "assets") return parts[1].toUpperCase();
  return parts.length >= 2 ? parts[0].toUpperCase() : "LAINNYA";
}

function rawUrl(m) {
  return `https://raw.githubusercontent.com/${OWNER_REPO}/${encodeURIComponent(m.branch)}/${m.path}`;
}

function renderMedia(D) {
  const items = D.media || [];
  const counts = { Semua: items.length };
  let wipCount = 0;
  items.forEach((m) => {
    const c = mediaCat(m.path);
    counts[c] = (counts[c] || 0) + 1;
    if (m.wip) wipCount++;
  });
  if (wipCount) counts["WIP"] = wipCount;

  $("#mediaCats").innerHTML = Object.entries(counts)
    .map(([k, n]) => `<button data-cat="${esc(k)}" class="${mediaUI.cat === k ? "on" : ""}">${esc(k)} (${n})</button>`)
    .join("");
  $("#mediaCats").querySelectorAll("button").forEach((b) => {
    b.onclick = () => { mediaUI.cat = b.dataset.cat; renderMedia(D); };
  });

  const q = ($("#mediaSearch").value || "").toLowerCase();
  const filtered = items.filter((m) => {
    if (mediaUI.cat === "WIP" && !m.wip) return false;
    if (mediaUI.cat !== "Semua" && mediaUI.cat !== "WIP" && mediaCat(m.path) !== mediaUI.cat) return false;
    return !q || m.path.toLowerCase().includes(q);
  });

  $("#mediaGrid").innerHTML = filtered.map((m) => {
    const name = m.path.split("/").pop();
    const url = rawUrl(m);
    return `<article class="mcard" data-path="${esc(m.path)}" data-branch="${esc(m.branch)}">
      <div class="thumb">
        <img loading="lazy" src="${url}" alt="${esc(name)}">
        ${m.wip ? `<span class="wip-tag">WIP</span>` : ""}
      </div>
      <div class="meta-m">
        <b title="${esc(name)}">${esc(name)}</b>
        <span>${esc(mediaCat(m.path))} · ${esc(m.branch)}</span>
      </div>
    </article>`;
  }).join("") || `<p class="empty">Tidak ada gambar yang cocok.</p>`;

  $("#mediaGrid").querySelectorAll(".mcard").forEach((card) => {
    card.onclick = () => {
      const m = items.find((x) => x.path === card.dataset.path && x.branch === card.dataset.branch);
      if (!m) return;
      $("#lbImg").src = rawUrl(m);
      $("#lbName").textContent = m.path.split("/").pop();
      $("#lbPath").textContent = `${m.path}  ·  branch ${m.branch}${m.wip ? " (belum merge)" : ""}`;
      $("#lbLink").href = `${D.repo}/blob/${encodeURIComponent(m.branch)}/${m.path}`;
      $("#lightbox").hidden = false;
    };
  });
}

$("#mediaSearch").oninput = () => renderMedia(STATE);
document.querySelectorAll(".bg-switch button").forEach((b) => {
  b.onclick = () => {
    mediaUI.bg = b.dataset.bg;
    document.querySelectorAll(".bg-switch button").forEach((x) => x.classList.toggle("on", x === b));
    $("#mediaGrid").className = "media-grid bg-" + mediaUI.bg;
    $("#lbStage").className = "lb-stage bg-" + mediaUI.bg;
  };
});
$("#lbClose").onclick = () => ($("#lightbox").hidden = true);
$("#lightbox").onclick = (e) => { if (e.target.id === "lightbox") $("#lightbox").hidden = true; };
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { $("#lightbox").hidden = true; $("#commitModal").hidden = true; } });

async function syncMedia(pendingBranches) {
  const map = new Map();
  let luauCount = 0;
  const scan = async (branch, wip) => {
    const t = await gh(`/git/trees/${encodeURIComponent(branch)}?recursive=1`);
    (t.tree || []).forEach((n) => {
      if (n.type !== "blob") return;
      if (branch === "main" && n.path.endsWith(".luau")) luauCount++;
      if (IMG_RE.test(n.path) && !map.has(n.path)) {
        map.set(n.path, { path: n.path, branch, wip });
      }
    });
  };
  try {
    await scan("main", false);
    for (const b of pendingBranches) await scan(b, true);
    STATE.media = [...map.values()];
    if (luauCount > 0) STATE.luauFiles = luauCount;
  } catch {}
}

// ---------------------------------------------------------------------------
// Live Luau Catalog & Planned Enemies Parser + Commit Detail Modal
// ---------------------------------------------------------------------------
function parseLuauField(text, field) {
  const re = new RegExp(`^\\s*${field}\\s*=\\s*"([^"]+)"`, "gm");
  return [...text.matchAll(re)].map((m) => m[1]);
}

function parsePlannedEnemies(text) {
  const set = new Set();
  for (const m of text.matchAll(/plannedEnemies\s*=\s*\{([^}]+)\}/g)) {
    for (const s of m[1].matchAll(/"([^"]+)"/g)) set.add(s[1]);
  }
  return [...set];
}

async function syncCatalogs() {
  const load = async (file) => {
    try {
      const r = await gh(`/contents/src/shared/${file}?ref=main`);
      return r && r.content ? decodeBase64Utf8(r.content) : "";
    } catch { return ""; }
  };
  const [wc, ec, qd, sc, sh, wz] = await Promise.all([
    load("WeaponCatalog.luau"), load("EnemyConfig.luau"), load("QuestDefs.luau"),
    load("SkillCatalog.luau"), load("ShopCatalog.luau"), load("WorldZones.luau"),
  ]);
  if (!wc && !ec && !qd) return;
  STATE.catalog = {
    weapons: parseLuauField(wc, "displayName"),
    enemies: parseLuauField(ec, "displayName"),
    quests: parseLuauField(qd, "title"),
    skills: parseLuauField(sc, "name"),
    shopItems: parseLuauField(sh, "name"),
    plannedEnemies: parsePlannedEnemies(wz),
  };
}

const commitCache = new Map();
$("#cmClose").onclick = () => ($("#commitModal").hidden = true);
$("#commitModal").onclick = (e) => { if (e.target.id === "commitModal") $("#commitModal").hidden = true; };

async function openCommitModal(hash) {
  const c = STATE.commits.find((x) => x.hash === hash);
  $("#cmMsg").textContent = c ? c.msg : hash;
  $("#cmMeta").innerHTML = c
    ? `<span>${esc(c.author)}</span><span>${esc(fmtExact(c))}</span><span>${hash}</span>`
    : `<span>${esc(hash)}</span>`;
  $("#cmLink").href = `${STATE.repo}/commit/${hash}`;
  $("#cmStats").textContent = "Memuat daftar file dari GitHub…";
  $("#cmFiles").innerHTML = `<p class="empty">Mengambil detail commit…</p>`;
  $("#commitModal").hidden = false;
  try {
    let data = commitCache.get(hash);
    if (!data) {
      data = await gh("/commits/" + hash);
      commitCache.set(hash, data);
    }
    const files = data.files || [];
    const st = data.stats || { additions: 0, deletions: 0 };
    $("#cmStats").textContent = `${files.length} file berubah · +${st.additions} −${st.deletions}`;
    $("#cmFiles").innerHTML = files.map((f) => `<div class="cm-file">
      <span>${esc(f.filename)}</span>
      <span class="cm-stat"><span class="cm-badge ${esc(f.status)}">${esc(f.status)}</span><span class="add">+${f.additions}</span><span class="del">−${f.deletions}</span></span>
    </div>`).join("") || `<p class="empty">Tidak ada perubahan file.</p>`;
  } catch (e) {
    $("#cmStats").textContent = e.message;
    $("#cmFiles").innerHTML = `<p class="empty">Gagal memuat file (${esc(e.message)}). Buka langsung di GitHub.</p>`;
  }
}

// ---------------------------------------------------------------------------
// GitHub-style Contribution Heatmap (from project creation date up to today)
// ---------------------------------------------------------------------------
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parseUtcIso(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

let contribAuthor = "";

function renderContrib(allCommits, latestDate) {
  const allAuthors = [...new Set(allCommits.map((c) => c.author))];
  const filtered = contribAuthor ? allCommits.filter((c) => c.author === contribAuthor) : allCommits;

  const counts = {};
  const dates = [];
  allCommits.forEach((c) => { if (c.date) dates.push(c.date); });
  filtered.forEach((c) => { if (c.date) counts[c.date] = (counts[c.date] || 0) + 1; });
  dates.sort();

  const now = new Date();
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const firstIso = dates[0] || todayIso;
  const endIso = latestDate && latestDate > todayIso ? latestDate : todayIso;

  const first = parseUtcIso(firstIso);
  const end = parseUtcIso(endIso);
  const start = new Date(first);
  start.setUTCDate(start.getUTCDate() - first.getUTCDay()); // Sunday of creation week

  const totalCols = Math.max(1, Math.floor((end - start) / 86400000 / 7) + 1);
  const totalDays = Math.max(1, Math.floor((end - first) / 86400000) + 1);
  const cellPx = totalCols <= 12 ? 18 : totalCols <= 26 ? 16 : 14;

  let maxDay = 1;
  let busiest = { iso: firstIso, n: 0 };
  let totalAll = 0;
  let activeDays = 0;
  let curStreak = 0;
  let bestStreak = 0;
  let last7 = 0;
  let prev7 = 0;
  const cells = [];
  const monthLabels = [];
  let lastLabelCol = -10;
  const cur = new Date(start);

  for (let col = 0; col < totalCols; col++) {
    let colMonthLabel = null;
    for (let row = 0; row < 7; row++) {
      const iso = cur.toISOString().slice(0, 10);
      const outOfRange = cur < first || cur > end;
      if (col === 0 && row === 0) colMonthLabel = MONTHS_SHORT[cur.getUTCMonth()] + (totalCols <= 12 ? " " + cur.getUTCFullYear() : "");
      if (cur.getUTCDate() === 1) colMonthLabel = MONTHS_SHORT[cur.getUTCMonth()];
      const n = outOfRange ? 0 : (counts[iso] || 0);
      if (!outOfRange) {
        totalAll += n;
        if (n > 0) { activeDays++; curStreak++; if (curStreak > bestStreak) bestStreak = curStreak; }
        else curStreak = 0;
        if (n > maxDay) maxDay = n;
        if (n > busiest.n) busiest = { iso, n };
        const ageDays = Math.floor((end - cur) / 86400000);
        if (ageDays >= 0 && ageDays < 7) last7 += n;
        else if (ageDays >= 7 && ageDays < 14) prev7 += n;
      }
      cells.push({ iso, n, pad: outOfRange });
      cur.setUTCDate(cur.getUTCDate() + 1);
    }
    if (colMonthLabel && col - lastLabelCol >= 2) {
      monthLabels.push({ col, label: colMonthLabel });
      lastLabelCol = col;
    }
  }

  const levelOf = (n) => (n <= 0 ? "" : "lv" + Math.min(4, Math.ceil((n / maxDay) * 4)));
  const monthsHtml = monthLabels
    .map((m) => `<span style="grid-column:${m.col + 1}">${m.label}</span>`)
    .join("");
  const gridHtml = cells.map((c) => {
    if (c.pad) return `<div class="c-cell pad"></div>`;
    const tip = c.n ? `${c.n} commit pada ${fmtDate(c.iso)}` : `Belum ada commit pada ${fmtDate(c.iso)}`;
    return `<div class="c-cell ${levelOf(c.n)}" data-date="${c.iso}" data-n="${c.n}" title="${esc(tip)}"></div>`;
  }).join("");

  const paceDiff = last7 - prev7;
  const paceLabel = prev7 ? `${last7} vs ${prev7} (${paceDiff >= 0 ? "+" : ""}${paceDiff})` : `${last7} commit`;
  const factsHtml = totalCols < 26 ? `
    <div class="contrib-facts">
      <div><span>Mulai project</span><b>${fmtDate(firstIso)}</b></div>
      <div><span>Hari aktif</span><b>${activeDays} / ${totalDays} hari</b></div>
      <div><span>Streak terbaik</span><b>${bestStreak} hari berturut</b></div>
      <div><span>7 hari terakhir</span><b>${paceLabel}</b></div>
      <div><span>Hari tersibuk</span><b>${busiest.n ? `${fmtDate(busiest.iso)} (${busiest.n})` : "—"}</b></div>
    </div>` : "";

  const authorPills = [`<button data-a="" class="${!contribAuthor ? "on" : ""}">Semua</button>`,
    ...allAuthors.map((a) => `<button data-a="${esc(a)}" class="${contribAuthor === a ? "on" : ""}">${esc(a)}</button>`)].join("");

  $("#contribBox").innerHTML = `
    <div class="contrib-head">
      <span class="chip">${totalAll.toLocaleString("id-ID")} kontribusi${contribAuthor ? " · " + esc(contribAuthor) : ""}</span>
      <div class="contrib-authors">${authorPills}</div>
    </div>
    <div class="contrib-top" style="--cell:${cellPx}px">
      <div class="contrib-scroll" id="contribScroll">
        <div class="contrib-inner">
          <div class="contrib-months">${monthsHtml}</div>
          <div class="contrib-body">
            <div class="contrib-days">
              <span></span><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span>
            </div>
            <div class="contrib-grid">${gridHtml}</div>
          </div>
        </div>
      </div>
      ${factsHtml}
    </div>
    <div class="contrib-foot">
      <span id="contribInfo">${totalAll.toLocaleString("id-ID")} kontribusi sejak ${fmtDate(firstIso)} sampai sekarang</span>
      <span class="contrib-legend">Less <i class="lv0"></i><i class="lv1"></i><i class="lv2"></i><i class="lv3"></i><i class="lv4"></i> More</span>
    </div>`;

  const scroller = $("#contribScroll");
  if (scroller && scroller.scrollWidth > scroller.clientWidth + 4) {
    scroller.scrollLeft = scroller.scrollWidth;
  }

  $("#contribBox").querySelectorAll(".contrib-authors button").forEach((b) => {
    b.onclick = () => { contribAuthor = b.dataset.a; renderContrib(allCommits, latestDate); };
  });

  $("#contribBox").querySelectorAll(".c-cell[data-date]").forEach((el) => {
    el.onclick = () => {
      const n = +el.dataset.n;
      const iso = el.dataset.date;
      $("#contribInfo").textContent = n
        ? `${n} commit pada ${fmtDate(iso)}`
        : `Belum ada commit pada ${fmtDate(iso)}`;
      if (n > 0) {
        const target = document.querySelector(`.day[data-day="${iso}"]`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
  });
}

// ---------------------------------------------------------------------------
// Prompt Timeline (reads prompt-timeline.jsonl live from main & feature branches)
// ---------------------------------------------------------------------------
function renderPrompts(D) {
  const list = D.prompts || [];
  const pAuthors = [...new Set(list.map((p) => p.author).filter(Boolean))];
  const pTags = [...new Set(list.flatMap((p) => p.tags || []).filter(Boolean))];
  const keepA = $("#pAuthor").value, keepT = $("#pTag").value;
  $("#pAuthor").innerHTML = `<option value="">Semua developer</option>` + pAuthors.map((a) => `<option>${esc(a)}</option>`).join("");
  $("#pTag").innerHTML = `<option value="">Semua kategori</option>` + pTags.map((t) => `<option>${esc(t)}</option>`).join("");
  $("#pAuthor").value = keepA; $("#pTag").value = keepT;

  function paint() {
    const q = ($("#pq").value || "").toLowerCase(), fa = $("#pAuthor").value, ft = $("#pTag").value;
    const filtered = list.filter((p) =>
      (!q || (p.prompt || "").toLowerCase().includes(q) || (p.summary || "").toLowerCase().includes(q)) &&
      (!fa || p.author === fa) &&
      (!ft || (p.tags || []).includes(ft)));
    if (!filtered.length) {
      $("#promptLog").innerHTML = `<p class="empty">${list.length ? "Tidak ada prompt yang cocok." : "Belum ada catatan prompt di prompt-timeline.jsonl."}</p>`;
      return;
    }
    const groups = {};
    filtered.forEach((p) => {
      const d = p.date || (p.ts || "").slice(0, 10) || "Tanpa tanggal";
      (groups[d] ||= []).push(p);
    });
    $("#promptLog").innerHTML = Object.entries(groups).map(([d, ps]) => `<div class="day"><time>${d.length === 10 ? fmtDate(d) : esc(d)}</time><div>
      ${ps.map((p) => {
        const key = promptKey(p);
        return `<article class="pentry ${p.wip ? "wip" : ""}">
          <p class="pquote">${esc(p.prompt || "")}</p>
          ${p.summary ? `<p class="psum"><b>HASIL</b>${esc(p.summary)}</p>` : ""}
          <div class="sub">
            <span>${esc(p.author || "Unknown")}</span>
            ${p.ts ? `<span class="ago" data-ts="${esc(p.ts)}" title="${esc(fmtExact(p))}">${timeAgo(p.ts)}</span>` : ""}
            ${p.branch ? `<span class="pbranch">${esc(p.branch)}</span>` : ""}
            ${(p.tags || []).map((t) => `<span class="tag">#${esc(t)}</span>`).join("")}
            ${p.wip ? `<span class="del">● belum merge</span>` : ""}
            ${isNewPrompt.has(key) ? `<span class="new">BARU</span>` : ""}
          </div>
        </article>`;
      }).join("")}
    </div></div>`).join("");
  }
  ["#pq", "#pAuthor", "#pTag"].forEach((s) => ($(s).oninput = paint));
  paint();
}

function decodeBase64Utf8(b64) {
  const bin = atob(b64.replace(/\s/g, ""));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

async function syncPrompts(pendingBranches) {
  const map = new Map();
  const loadBranch = async (branch, wip) => {
    try {
      const res = await gh(`/contents/prompt-timeline.jsonl?ref=${encodeURIComponent(branch)}`);
      if (!res || !res.content) return;
      const text = decodeBase64Utf8(res.content);
      text.split(/\r?\n/).forEach((line) => {
        const t = line.trim();
        if (!t) return;
        try {
          const obj = JSON.parse(t);
          const item = {
            ts: String(obj.ts || ""),
            date: String(obj.ts || "").slice(0, 10),
            author: String(obj.author || ""),
            branch: String(obj.branch || branch),
            prompt: String(obj.prompt || ""),
            summary: String(obj.summary || ""),
            tags: Array.isArray(obj.tags) ? obj.tags.map(String) : [],
            wip,
          };
          const key = promptKey(item);
          if (!map.has(key)) map.set(key, item);
        } catch {}
      });
    } catch {}
  };
  await loadBranch("main", false);
  for (const b of pendingBranches) await loadBranch(b, true);
  if (!map.size) return;
  const list = [...map.values()].sort((a, b) => (b.ts || "").localeCompare(a.ts || ""));
  list.forEach((p) => {
    const k = promptKey(p);
    if (!seenPrompts.has(k)) { seenPrompts.add(k); isNewPrompt.add(k); }
  });
  STATE.prompts = list;
}

// ---------------------------------------------------------------------------
// LIVE: poll the GitHub API directly from the browser.
// data.js is only the starting snapshot (and the source of the Luau line count).
// ---------------------------------------------------------------------------
const OWNER_REPO = "Aldebaran-Alif/game-rolnuk";
const API = "https://api.github.com/repos/" + OWNER_REPO;
const STATE = structuredClone(window.REPO_DATA);
const live = { token: localStorage.getItem("rolnuk.token") || "", remaining: null, reset: 0, lastOk: 0, lastErr: "", timer: 0, busy: false };

function mergeCommits(list) {
  const known = new Set(STATE.commits.map((c) => c.hash));
  const fresh = list.filter((c) => !known.has(c.hash));
  if (!fresh.length) return [];
  STATE.commits = [...fresh, ...STATE.commits].sort((a, b) => (b.ts || b.date + "T00:00").localeCompare(a.ts || a.date + "T00:00"));
  const notSeen = fresh.filter((c) => !seen.has(c.hash));
  notSeen.forEach((c) => { seen.add(c.hash); isNew.add(c.hash); });
  return notSeen;
}

async function gh(path) {
  const headers = { Accept: "application/vnd.github+json" };
  if (live.token) headers.Authorization = "Bearer " + live.token;
  // cache:"no-cache" makes the browser revalidate with its stored ETag (cheap 304s).
  const r = await fetch(API + path, { headers, cache: "no-cache" });
  const rem = r.headers.get("x-ratelimit-remaining");
  if (rem !== null) { live.remaining = +rem; live.reset = +r.headers.get("x-ratelimit-reset") * 1000; }
  if (!r.ok) throw new Error(r.status === 403 || r.status === 429 ? "kuota API habis" : r.status === 401 ? "token salah" : "GitHub " + r.status);
  return r.json();
}

const toCommit = (c) => ({
  hash: c.sha.slice(0, 7),
  date: c.commit.author.date.slice(0, 10),
  ts: c.commit.author.date,
  author: c.commit.author.name,
  msg: c.commit.message.split("\n")[0],
  add: c.stats ? c.stats.additions : 0,
  del: c.stats ? c.stats.deletions : 0,
});

async function syncLive() {
  if (live.busy) return;
  live.busy = true;
  try {
    const branches = await gh("/branches?per_page=100");
    const names = branches.map((b) => b.name);
    const known = new Set(STATE.commits.map((c) => c.hash));
    const changed = branches.filter((b) => !known.has(b.commit.sha.slice(0, 7)));
    const branchesChanged = names.join() !== STATE.branches.join();
    let fresh = [];

    for (const b of changed) {
      const list = (await gh(`/commits?sha=${encodeURIComponent(b.name)}&per_page=50`)).map(toCommit);
      // Line stats need one call per commit: only fetch for a handful of brand-new commits.
      const unknown = list.filter((c) => !known.has(c.hash)).slice(0, 5);
      for (const c of unknown) {
        try { const full = await gh("/commits/" + c.hash); c.add = full.stats.additions; c.del = full.stats.deletions; } catch {}
      }
      fresh = fresh.concat(mergeCommits(list));
      list.forEach((c) => known.add(c.hash));
    }

    if (changed.length || branchesChanged) {
      const pending = {};
      for (const name of names.filter((n) => n !== "main")) {
        const cmp = await gh(`/compare/main...${encodeURIComponent(name)}`);
        if (cmp.ahead_by > 0) {
          mergeCommits(cmp.commits.map(toCommit));
          pending[name] = cmp.commits.map((c) => c.sha.slice(0, 7)).reverse();
        }
      }
      STATE.pending = pending;
      STATE.branches = names;
      await syncMedia(Object.keys(pending));
      await syncPrompts(Object.keys(pending));
      await syncCatalogs();
    } else {
      if (!STATE.prompts) await syncPrompts(Object.keys(STATE.pending || {}));
      if (!STATE.catalog) await syncCatalogs();
    }

    live.lastOk = Date.now();
    live.lastErr = "";
    if (changed.length || branchesChanged) {
      STATE.generated = "live " + new Date().toLocaleTimeString("id-ID");
      render(STATE);
    }
    if (fresh.length) notify(fresh);
  } catch (e) {
    live.lastErr = e.message;
  } finally {
    live.busy = false;
    paintLive();
    scheduleNext();
  }
}

// Without a token GitHub allows 60 requests/hour, with a token 5000/hour.
function scheduleNext() {
  clearTimeout(live.timer);
  let ms = live.token ? 15000 : 90000;
  if (document.hidden) ms *= 2;
  if (live.remaining !== null && live.remaining < 5) ms = Math.max(ms, live.reset - Date.now() + 2000);
  live.timer = setTimeout(syncLive, ms);
}

function paintLive() {
  const el = $("#liveBadge");
  const ago = live.lastOk ? Math.round((Date.now() - live.lastOk) / 1000) : null;
  el.className = "live " + (live.lastErr ? "err" : live.lastOk ? "ok" : "");
  el.querySelector("b").textContent = live.lastErr ? "OFFLINE" : "LIVE";
  el.querySelector("small").textContent = live.lastErr
    ? live.lastErr
    : ago === null ? "menghubungkan…" : `cek ${ago} dtk lalu${live.remaining !== null ? " · kuota " + live.remaining : ""}`;
}
setInterval(paintLive, 1000);
setInterval(() => {
  document.querySelectorAll("[data-ts]").forEach((el) => {
    if (el.dataset.ts) el.textContent = timeAgo(el.dataset.ts);
  });
}, 30000);

$("#liveBadge").onclick = () => syncLive();
$("#liveToken").onclick = () => {
  const t = prompt(
    "Token GitHub (opsional) supaya cek tiap 15 detik, bukan 90 detik.\n" +
    "Buat di github.com/settings/tokens → Fine-grained, akses 'Public repositories (read-only)'.\n" +
    "Disimpan hanya di browser ini. Kosongkan untuk menghapus.", live.token);
  if (t === null) return;
  live.token = t.trim();
  live.token ? localStorage.setItem("rolnuk.token", live.token) : localStorage.removeItem("rolnuk.token");
  syncLive();
};
document.addEventListener("visibilitychange", () => { if (!document.hidden) syncLive(); });

render(STATE);
syncLive();
