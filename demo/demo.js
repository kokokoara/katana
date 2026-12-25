/* ---------- テストプレイ(全ての形×精霊) ---------- */
(() => {
  document.head.append(h('style', {}, 'nav{display:none!important}.dgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-height:60vh;overflow:auto}.dgrid button{padding:6px 2px;font-size:11px;line-height:1.3;display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0}.dgrid img{width:56px;height:56px;object-fit:contain}.dchips{display:flex;flex-wrap:wrap;gap:4px}.dchips button{padding:6px 10px;font-size:13px;flex:1}'));
  const SHAPES = Object.keys(K.TYPES);
  const SPS = [...BANK.ELS.flatMap((e, el) => K.SPIRITS[el].map((s, i) => ({ el, i, name: s[0] }))), ...K.LIMITED.map((s, el) => ({ el, i: 50 + el, name: s[0], limited: true }))];
  const masks = {}; const maskOf = k => masks[k] || (masks[k] = sampleMask(k));
  const rand = n => Math.random() * n | 0;
  const pickRandom = () => { const s = SPS[rand(SPS.length)]; return { k: SHAPES[rand(SHAPES.length)], el: s.el, i: s.i, tama: false, forge: 100 }; };
  const valid = c => c && SHAPES.includes(c.k) && SPS.some(s => s.el === c.el && s.i === c.i);
  const saved = store.get('demo_sel', {});
  const sel = { me: valid(saved.me) ? saved.me : { k: 'd6', el: 0, i: 0, tama: false, forge: 100 }, foe: valid(saved.foe) ? saved.foe : pickRandom(), level: saved.level ?? 1 };
  // 玉鋼の精霊番号は 属性×10＋番号。限定はそのまま
  const swordOf = c => ({ mask: maskOf(c.k), mat: c.tama ? K.NONE : c.el, forge: c.forge, cracks: 0, quench: 50, name: '', sp: c.i >= 50 || !c.tama ? c.i : c.el * 10 + c.i });
  const save = () => store.set('demo_sel', sel);
  const redraw = () => { save(); closeModal(); show('title'); };

  const chooseShape = c => modal(h('b', {}, `形を選ぶ(全${SHAPES.length}種)`),
    h('div', { class: 'dgrid' }, SHAPES.map(k => h('button', { class: k === c.k ? 'on' : '', onclick: () => { c.k = k; redraw(); } }, thumb(swordOf({ ...c, k })), K.TYPES[k][0]))),
    h('button', { onclick: closeModal }, '閉じる'));
  let elTab = 0;
  const chooseSpirit = c => {
    const list = SPS.filter(s => elTab === 5 ? s.limited : !s.limited && s.el === elTab);
    modal(h('b', {}, `精霊を選ぶ(全${SPS.length}体)`),
      h('div', { class: 'dchips' }, [...BANK.ELS, '限定'].map((n, t) => h('button', { class: t === elTab ? 'on' : '', onclick: () => { elTab = t; chooseSpirit(c); } }, n))),
      h('div', { class: 'dgrid' }, list.map(s => h('button', { class: s.i === c.i && s.el === c.el ? 'on' : '', onclick: () => { c.el = s.el; c.i = s.i; redraw(); } }, spiritImg(s.name), s.name))),
      h('button', { onclick: closeModal }, '閉じる'));
  };
  const row = (items, cur, fn) => h('div', { class: 'row' }, items.map(([v, n]) => h('button', { class: v === cur ? 'on' : '', onclick: () => { fn(v); redraw(); } }, n)));
  const side = (title, key) => { const c = sel[key]; return [
    h('b', {}, title),
    cardFor(swordOf(c), () => chooseShape(c)),
    h('div', { class: 'row' }, h('button', { onclick: () => chooseShape(c) }, '形を選ぶ'), h('button', { onclick: () => { elTab = c.i >= 50 ? 5 : c.el; chooseSpirit(c); } }, '精霊を選ぶ'), h('button', { onclick: () => { Object.assign(c, pickRandom()); redraw(); } }, 'おまかせ')),
    row([[false, '属性の鉄'], [true, '玉鋼']], c.tama, v => { c.tama = v; }),
    row([[30, '鍛え30'], [70, '鍛え70'], [100, '鍛え100']], c.forge, v => { c.forge = v; }),
  ]; };
  const fightNow = watch => { save(); store.set('level', sel.level); foe = { type: 'sword', sw: swordOf(sel.foe) }; show('battle', swordOf(sel.me), foe.sw, null, null, watch); };

  SCREENS.title = SCREENS.setup = el => {
    el.append(h('header', {}, h('h2', {}, 'テストプレイ'), help(HOWTO)), h('div', { class: 'scroll col' },
      h('div', { class: 'sub' }, '全ての形と精霊を自由に試せます。本編のコインやセーブは変わりません。'),
      ...side('自分の刀', 'me'), ...side('相手の刀', 'foe'),
      h('b', {}, '相手の腕前'), row([[0, 'のんびり'], [1, 'ふつう'], [2, '達人']], sel.level, v => { sel.level = v; }),
      h('button', { class: 'main', onclick: () => fightNow(false) }, '勝負！'),
      h('button', { onclick: () => fightNow(true) }, '観戦する(CPU同士)')));
  };
})();
