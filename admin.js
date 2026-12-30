"use strict";
/* 관리자 화면: 메뉴(수업 슬라이드 · 학생 화면 · 공식 조립 설명서 · 학생 활동 현황).
   활동 현황은 학급마다 서버(action:"admin")에서 기록을 받아 학급·차시·종류로 거름 */
const ADMIN_MENU = [["decks", "🎬", "수업 슬라이드"], ["student", "📽️", "학생 화면 바로가기"], ["guides", "📖", "레고 공식 조립 설명서"], ["status", "📊", "학생 활동 현황"]];
const ADMIN_KIND = [["notes", "탐구노트"], ["reviews", "돌아보기"], ["stamps", "개념 스탬프"]];
let adminTab = "decks", adminPw = "", adminBusy = false, adminErr = "";
let adminF = { grade: 5, cls: "1", lesson: "", kind: "notes" };
const adminRec = {}; /* "학년-반" → 서버에서 받은 기록 */
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const classKeys = () => Object.keys(ROSTER).filter(k => k[0] === String(adminF.grade) && (!adminF.cls || k.split("-")[1] === adminF.cls));

function adminView() {
  const body = { decks: adminDecks, student: adminStudent, guides: adminGuides, status: adminStatus }[adminTab]();
  const old = document.querySelector(".adminMenu .on"), at = old && [old.offsetLeft, old.offsetWidth];
  $("app").innerHTML = `<div class="adminMenu" role="tablist" aria-label="관리자 메뉴"><span class="adminPill"></span>${ADMIN_MENU.map(([k, e, t]) => `<button role="tab" aria-selected="${adminTab === k}" class="${adminTab === k ? "on" : ""}" onclick="adminGo('${k}')"><i>${e}</i>${t}</button>`).join("")}</div><div class="card adminCard">${body}</div>`;
  const pill = document.querySelector(".adminPill"), cur = document.querySelector(".adminMenu .on");
  const put = (x, w) => { pill.style.left = x + "px"; pill.style.width = w + "px"; };
  if (at) put(...at); else put(cur.offsetLeft, cur.offsetWidth);
  requestAnimationFrame(() => put(cur.offsetLeft, cur.offsetWidth));
  if (adminTab === "status") adminLoad();
}
function adminGo(k) { adminTab = k; adminView(); }
const adminByGrade = f => [[5, LESSONS5], [6, LESSONS6]].map(([g, ls]) => `<h3 class="deckGrade">${g}학년</h3><div class="deckGrid">${ls.map(l => f(g, l)).join("")}</div>`).join("");

const adminDecks = () => adminByGrade((g, l) => `<button class="deck" style="--c:${l.color}" onclick="openTeach(${g},${l.n})"><small>${l.n}차시 · ${l.unit}</small><b>${l.title}</b><span>▶ ${SLIDES[g + "-" + l.n].length + 1}장 · 40분</span></button>`);
const adminStudent = () => `<div class="adminLinks">${[["slides", "📽️", "수업 자료"], ["learn", "🔍", "배워요"], ["build", "🧩", "조립 설명서"]].map(([v, e, t]) => `<div><i>${e}</i><b>${t}</b><p><button class="sub" onclick="gradeView=5;lesson=1;slide=0;go('${v}')">5학년</button><button class="sub" onclick="gradeView=6;lesson=1;slide=0;go('${v}')">6학년</button></p></div>`).join("")}</div>`;
const adminGuides = () => adminByGrade((g, l) => {
  const o = officialGuides[g + "-" + l.n]; if (!o) return "";
  return `<a class="deck" style="--c:${l.color}" href="https://teach.legoeducation.com/ko-kr/computer-science/lesson/${o[0]}/building-instructions" target="_blank" rel="noopener"><small>${l.n}차시 · ${o[1]}</small><b>${l.title}</b><span>설명서 열기 ↗</span></a>`;
}) + `<p class="adminMore"><a href="https://education.lego.com/ko-kr/products/lego-education-computer-science-and-ai/45522/" target="_blank" rel="noopener">레고 에듀케이션 컴퓨터 사이언스&amp;AI 소개 ↗</a></p>`;

/* ---------- 학생 활동 현황 ---------- */
function adminSet(k, v) {
  adminF[k] = v; adminErr = ""; adminView();
}
const adminChips = (name, k, list) => `<div class="adminFilter" role="group" aria-label="${name}"><b>${name}</b>${list.map(([v, t]) => `<button aria-pressed="${adminF[k] === v}" class="${adminF[k] === v ? "on" : ""}" onclick="adminSet('${k}',${typeof v === "number" ? v : `'${v}'`})">${t}</button>`).join("")}</div>`;
function adminStatus() {
  const classes = [...new Set(Object.keys(ROSTER).map(k => k.split("-")[1]))];
  const filters = `<div class="adminFilters">${adminChips("학년", "grade", [[5, "5학년"], [6, "6학년"]])}${adminChips("학급", "cls", [["", "전체"], ...classes.map(c => [c, c + "반"])])}${adminChips("차시", "lesson", [["", "전체"], ...[1, 2, 3, 4, 5].map(n => [String(n), n + "차시"])])}${adminChips("기록", "kind", ADMIN_KIND)}</div>`;
  if (!adminPw) return filters + `<form class="adminAsk" onsubmit="event.preventDefault();adminUnlock()"><label for="adminPw2">기록을 보려면 관리자 비밀번호를 한 번 더 넣어 주세요.</label><p><input id="adminPw2" type="password" autocomplete="off"><button class="act">기록 불러오기</button></p>${adminErr ? `<p role="alert">${adminErr}</p>` : ""}</form>`;
  const keys = classKeys(), ready = keys.every(k => adminRec[k]);
  if (!ready) return filters + `<p class="adminEmpty" role="status">${adminErr ? `${adminErr} <button class="sub" onclick="adminErr='';adminView()">다시 시도</button>` : "⏳ 기록을 불러오고 있어요"}</p>`;
  /* 예전 방식(질문·탐구노트·돌아보기) 스탬프는 시트에 남겨 두고 화면에서는 뺌 */
  const isConcept = r => conceptsOf(r["학년"], r["차시"]).some(c => c.k === r["종류"]);
  const hit = r => !adminF.lesson || String(r["차시"]) === adminF.lesson;
  const all = kind => keys.flatMap(k => adminRec[k][kind]).filter(r => hit(r) && (kind !== "stamps" || isConcept(r)));
  const where = `${adminF.grade}학년 ${adminF.cls ? adminF.cls + "반" : "전체 학급"} · ${adminF.lesson ? adminF.lesson + "차시" : "전체 차시"}`;
  const sums = `<div class="adminSums">${ADMIN_KIND.map(([k, t]) => `<div><small>${t}</small><b>${all(k).length}</b></div>`).join("")}<div><small>탐구노트를 쓴 모둠</small><b>${new Set(all("notes").map(r => r["반"] + "-" + r["모둠"])).size}</b></div></div>`;
  const by = (a, b) => ["반", "차시", "모둠", "번호"].reduce((n, k) => n || Number(a[k] || 0) - Number(b[k] || 0), 0);
  const table = (cols, rows) => rows.length ? `<div class="adminTable"><table><thead><tr>${cols.map(c => `<th>${c[0]}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${cols.map(c => `<td class="${c[2] || ""}">${c[1](r)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : `<p class="adminEmpty">이 조건에 맞는 기록이 아직 없어요.</p>`;
  const f = (h, k, c) => [h, r => esc(r[k]) || "-", c];
  /* 5차시는 칸 뜻이 달라 머리글도 다름. 전체 차시를 볼 때는 5차시 칸 이름을 함께 적음 */
  const h5 = (kind, i, name) => adminF.lesson === "5" ? FINAL[kind][i][3] : adminF.lesson ? name : `${name}<br><small>5차시: ${FINAL[kind][i][3]}</small>`;
  let t;
  if (adminF.kind === "notes") t = table([f("반", "반", "s"), f("차시", "차시", "s"), f("모둠", "모둠", "s"), f(h5("note", 0, "탐구 질문"), "질문"), f(h5("note", 1, "예측"), "예측"), f(h5("note", 2, "탐구 결과"), "탐구결과"), f(h5("note", 3, "설명"), "설명")], all("notes").sort(by));
  else if (adminF.kind === "reviews") t = table([f("반", "반", "s"), f("차시", "차시", "s"), f("번호", "번호", "s"), f("이름", "이름", "n"), f(h5("review", 0, "내 말로 설명"), "내말로설명"), f(h5("review", 1, "조건을 바꾸면"), "조건을바꾸면"), f(h5("review", 2, "다음에 하고 싶은 것"), "다음에하고싶은것")], all("reviews").sort(by));
  else {
    const who = {}, id = r => r["반"] + "-" + r["번호"];
    keys.forEach(k => adminRec[k].roster.forEach(r => { who[id(r)] = { ...r, got: {} }; }));
    all("stamps").forEach(r => { const w = who[id(r)] = who[id(r)] || { ...r, got: {} }; (w.got[r["차시"]] = w.got[r["차시"]] || []).push(r["종류"]); });
    const ls = adminF.lesson ? [adminF.lesson] : ["1", "2", "3", "4", "5"];
    t = table([f("반", "반", "s"), f("번호", "번호", "s"), f("이름", "이름", "n"), ...ls.map(n => [n + "차시", w => conceptsOf(adminF.grade, n).map(c => `<span class="cpt${(w.got[n] || []).includes(c.k) ? " ok" : ""}">${(w.got[n] || []).includes(c.k) ? "✓ " : ""}${c.k}</span>`).join(" "), "c"])], Object.values(who).sort(by));
  }
  return filters + `<div class="adminHead"><h3>${where}</h3><p><button class="sub" onclick="adminReload()">↻ 새로 고침</button><button class="sub" onclick="window.print()">인쇄 · PDF 저장</button></p></div>${sums}${t}`;
}
function adminUnlock() { adminPw = $("adminPw2").value; adminErr = ""; adminView(); }
function adminReload() { classKeys().forEach(k => delete adminRec[k]); adminView(); }
async function adminLoad() {
  if (adminBusy || adminErr || !adminPw) return;
  const need = classKeys().filter(k => !adminRec[k]); if (!need.length) return;
  adminBusy = true;
  try {
    await Promise.all(need.map(async k => {
      const [grade, cls] = k.split("-"), d = await apiPost({ action: "admin", password: adminPw, grade, cls });
      if (!d || !d.ok) throw new Error("pw");
      adminRec[k] = { roster: d.roster || [], notes: d.notes || [], reviews: d.reviews || [], stamps: d.stamps || [] };
    }));
  } catch (e) {
    if (e.message === "pw") { adminPw = ""; adminErr = "비밀번호를 확인해 주세요."; } else adminErr = "기록을 불러오지 못했어요.";
  }
  adminBusy = false;
  if (view === "admin" && adminTab === "status") adminView();
}
