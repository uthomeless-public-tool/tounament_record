'use strict';

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const KEY = 'taikai.v1';
const CLSN = { 1: 'エルフ', 2: 'ロイヤル', 3: 'ウィッチ', 4: 'ドラゴン', 5: 'ナイトメア', 6: 'ビショップ', 7: 'ネメシス' };
const BUILTIN = {
  1: ['ダストデイズエルフ', 'テンポエルフ'],
  2: ['証拠ロイヤル', '海賊ロイヤル', '連携ロイヤル'],
  3: ['秘術ウィッチ', '実験体ウィッチ', 'スペルウィッチ', '魔手ウィッチ'],
  4: ['ランプドラゴン', 'フェイスドラゴン'],
  5: ['ミッドレンジナイトメア', 'ミルティオナイトメア', 'アグロナイトメア'],
  6: ['兎ビショップ', 'アミュレットビショップ', 'アズヴォルトビショップ', 'クキシロビショップ'],
  7: ['融合ネメシス', 'アーティファクトネメシス', 'カットスロートネメシス'],
};

/* 公式大会の予定。カレンダーに出し、出場する大会だけを自分の大会に追加する */
const SCHEDULE = [
  { id: 'jcs26s3gf', short: 'JCS S3 GF', name: 'RAGE JCS 2026 Season3 Grand Finals', date: '2026-10-25' },
  { id: 'ocs26nov1', short: 'OCS 予選Day1', name: 'Online Championship 2026 November 予選 Day1', date: '2026-11-07', end: '2026-11-08' },
  { id: 'pswgpq26', short: 'PS WGP予選', name: 'Shadowverse Premier Series WGP Qualifier 2026', date: '2026-11-14' },
  { id: 'ocs26nov2', short: 'OCS Day2・決勝', name: 'Online Championship 2026 November 予選 Day2・決勝トーナメント', date: '2026-11-15' },
  { id: 'ecs26fuk', short: 'ECS 福岡', name: 'Extra Championship 2026 福岡大会', date: '2026-11-22' },
  { id: 'bo3sd4', short: 'BO3 Showdown', name: 'Shadowverse BO3 Showdown Vol.4 予選', date: '2026-11-29', fmt: 'bo3' },
  { id: 'jwq26osa', short: 'JWQ 大阪', name: 'Japan Wildcard Qualifier 2026 Osaka', date: '2026-12-05' },
  { id: 'jwq26tyo', short: 'JWQ 東京', name: 'Japan Wildcard Qualifier 2026 Tokyo', date: '2026-12-06' },
  { id: 'wgp26', short: 'WGP 2026', name: 'World Grand Prix 2026', date: '2026-12-10', end: '2026-12-12' },
  /* 2027年（2026-12-21 の公式のお知らせ「2027年以降の大会情報について」）。month は日程未定（その月の予定） */
  { id: 'ecs27osa', short: 'ECS 大阪', name: 'Extra Championship 2027 大阪大会', date: '2027-01-10' },
  { id: 'mc5', short: 'Masters Cup', name: 'Masters Cup Vol.5', date: '2027-02-05', end: '2027-02-06' },
  { id: 'bo3sd5', short: 'BO3 Showdown', name: 'Shadowverse BO3 Showdown Vol.5', date: '2027-02-07', fmt: 'bo3' },
  { id: 'jcs27s1', short: 'JCS S1', name: 'RAGE JCS 2027 Season 1', date: '2027-03-20', end: '2027-03-21' },
  { id: 'gbf27s1', short: 'Girls Battle Fes', name: 'Shadowverse Girls Battle Fes 2027 Season 1', date: '2027-03-21' },
  { id: 'mc6', short: 'Masters Cup', name: 'Masters Cup Vol.6', date: '2027-04-09', end: '2027-04-10' },
  { id: 'bo3sd6', short: 'BO3 Showdown', name: 'Shadowverse BO3 Showdown Vol.6', date: '2027-04-11', fmt: 'bo3' },
  { id: 'ecs27tyo', short: 'ECS 東京', name: 'Extra Championship 2027 東京大会', date: '2027-05-08' },
  { id: 'gbf27s2', short: 'Girls Battle Fes', name: 'Shadowverse Girls Battle Fes 2027 Season 2', month: '2027-06' },
  { id: 'mc7', short: 'Masters Cup', name: 'Masters Cup Vol.7', date: '2027-06-11', end: '2027-06-12' },
  { id: 'bo3sd7', short: 'BO3 Showdown', name: 'Shadowverse BO3 Showdown Vol.7', date: '2027-06-13', fmt: 'bo3' },
  { id: 'jcs27s2', short: 'JCS S2', name: 'RAGE JCS 2027 Season 2', month: '2027-07' },
  { id: 'gbf27s3', short: 'Girls Battle Fes', name: 'Shadowverse Girls Battle Fes 2027 Season 3', month: '2027-07' },
  { id: 'mc8', short: 'Masters Cup', name: 'Masters Cup Vol.8', month: '2027-08' },
  { id: 'bo3sd8', short: 'BO3 Showdown', name: 'Shadowverse BO3 Showdown Vol.8', month: '2027-08', fmt: 'bo3' },
  { id: 'ecs27aic', short: 'ECS 愛知', name: 'Extra Championship 2027 愛知大会', date: '2027-09-26' },
  { id: 'mc9', short: 'Masters Cup', name: 'Masters Cup Vol.9', month: '2027-10' },
  { id: 'bo3sd9', short: 'BO3 Showdown', name: 'Shadowverse BO3 Showdown Vol.9', month: '2027-10', fmt: 'bo3' },
  { id: 'jcs27s3', short: 'JCS S3', name: 'RAGE JCS 2027 Season 3', month: '2027-11' },
  { id: 'gbf27s4', short: 'Girls Battle Fes', name: 'Shadowverse Girls Battle Fes 2027 Season 4', month: '2027-11' },
  { id: 'mc10', short: 'Masters Cup', name: 'Masters Cup Vol.10', month: '2027-12' },
  { id: 'bo3sd10', short: 'BO3 Showdown', name: 'Shadowverse BO3 Showdown Vol.10', month: '2027-12', fmt: 'bo3' },
  { id: 'wgp2728d12', short: 'WGP Day1・2', name: 'World Grand Prix 27-28 Day 1・Day 2', month: '2027-12' },
  { id: 'wgp2728gf', short: 'WGP GF', name: 'World Grand Prix 27-28 Grand Finals', month: '2028-02' },
];

const pad2 = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const parseDay = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parseDay(s); d.setDate(d.getDate() + n); return ymd(d); };

const P = { data: null, tf: null, editName: false, newTour: false, deckMode: '', month: ymd(new Date()).slice(0, 7), pick: '' };

/* ---------------- 保存（このブラウザの中だけ） ---------------- */

const makeTour = (name, date = '', end = '', fmt = 'bo1', sid = '') => ({ id: uid(), sid, name, date, end, fmt, a: '', b: '', matches: [] });
function initial() {
  const decks = [];
  for (const [k, list] of Object.entries(BUILTIN)) for (const n of list) decks.push({ id: uid(), cls: k, name: n });
  return { version: 4, decks, tours: [], memo: false };
}
/* version 2 まで：大会ごとに games（1試合1行）。version 3 から：大会ごとに matches（回戦）、回戦の中に games。
   version 4 から：公式大会は最初から一覧に入れず、カレンダーから追加したものだけを持つ（sid で予定とつなぐ） */
function migrate(d) {
  d.decks = d.decks || []; d.tours = d.tours || [];
  for (const t of d.tours) {
    if (!t.matches) t.matches = (t.games || []).map(g => ({ id: uid(), fmt: 'bo1', o1: g.o1 || '', o2: g.o2 || '', games: [{ id: g.id || uid(), op: g.op || '', ot: g.ot || '', my: g.my || '', turn: g.turn || '', result: g.result || '', memo: g.memo || '' }] }));
    delete t.games;
    t.date = t.date || ''; t.end = t.end || ''; t.fmt = t.fmt || 'bo1'; t.sid = t.sid || '';
  }
  if (!(d.version >= 4)) {
    /* 以前の版が最初から入れていた、何も記録していない公式大会は外す */
    d.tours = d.tours.filter(t => !(SCHEDULE.some(s => s.name === t.name) && !t.matches.length && !t.a && !t.b));
    for (const t of d.tours) {
      const s = SCHEDULE.find(x => x.name === t.name); if (!s) continue;
      t.sid = s.id; if (!t.date) { t.date = s.date; t.end = s.end || ''; }
    }
    d.version = 4;
  }
  return d;
}
function load() {
  let d = null;
  try { const t = localStorage.getItem(KEY); if (t) d = JSON.parse(t); } catch (e) { d = null; }
  return d ? migrate(d) : initial();
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(P.data)); return true; }
  catch (e) { toast('このブラウザでは保存できませんでした', 'err'); return false; }
}
function commit(msg) { save(); render(); if (msg) toast(msg); }
function toast(msg, kind = 'ok') {
  const el = $('#toast'); el.textContent = msg; el.className = 'toast ' + kind; el.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 2500);
}

/* ---------------- デッキ ---------------- */

const liveDecks = () => P.data.decks.filter(d => !d.hidden);
const deckName = id => (P.data.decks.find(d => d.id === id) || {}).name || '';
function deckOpts(sel, cls) {
  const ds = liveDecks();
  const opt = d => `<option value="${d.id}" ${sel === d.id ? 'selected' : ''}>${esc(d.name)}</option>`;
  if (cls) return '<option value=""></option>' + ds.filter(d => String(d.cls) === String(cls)).map(opt).join('');
  return '<option value=""></option>' + Object.entries(CLSN).map(([k, n]) => {
    const xs = ds.filter(d => String(d.cls) === k); return xs.length ? `<optgroup label="${n}">${xs.map(opt).join('')}</optgroup>` : '';
  }).join('');
}
const clsOpts = sel => '<option value=""></option>' + Object.entries(CLSN).map(([k, n]) => `<option value="${k}" ${sel === k ? 'selected' : ''}>${n}</option>`).join('');

/* ---------------- 回戦と成績 ---------------- */

const turnJa = t => ({ first: '先攻', second: '後攻' }[t] || '');
const resJa = r => ({ win: '勝ち', lose: '負け' }[r] || '');
const fmtName = v => v === 'bo3' ? 'BO3' : '2デッキBO1';
/* BO3 は先に2勝した側がその回戦の勝ち */
function matchRes(m) {
  const w = m.games.filter(g => g.result === 'win').length, l = m.games.filter(g => g.result === 'lose').length;
  if (m.fmt === 'bo3') return { w, l, res: w >= 2 ? 'win' : l >= 2 ? 'lose' : '' };
  return { w, l, res: (m.games[0] || {}).result || '' };
}
function tourScore(t) {
  let mw = 0, ml = 0, gw = 0, gl = 0, bo3 = false;
  for (const m of t.matches) { const r = matchRes(m); if (r.res === 'win') mw++; if (r.res === 'lose') ml++; gw += r.w; gl += r.l; if (m.fmt === 'bo3') bo3 = true; }
  return `${mw}勝${ml}敗${bo3 ? `（試合 ${gw}勝${gl}敗）` : ''}`;
}
/* 決着していない最後の BO3 の回戦。新しい試合はここに続けて入る */
const openMatch = t => { const m = t.matches[t.matches.length - 1]; return m && m.fmt === 'bo3' && !matchRes(m).res ? m : null; };
const dayText = s => { const [y, m, d] = s.split('-').map(Number); return `${m}/${d}（${'日月火水木金土'[new Date(y, m - 1, d).getDay()]}）`; };
const inSpan = (e, d) => !!e.date && d >= e.date && d <= (e.end && e.end > e.date ? e.end : e.date);
const dateText = t => !t.date ? (t.month ? `${Number(t.month.slice(5))}月予定（日程未定）` : '') : dayText(t.date) + (t.end && t.end > t.date ? '〜' + dayText(t.end) : '');

/* ---------------- 画面 ---------------- */

const curTour = () => { const m = /^#t=(.+)$/.exec(location.hash); return m ? P.data.tours.find(t => t.id === decodeURIComponent(m[1])) || null : null; };
const blankTF = () => ({ mid: '', gid: '', fresh: false, fmt: '', o1: '', o2: '', op: '', ot: '', my: '', turn: '', result: '', memo: '' });
const pickedCls = g => g.op === '1' ? g.o1 : g.op === '2' ? g.o2 : '';
function tfDefault(t) {
  const f = blankTF(), om = openMatch(t);
  if (om) { f.o1 = om.o1; f.o2 = om.o2; }
  else { const last = t.matches[t.matches.length - 1]; f.fmt = last ? last.fmt : t.fmt; }
  return f;
}

function render() {
  const t = curTour();
  $('#app').innerHTML = t ? `<a class="back" href="#">大会一覧</a>${tourHtml(t)}` : `${calendarHtml()}${toursHtml()}${decksHtml()}`;
}

function calendarHtml() {
  const [y, m] = P.month.split('-').map(Number);
  const first = new Date(y, m - 1, 1), start = addDays(ymd(first), -first.getDay());
  const last = new Date(y, m, 0), end = addDays(ymd(last), 6 - last.getDay()), today = ymd(new Date());
  const mineOf = sid => P.data.tours.find(t => t.sid === sid);
  let cells = '';
  for (let d = start; d <= end; d = addDays(d, 1)) {
    const wd = parseDay(d).getDay();
    const chips = SCHEDULE.filter(e => inSpan(e, d)).map(e => `<button class="chip ${mineOf(e.id) ? 'added' : ''} ${P.pick === e.id ? 'sel' : ''}" data-act="cal-pick" data-sid="${e.id}" title="${esc(e.name)}">${esc(e.short || e.name)}</button>`)
      .concat(P.data.tours.filter(t => !t.sid && t.date && inSpan(t, d)).map(t => `<a class="chip added" href="#t=${encodeURIComponent(t.id)}" title="${esc(t.name)}">${esc(t.name)}</a>`));
    cells += `<div class="cal-cell wd${wd} ${d.slice(0, 7) === P.month ? '' : 'out'} ${d === today ? 'today' : ''}"><span class="cal-day">${Number(d.slice(8))}</span>${chips.join('')}</div>`;
  }
  const chip = e => `<button class="chip ${mineOf(e.id) ? 'added' : ''} ${P.pick === e.id ? 'sel' : ''}" data-act="cal-pick" data-sid="${e.id}" title="${esc(e.name)}">${esc(e.short || e.name)}</button>`;
  const tbd = SCHEDULE.filter(x => !x.date && x.month === P.month);
  const tbdRow = tbd.length ? `<div class="cal-tbd"><span class="muted small">${m}月予定（日程未定）</span>${tbd.map(chip).join('')}</div>` : '';
  const e = SCHEDULE.find(x => x.id === P.pick), mine = e && mineOf(e.id);
  const detail = e ? `<div class="add-box cal-detail"><span class="cd-text"><b>${esc(e.name)}</b><span class="muted">${esc(dateText(e))}</span></span>
    ${mine ? `<a class="btn" href="#t=${encodeURIComponent(mine.id)}">記録を開く</a>` : `<button class="btn primary" data-act="cal-add" data-sid="${e.id}">自分の大会に追加</button>`}<button class="btn" data-act="cal-close">閉じる</button></div>` : '';
  return `<section>
    <div class="sec-head cal-head"><h2>公式大会</h2>
      <button class="btn" data-act="month" data-v="-1">前の月</button><span class="cal-title">${y}年${m}月</span><button class="btn" data-act="month" data-v="1">次の月</button><button class="btn" data-act="month" data-v="0">今月</button></div>
    <div class="cal-grid">${'日月火水木金土'.split('').map((w, i) => `<div class="cal-wd wd${i}">${w}</div>`).join('')}${cells}</div>
    ${tbdRow}
    ${detail}
    <p class="muted small">大会名を押すと、自分の大会に追加できます。追加済みの大会は青で表示します。</p>
  </section>`;
}

function toursHtml() {
  const card = t => {
    const mine = [t.a, t.b].map(deckName).filter(Boolean);
    return `<a class="tour-card" href="#t=${encodeURIComponent(t.id)}">${t.date ? `<span class="tc-sub">${esc(dateText(t))}</span>` : ''}<span class="tc-name">${esc(t.name)}</span>
      ${mine.length ? `<span class="tc-sub">${mine.map(esc).join('・')}</span>` : ''}
      <span class="tc-sub">${t.matches.length ? esc(tourScore(t)) : '試合なし'}</span></a>`;
  };
  const sorted = [...P.data.tours].reverse().sort((p, q) => (q.date || '9999').localeCompare(p.date || '9999'));
  return `<section>
    <div class="sec-head"><h2>自分の大会</h2>${P.newTour ? '' : '<button class="btn" data-act="tour-new">大会を追加</button>'}</div>
    ${P.newTour ? `<div class="add-box"><input class="text" id="new-name" placeholder="大会名"><input class="text date" type="date" id="new-date"><button class="btn primary" data-act="add-tour">追加</button><button class="btn" data-act="tour-new-cancel">キャンセル</button></div>` : ''}
    ${P.data.tours.length ? `<div class="tour-cards">${sorted.map(card).join('')}</div>` : '<p class="empty">大会がありません</p>'}
  </section>`;
}

const oppCell = (m, g) => [['1', m.o1], ['2', m.o2]].filter(x => x[1]).map(([k, c]) => g.op === k ? `<b>${esc(CLSN[c] || '')}</b>` : `<span class="muted">${esc(CLSN[c] || '')}</span>`).join('・');
const clsPair = m => [m.o1, m.o2].filter(Boolean).map(c => CLSN[c] || '').join('・');

function tourHtml(t) {
  const f = P.tf || tfDefault(t);
  const seg = (k, opts) => `<span class="seg">${opts.map(([v, l]) => `<button data-act="tf-seg" data-k="${k}" data-v="${v}" class="${f[k] === v ? 'on' : ''}">${esc(l)}</button>`).join('')}</span>`;
  const mine = v => deckName(t[v]) || (v === 'a' ? '1つ目' : '2つ目');
  const gameRow = (m, g, label) => `<tr>
      <td class="num">${label}</td>
      <td>${oppCell(m, g)}</td>
      <td>${esc(deckName(g.ot))}</td>
      <td>${g.my ? esc(mine(g.my)) : ''}</td>
      <td>${turnJa(g.turn)}</td>
      <td class="${g.result}">${resJa(g.result)}</td>
      <td><button class="link-btn" data-act="tf-edit" data-m="${m.id}" data-g="${g.id}">編集</button><button class="link-btn" data-act="tf-del" data-m="${m.id}" data-g="${g.id}">削除</button></td></tr>
      ${g.memo ? `<tr class="memo-row"><td></td><td colspan="6">${esc(g.memo)}</td></tr>` : ''}`;
  const rows = t.matches.map((m, i) => {
    if (m.fmt !== 'bo3') return gameRow(m, m.games[0], i + 1);
    const r = matchRes(m);
    return `<tr class="round"><td class="num">${i + 1}</td><td colspan="6"><span>BO3</span>${clsPair(m) ? `<span class="muted">${esc(clsPair(m))}</span>` : ''}<span>${r.w}-${r.l}</span>${r.res ? `<span class="${r.res}">${resJa(r.res)}</span>` : ''}</td></tr>`
      + m.games.map((g, k) => gameRow(m, g, `<span class="muted">${k + 1}戦</span>`)).join('');
  }).join('');
  const hasMemo = t.matches.some(m => m.games.some(g => g.memo));

  const om = f.gid || f.fresh ? null : openMatch(t);
  let formTitle, formTop;
  if (f.gid) {
    const mi = t.matches.findIndex(m => m.id === f.mid), m = t.matches[mi];
    formTitle = `${mi + 1}回戦${m.fmt === 'bo3' ? ` ${m.games.findIndex(g => g.id === f.gid) + 1}戦目` : ''}を編集`; formTop = '';
  } else if (om) {
    const r = matchRes(om);
    formTitle = `${t.matches.length}回戦 ${om.games.length + 1}戦目`;
    formTop = `<p class="note">BO3 の続きです（${r.w}-${r.l}）。<button class="link-btn" data-act="tf-fresh">新しい回戦にする</button></p>`;
  } else {
    formTitle = `${t.matches.length + 1}回戦`;
    formTop = `<div class="row"><label>形式</label>${seg('fmt', [['bo1', '2デッキBO1'], ['bo3', 'BO3']])}</div>`;
  }

  return `<div class="tour">
    <div class="tour-head">
      ${P.editName ? `<span class="inline"><input class="text" id="tour-name" value="${esc(t.name)}"><input class="text date" type="date" id="tour-date" value="${esc(t.date)}"><button class="btn" data-act="name-save">保存</button><button class="btn" data-act="name-cancel">キャンセル</button></span>`
        : `<h2>${esc(t.name)}</h2>${t.date ? `<span class="muted">${esc(dateText(t))}</span>` : ''}<span class="inline"><button class="link-btn" data-act="name-edit">名前と日付を変更</button><button class="link-btn" data-act="tour-del">大会を削除</button></span>`}
    </div>
    <div class="row"><label>形式</label><span class="inline"><span class="seg">${[['bo1', '2デッキBO1'], ['bo3', 'BO3']].map(([v, l]) => `<button data-act="tour-fmt" data-v="${v}" class="${t.fmt === v ? 'on' : ''}">${l}</button>`).join('')}</span><span class="muted small">新しい回戦の初期値</span></span></div>
    <div class="row"><label>持ち込み</label><span class="inline"><select class="mine" data-k="a">${deckOpts(t.a)}</select><select class="mine" data-k="b">${deckOpts(t.b)}</select>${t.matches.length ? '<button class="btn save-img" data-act="img">画像で保存</button>' : ''}</span></div>
    ${t.matches.length ? `<div class="row"><label>成績</label><span class="strong">${esc(tourScore(t))}</span></div>` : ''}
    ${rows ? `<div class="wrap"><table class="games ${P.data.memo ? 'show-memo' : ''}"><thead><tr><th>回戦</th><th>相手のクラス</th><th>相手の使用デッキ</th><th>自分の選出</th><th>先後</th><th>結果</th><th class="r">${hasMemo ? `<button class="link-btn" data-act="memo">${P.data.memo ? 'メモを隠す' : 'メモを表示'}</button>` : ''}</th></tr></thead><tbody>${rows}</tbody></table></div>` : ''}
    <div class="form">
      <h3>${formTitle}</h3>
      ${formTop}
      <div class="row"><label>相手の2クラス</label><span class="inline"><select id="tf-o1">${clsOpts(f.o1)}</select><select id="tf-o2">${clsOpts(f.o2)}</select></span></div>
      <div class="row"><label>相手の選出</label>${seg('op', [['1', CLSN[f.o1] || '1つ目'], ['2', CLSN[f.o2] || '2つ目']])}</div>
      <div class="row"><label>相手の使用デッキ</label><span class="inline"><select id="tf-ot" ${pickedCls(f) ? '' : 'disabled'}>${pickedCls(f) ? deckOpts(f.ot, pickedCls(f)) : '<option value=""></option>'}</select></span></div>
      <div class="row"><label>自分の選出</label>${seg('my', [['a', mine('a')], ['b', mine('b')]])}</div>
      <div class="row"><label>先後</label>${seg('turn', [['first', '先攻'], ['second', '後攻']])}</div>
      <div class="row"><label>結果</label>${seg('result', [['win', '勝ち'], ['lose', '負け']])}</div>
      <div class="row"><label>メモ</label><textarea id="tf-memo">${esc(f.memo)}</textarea></div>
      <div class="actions">${f.gid || f.fresh ? '<button class="btn" data-act="tf-cancel">キャンセル</button>' : ''}<button class="btn primary" data-act="tf-save">${f.gid ? '保存' : '追加'}</button></div>
    </div>
  </div>`;
}

function decksHtml() {
  const ds = liveDecks(), del = P.deckMode === 'del', add = P.deckMode === 'add';
  return `<section>
    <div class="sec-head"><h2>デッキタイプ</h2>
      <button class="btn ${add ? 'on' : ''}" data-act="deck-mode" data-v="add">追加</button>
      <button class="btn ${del ? 'on' : ''}" data-act="deck-mode" data-v="del">${del ? '削除を終わる' : '削除'}</button></div>
    ${add ? `<div class="add-box"><select id="nd-cls">${clsOpts(P.ndCls || '')}</select><input class="text" id="nd-name" placeholder="デッキ名"><button class="btn primary" data-act="deck-add">追加</button><button class="btn" data-act="deck-mode" data-v="add">閉じる</button></div>` : ''}
    <div class="cls-grid ${del ? 'del-mode' : ''}">${Object.entries(CLSN).map(([k, n]) => {
      const xs = ds.filter(d => String(d.cls) === k);
      return `<div class="cls-card"><h3>${n}</h3><ul>${xs.length ? xs.map(d => `<li><span>${esc(d.name)}</span>${del ? `<button class="del-btn" data-act="deck-del" data-id="${d.id}">削除</button>` : ''}</li>`).join('') : '<li class="muted">なし</li>'}</ul></div>`;
    }).join('')}</div>
  </section>`;
}

/* ---------------- 入力 ---------------- */

function readTF() {
  const f = P.tf || tfDefault(curTour());
  if ($('#tf-o1')) { f.o1 = $('#tf-o1').value; f.o2 = $('#tf-o2').value; f.ot = $('#tf-ot').value; f.memo = $('#tf-memo').value.replace(/\s+$/, ''); }
  P.tf = f; return f;
}
function fixType(f) {
  if (f.op === '1' && !f.o1) f.op = ''; if (f.op === '2' && !f.o2) f.op = '';
  const d = f.ot && P.data.decks.find(x => x.id === f.ot);
  if (f.ot && (!d || String(d.cls) !== String(pickedCls(f)))) f.ot = '';
}
function twoStep(btn, label, fn) {
  if (btn.dataset.armed) { delete btn.dataset.armed; fn(); return; }
  const o = btn.textContent; btn.dataset.armed = '1'; btn.textContent = label;
  setTimeout(() => { if (btn.isConnected) { delete btn.dataset.armed; btn.textContent = o; } }, 6000);
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const t = curTour(), ds = b.dataset;
  switch (ds.act) {
    case 'month': {
      if (ds.v === '0') P.month = ymd(new Date()).slice(0, 7);
      else { const [y, m] = P.month.split('-').map(Number); P.month = ymd(new Date(y, m - 1 + Number(ds.v), 1)).slice(0, 7); }
      render(); break;
    }
    case 'cal-pick': P.pick = P.pick === ds.sid ? '' : ds.sid; render(); break;
    case 'cal-close': P.pick = ''; render(); break;
    case 'cal-add': {
      const s = SCHEDULE.find(x => x.id === ds.sid); if (!s) return;
      if (P.data.tours.some(t => t.sid === s.id)) return;
      const x = makeTour(s.name, s.date || '', s.end || '', s.fmt, s.id); P.data.tours.push(x); P.pick = ''; save();
      location.hash = 't=' + encodeURIComponent(x.id); toast('追加しました'); break;
    }
    case 'tour-new': P.newTour = true; render(); $('#new-name').focus(); break;
    case 'tour-new-cancel': P.newTour = false; render(); break;
    case 'add-tour': {
      const n = $('#new-name').value.trim(); if (!n) { toast('大会名を入れてください', 'err'); $('#new-name').focus(); return; }
      const x = makeTour(n, $('#new-date').value); P.data.tours.push(x); P.newTour = false; save(); location.hash = 't=' + encodeURIComponent(x.id); toast('追加しました'); break;
    }
    case 'name-edit': P.editName = true; render(); $('#tour-name').focus(); break;
    case 'name-cancel': P.editName = false; render(); break;
    case 'name-save': {
      const n = $('#tour-name').value.trim(); if (!n) { toast('大会名を入れてください', 'err'); return; }
      const d = $('#tour-date').value; if (d !== t.date) { t.date = d; if (!d || (t.end && t.end <= d)) t.end = ''; }
      t.name = n; P.editName = false; commit('保存しました'); break;
    }
    case 'tour-del': twoStep(b, '本当に削除', () => {
      P.data.tours = P.data.tours.filter(x => x.id !== t.id); P.tf = null; save(); location.hash = ''; toast('削除しました');
    }); break;
    case 'tour-fmt': {
      readTF(); t.fmt = ds.v; if (P.tf && !P.tf.gid) P.tf.fmt = ds.v; commit(); break;
    }
    case 'tf-seg': { const f = readTF(); f[ds.k] = ds.k === 'fmt' ? ds.v : f[ds.k] === ds.v ? '' : ds.v; fixType(f); render(); break; }
    case 'tf-fresh': { const f = readTF(); Object.assign(f, { fresh: true, fmt: 'bo3', o1: '', o2: '', op: '', ot: '' }); render(); break; }
    case 'tf-edit': {
      const m = t.matches.find(x => x.id === ds.m), g = m && m.games.find(x => x.id === ds.g); if (!g) return;
      P.tf = { ...blankTF(), ...g, mid: m.id, gid: g.id, o1: m.o1, o2: m.o2 }; delete P.tf.id;
      render(); $('.form').scrollIntoView({ block: 'center' }); break;
    }
    case 'tf-cancel': P.tf = null; render(); break;
    case 'tf-save': {
      const f = readTF();
      if (!f.o1 && !f.o2 && !f.result) { toast('相手のクラスか結果を入れてください', 'err'); return; }
      const g = { id: f.gid || uid(), op: f.op, ot: pickedCls(f) ? f.ot : '', my: f.my, turn: f.turn, result: f.result, memo: f.memo };
      if (f.gid) {
        const m = t.matches.find(x => x.id === f.mid); if (!m) return;
        m.games = m.games.map(x => x.id === g.id ? g : x); m.o1 = f.o1; m.o2 = f.o2;
      } else {
        const om = f.fresh ? null : openMatch(t);
        if (om) { om.games.push(g); om.o1 = f.o1; om.o2 = f.o2; }
        else t.matches.push({ id: uid(), fmt: f.fmt === 'bo3' ? 'bo3' : 'bo1', o1: f.o1, o2: f.o2, games: [g] });
      }
      P.tf = null; commit(f.gid ? '保存しました' : '追加しました'); break;
    }
    case 'tf-del': twoStep(b, '本当に削除', () => {
      const m = t.matches.find(x => x.id === ds.m); if (!m) return;
      m.games = m.games.filter(x => x.id !== ds.g);
      if (!m.games.length) t.matches = t.matches.filter(x => x.id !== m.id);
      if (P.tf && P.tf.gid === ds.g) P.tf = null;
      commit('削除しました');
    }); break;
    case 'memo': { P.data.memo = !P.data.memo; save(); const tb = b.closest('table'); tb.classList.toggle('show-memo', P.data.memo); b.textContent = P.data.memo ? 'メモを隠す' : 'メモを表示'; break; }
    case 'img': saveImage(t); break;
    case 'deck-add': {
      const c = $('#nd-cls').value, n = $('#nd-name').value.trim();
      if (!c || !n) { toast('クラスとデッキ名を入れてください', 'err'); return; }
      if (liveDecks().some(d => String(d.cls) === c && d.name === n)) { toast('同じデッキがあります', 'err'); return; }
      P.data.decks.push({ id: uid(), cls: c, name: n }); P.ndCls = c; commit('追加しました'); $('#nd-name').focus(); break;
    }
    case 'deck-mode': { P.deckMode = P.deckMode === ds.v ? '' : ds.v; render(); if (P.deckMode === 'add') $('#nd-name').focus(); break;
    }
    case 'deck-del': twoStep(b, '本当に削除', () => {
      const d = P.data.decks.find(x => x.id === ds.id); if (d) d.hidden = true; commit('削除しました');
    }); break;
  }
});
document.addEventListener('change', e => {
  const t = curTour();
  if (e.target.matches('#tf-o1, #tf-o2')) { const f = readTF(); fixType(f); render(); return; }
  if (e.target.matches('select.mine') && t) { readTF(); t[e.target.dataset.k] = e.target.value; commit(); }
});
window.addEventListener('hashchange', () => { P.tf = null; P.editName = false; render(); window.scrollTo(0, 0); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || e.isComposing) return;
  if (e.target.id === 'new-name') $('[data-act="add-tour"]').click();
  else if (e.target.id === 'nd-name') $('[data-act="deck-add"]').click();
  else if (e.target.id === 'tour-name') $('[data-act="name-save"]').click();
});

/* ---------------- 画像で保存 ---------------- */

function saveImage(t) {
  const font = getComputedStyle(document.body).fontFamily, S = 2, pad = 24, cp = 8;
  const C = { text: '#202122', sub: '#6b6b68', line: '#e3e3e0', strong: '#c9c9c4', win: '#1e7a46', lose: '#b3261e', band: '#f4f4f2' };
  const cv = document.createElement('canvas'), x = cv.getContext('2d');
  const F = (sz, w) => `${w || 400} ${sz}px ${font}`;
  const W = (s, f) => { x.font = f; return x.measureText(s).width; };
  const mine = v => deckName(t[v]);
  const heads = ['回戦', '相手のクラス', '相手の使用デッキ', '自分の選出', '先後', '結果'];
  const gameRow = (m, g, label, sub) => {
    const cls = [['1', m.o1], ['2', m.o2]].filter(q => q[1]).map(([k, c]) => ({ s: CLSN[c] || '', b: g.op === k }));
    return [{ s: label, r: 1, c: sub ? C.sub : C.text }, { cls }, { s: deckName(g.ot) }, { s: g.my ? mine(g.my) : '' }, { s: turnJa(g.turn) },
      { s: resJa(g.result), b: 1, c: g.result === 'win' ? C.win : g.result === 'lose' ? C.lose : C.text }];
  };
  const list = t.matches.flatMap((m, i) => m.fmt !== 'bo3' ? [gameRow(m, m.games[0], String(i + 1))]
    : [{ hdr: { n: i + 1, m, r: matchRes(m) } }, ...m.games.map((g, k) => gameRow(m, g, `${k + 1}戦`, 1))]);
  const rows = list.filter(r => !r.hdr);
  const hdrParts = h => [{ s: `${h.n}回戦`, f: F(14, 700), c: C.text }, { s: 'BO3', f: F(14), c: C.sub }, { s: clsPair(h.m), f: F(14), c: C.sub }, { s: `${h.r.w}-${h.r.l}`, f: F(14), c: C.text },
    { s: resJa(h.r.res), f: F(14, 700), c: h.r.res === 'win' ? C.win : C.lose }].filter(p => p.s);
  const hdrW = h => hdrParts(h).reduce((a, p) => a + W(p.s, p.f) + 16, cp);
  const sep = '・';
  const cellW = c => c.cls ? c.cls.reduce((a, q, i) => a + W(q.s, F(15, q.b ? 700 : 400)) + (i ? W(sep, F(15, 700)) : 0), 0) : W(c.s, F(15, c.b ? 700 : 400));
  const cw = heads.map((h, j) => Math.max(W(h, F(12, 600)), ...rows.map(r => cellW(r[j]))) + cp * 2);
  const tw = Math.max(cw.reduce((a, b) => a + b, 0), ...list.filter(r => r.hdr).map(r => hdrW(r.hdr)));
  const lab = '持ち込み', labW = W(lab, F(15)), da = mine('a'), db = mine('b');
  const mineW = labW + 32 + W(da, F(15, 700)) + 24 + W(db, F(15, 700));
  const title = t.name, titleW = W(title, F(18, 700));
  const width = Math.ceil(pad * 2 + Math.max(tw, mineW, titleW)), headH = 34, rowH = 42;
  const height = Math.ceil(pad + 30 + 16 + 28 + 18 + headH + rowH * list.length + pad);
  cv.width = width * S; cv.height = height * S; x.scale(S, S);
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, width, height); x.textBaseline = 'middle';
  let y = pad + 15;
  x.fillStyle = C.text; x.font = F(18, 700); x.fillText(title, pad, y);
  y += 15 + 16 + 14;
  x.font = F(15); x.fillText(lab, pad, y);
  let px = pad + labW + 32; x.font = F(15, 700); x.fillText(da, px, y); px += W(da, F(15, 700)) + 24; x.font = F(15, 700); x.fillText(db, px, y);
  y += 14 + 18;
  const line = (yy, c) => { x.fillStyle = c; x.fillRect(pad, yy, tw, 1); };
  let cx = pad; heads.forEach((h, j) => { x.fillStyle = C.sub; x.font = F(12, 600); x.fillText(h, cx + cp, y + headH / 2); cx += cw[j]; });
  y += headH; line(y - 1, C.strong);
  for (const r of list) {
    const my = y + rowH / 2; cx = pad;
    if (r.hdr) {
      x.fillStyle = C.band; x.fillRect(pad, y, tw, rowH - 1);
      let qx = pad + cp; for (const p of hdrParts(r.hdr)) { x.font = p.f; x.fillStyle = p.c; x.fillText(p.s, qx, my); qx += W(p.s, p.f) + 16; }
      y += rowH; line(y - 1, C.line); continue;
    }
    r.forEach((c, j) => {
      if (c.cls) {
        let qx = cx + cp;
        c.cls.forEach((q, i) => {
          if (i) { x.font = F(15, 700); x.fillStyle = C.text; x.fillText(sep, qx, my); qx += W(sep, F(15, 700)); }
          x.font = F(15, q.b ? 700 : 400); x.fillStyle = q.b ? C.text : C.sub; x.fillText(q.s, qx, my); qx += W(q.s, F(15, q.b ? 700 : 400));
        });
      } else { x.font = F(15, c.b ? 700 : 400); x.fillStyle = c.c || C.text; const w = W(c.s, x.font); x.fillText(c.s, c.r ? cx + cw[j] - cp - w : cx + cp, my); }
      cx += cw[j];
    });
    y += rowH; line(y - 1, C.line);
  }
  const a = document.createElement('a'); a.href = cv.toDataURL('image/png');
  a.download = `${title.replace(/[\\/:*?"<>|]/g, '_')}.png`; a.click();
}

P.data = load();
save();
render();
