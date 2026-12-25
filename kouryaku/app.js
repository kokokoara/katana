const D=window.DATA,IMG=window.IMG,$=s=>document.querySelector(s);
const OWNKEY='kouryaku_own',TODOKEY='kouryaku_todo';
const byShape=Object.fromEntries(D.shapes.map(s=>[s.k,s])),bySp=Object.fromEntries(D.spirits.map(s=>[s.n,s]));
const ELS=['炎','水','自然','光','闇'],MATS=['紅蓮鉄','水鏡鋼','古木鋼','白光銀','黒曜鉄'],BEATER={炎:'水',水:'自然',自然:'炎',光:'闇',闇:'光'};
const SCROLL=[['壱の巻','uchigatana chokuto nodachi tanto katate taiken hari eiha futoha heiban mikazuki namiha emoto'],['弐の巻','uchiwa konbo togetoge nokogiri kama ono tsuchi futamata mitsumata anaaki kakera muku'],['参の巻','d0 d1 d2 d3 d4 d5 d6 d7 d8 d9 star heart bolt'],['肆の巻','kasa kagi juji tate hasami shamoji mop ikari suzu trophy suna yumi boomer'],['伍の巻','cheese pizza banana ninjin kinoko soft uni fish tako kurage usagi ashiato tsuribari'],['陸の巻','ishi art tsubasa ie oukan ki yajirushi mugen rocket yukidaruma kumo']];
const scrollOf=k=>SCROLL.find(s=>s[1].split(' ').includes(k))?.[0];
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let own=Object.assign({sp:[],sh:[]},get(OWNKEY,{}));
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute"><linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#8fa6c4"/><stop offset="1" stop-color="#eef6ff"/></linearGradient></svg>');
const blade=(s,w)=>`<svg class="blade" viewBox="0 0 96 160" width="${w}" height="${w*1.6}" aria-hidden="true"><path fill="url(#steel)" d="${s.d}"/></svg>`;
const tier=v=>v>=64?'SS':v>=60?'S':v>=55?'A':v>=44?'B':'C';
const badge=s=>`<span class="badge">${s.e}</span><span class="badge rk">${s.r}</span>`;
const sc=v=>`<span class="sc">${v.toFixed(1)}<small>/10</small></span>`;
const ttl=t=>`<h2 class="ttl">${t}</h2>`;
const table=(head,rows)=>`<div class="tw"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const acc=(q,a)=>`<details><summary>${q}</summary><p>${a}</p></details>`;
const spImg=(s,cls='t')=>`<img loading="lazy" class="ic" src="${IMG[cls+s.a]}" alt="">`;
const spRow=(s,right,no)=>`<a class="row el${s.e}" href="#s/${encodeURIComponent(s.n)}">${no?`<span class="no">${no}</span>`:''}${spImg(s)}<span class="g"><b>${s.n}</b><br>${badge(s)}<small>${s.role.join('・')}</small></span>${right??sc(s.sc)}</a>`;
const shRow=(s,right,no)=>`<a class="row" href="#k/${s.k}">${no?`<span class="no">${no}</span>`:''}<span class="ic">${blade(s,30)}</span><span class="g"><b>${s.n}</b><br><span class="badge t${tier(s.v)}b">${tier(s.v)}</span><small>${s.sk}</small></span>${right??sc(s.sc)}</a>`;
const pct=v=>`<span class="pct">${v}<small>%</small></span>`;
const combo=c=>{const s=bySp[c.s],h=byShape[c.k];return `<div class="combo el${s.e}"><div class="pair"><a href="#k/${h.k}" aria-label="${h.n}">${blade(h,46)}</a><span class="x">×</span><a href="#s/${encodeURIComponent(s.n)}">${spImg(s,'a')}</a>${pct(c.v)}</div><div class="nm">${h.n} × ${s.n}</div>${badge(s)}</div>`};
const todayEl=()=>{const d=new Date();return ELS[((Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%5)+5)%5]};

/* ---- ページ ---- */
let q='';
function hits(){
  if(!q.trim())return '';
  const n=x=>x.toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)),w=n(q.trim());
  const sp=D.spirits.filter(s=>n(s.n+s.e+s.r+s.role.join('')+s.eff.join('')+s.d).includes(w)),sh=D.shapes.filter(s=>n(s.n+s.sk+s.sd+s.x.join('')).includes(w));
  return `<p class="lead">精霊 ${sp.length}件／形 ${sh.length}件</p>`+sp.slice(0,12).map(s=>spRow(s)).join('')+sh.slice(0,12).map(s=>shRow(s)).join('');
}
const P={};
P.top=()=>{const e=todayEl(),b=BEATER[e],best=D.spirits.filter(s=>s.e===b)[0];return `
<input id="q" type="search" placeholder="名前・効果で検索(例：回復、凍、ピザ)" aria-label="サイト内検索" value="${q.replace(/"/g,'&quot;')}"><div id="hits">${hits()}</div>
<div class="frame el${b}"><b class="m">今日の修行は <span class="badge el${e}">${e}</span>の3連戦</b><br><span class="badge">${b}</span>の刀で行くと威力1.3倍。クリアで<b>◇5＋コイン10</b>。<br><small>${b}の最上位は <a href="#s/${encodeURIComponent(best.n)}">${best.n}</a></small></div>
<a class="more" href="#tier">総組み合わせTier(4,125通り)</a><a class="more" href="#best10">編集部おすすめ組み合わせTOP10(作り方つき)</a>
<div class="index">${[['spirit','霊','精霊図鑑','55体の効果・入手'],['shape','刀','形図鑑','75種の能力・必殺'],['combo','合','最強組合せ','目的別'],['battle','戦','戦い方','操作・相性'],['forge','鍛','鍛え・ガチャ','確率と値段'],['farm','宝','ダイヤ・コイン','毎日の稼ぎ'],['boss','鬼','剣豪番付','全45戦'],['check','済','所持チェッカー','図鑑の埋まり具合']].map(([i,k,n,d])=>`<a href="#${i}"><b>${k}</b><span>${n}<small>${d}</small></span></a>`).join('')}</div>
<div class="frame"><b>12月26日の調整</b><br>鳳凰が復活した時の火柱のダメージが半分になりました。総組み合わせTierとTOP10は測り直し済みです。陸×鳳凰は勝率91%→87%。精霊ランキングは、総組み合わせTierと同じ対戦データ(全75形の平均勝率)に作り直しました。<a class="more" href="#tier">今のTierを見る</a></div>
<div class="frame"><b>初回ログイン特典(5日間)</b><br>1日目◇50／2日目コイン100／3日目玉鋼10／4日目コイン100／5日目◇50。前から遊んでいる人も新しく始める人も1日目から。ログインした日ごとに1日分ずつ進み、日が空いても続きから受け取れます。<br><small>◇は合計100(究極召喚20回分)。</small></div>
${ttl('始めたら最初にやること')}
<div class="frame">${[['はじまりのガチャを引く','一度きり無料。<b>限定精霊</b>が必ず1体。'],['当たった属性の刀を打つ','限定の勾玉は同じ属性か玉鋼の刀に宿せる(◇3)。'],['焼き入れは2秒で止める','完璧なら鍛え+4。'],['本日の修行を毎日クリア','ダイヤの主な収入源。'],['剣豪番付を炎の章から','ボス初制覇でコイン。章を完全制覇で◇3。']].map(([a,c],i)=>`<div class="step"><i>${i+1}</i><span><b>${a}</b><br>${c}</span></div>`).join('')}</div>
${ttl('精霊ランキング TOP10')}${D.spirits.slice(0,10).map((s,i)=>spRow(s,null,i+1)).join('')}<a class="more" href="#spirit">55体すべて見る</a>
${ttl('形ランキング TOP10')}${[...D.shapes].sort((a,b)=>b.v-a.v).slice(0,10).map((s,i)=>shRow(s,null,i+1)).join('')}<a class="more" href="#shape">75種すべて見る</a>
<p class="note">評価点と勝率は、ゲーム本体の対戦プログラムでCPU同士を戦わせた当サイト独自の集計です(2026年12月26日版)。人が操作すると結果は変わり、アップデートでも変わります。評価点は勝率を10点満点に換算したものです。精霊は全75形に宿した平均、形は精霊なしの対戦で出しています。</p>`};
let F={el:'全',r:'全',role:'全',sort:'評価'};
const chips=(key,list)=>`<div class="chips">${list.map(v=>`<button class="${ELS.includes(v)?'el'+v:''} ${F[key]===v?'on':''}" data-f="${key}" data-v="${v}">${v}</button>`).join('')}</div>`;
P.spirit=()=>{let l=D.spirits.filter(s=>(F.el==='全'||s.e===F.el)&&(F.r==='全'||s.r===F.r)&&(F.role==='全'||s.role.includes(F.role)));
if(F.sort==='発動が速い')l=[...l].sort((a,b)=>a.cd-b.cd);
return ttl('精霊図鑑')+'<p class="lead">順位は、全75形に宿した時の平均勝率。属性・レア度・役割で絞れる。</p>'+chips('el',['全',...ELS])+chips('r',['全','限定','S','A','B','C'])+chips('role',['全','攻撃','回復','防御','妨害'])+chips('sort',['評価','発動が速い'])+`<p class="lead">${l.length}体</p>`+l.map((s,i)=>spRow(s,F.sort==='評価'?null:`<span class="pct">約${s.cd}<small>秒</small></span>`,i+1)).join('')};
let H={view:'Tier',mat:0};
P.shape=()=>{let h=ttl('形図鑑')+`<div class="chips">${['Tier','威力順','耐久順','速さ順','長さ順','一覧'].map(v=>`<button class="${H.view===v?'on':''}" data-view="${v}">${v}</button>`).join('')}</div>`;
if(H.view==='Tier')h+=['SS','S','A','B','C'].map(t=>`<div class="tier t${t}"><div class="plate">${t}</div><div class="grid">${D.shapes.filter(s=>tier(s.v)===t).sort((a,b)=>b.v-a.v).map(s=>`<a href="#k/${s.k}">${blade(s,30)}<span>${s.n}</span></a>`).join('')}</div></div>`).join('')+'<p class="note">SS 勝率64%以上／S 60%以上／A 55%以上／B 44%以上／C 44%未満</p>';
else if(H.view==='一覧')h+=SCROLL.map(([n,k])=>`<h3 class="sub">${n}<small>コイン20</small></h3>`+k.split(' ').map(k=>byShape[k]&&shRow(byShape[k])).join('')).join('');
else{const i=['威力順','耐久順','速さ順','長さ順'].indexOf(H.view);h+=`<div class="chips">${MATS.map((m,j)=>`<button class="el${ELS[j]} ${H.mat===j?'on':''}" data-mat="${j}">${ELS[j]}</button>`).join('')}</div><p class="lead">${MATS[H.mat]}で見本の形を鍛え70点・焼き入れ完璧で打った値</p>`+[...D.shapes].sort((a,b)=>b.st[H.mat][i]-a.st[H.mat][i]).map((s,n)=>shRow(s,`<span class="pct">${s.st[H.mat][i]}</span>`,n+1)).join('')}
return h};
P.s=name=>{const s=bySp[name];if(!s)return P.spirit();const same=D.spirits.filter(x=>x.e===s.e),rank=D.spirits.indexOf(s)+1,has=own.sp.includes(s.n),i=D.spirits.indexOf(s),nb=[D.spirits[i-1],D.spirits[i+1]];
return `<a class="back" href="#spirit">精霊図鑑へ</a><div class="hd el${s.e}"><img class="art" src="${IMG['a'+s.a]}" alt=""><h2>${s.n}</h2>${badge(s)}<p>${s.d}</p></div>
<div class="stats"><div><small>評価</small>${sc(s.sc)}</div><div><small>順位</small><span class="pct">${rank}<small>/55</small></span></div><div><small>平均勝率</small>${pct(s.v)}</div></div>
<button class="ownb" data-own="sp" data-k="${s.n}" aria-pressed="${has}">${has?'所持している':'所持チェックを付ける'}</button>
${ttl('効果')}<div class="frame"><ul>${s.eff.map(e=>`<li>${e}</li>`).join('')}</ul></div>
${table(['役割','発動の間隔','属性'],[[s.role.join('・'),s.n==='鳳凰'||s.eff[0].includes('1対戦に1回')?'1対戦に1回':`約${s.cd}秒(±15%)`,`${s.e}(${BEATER[s.e]}に弱い)`]])}
<p class="note">${s.r==='限定'?'開始2秒ほどで現れる。':'開始6秒ほどで最初に現れる。'}自分がひるんでいる間は少し後回しになる。${s.r==='限定'?'':'鍛え25点未満の刀だと40%で居眠りする。'}</p>
${ttl('入手方法')}<div class="frame">${s.get}<br><small>宿せるのは${s.e}の刀か玉鋼の刀(勾玉の場合 ◇3)</small></div>
${ttl('相性のいい形 TOP5')}${s.sh.map(([k,v],n)=>shRow(byShape[k],pct(v),n+1)).join('')}
${ttl(s.e+'の精霊の中で')}${same.map((x,n)=>spRow(x,null,n+1)).join('')}
<div class="pn">${nb.map((x,j)=>x?`<a href="#s/${encodeURIComponent(x.n)}">${j?'次':'前'}の順位<b>${x.n}</b></a>`:'<span></span>').join('')}</div>`};
P.k=k=>{const s=byShape[k];if(!s)return P.shape();const rank=[...D.shapes].sort((a,b)=>b.v-a.v).indexOf(s)+1,has=own.sh.includes(k);
const mu=D.shapes.map((o,i)=>[o,s.mu[i]]).filter(x=>x[1]>=0).sort((a,b)=>b[1]-a[1]);
return `<a class="back" href="#shape">形図鑑へ</a><div class="hd">${blade(s,96)}<h2>${s.n}</h2><span class="badge t${tier(s.v)}b">${tier(s.v)}ランク</span></div>
<div class="stats"><div><small>評価</small>${sc(s.sc)}</div><div><small>順位</small><span class="pct">${rank}<small>/75</small></span></div><div><small>勝率</small>${pct(s.v)}</div></div>
<button class="ownb" data-own="sh" data-k="${k}" aria-pressed="${has}">${has?'図鑑に登録済み':'登録済みチェックを付ける'}</button>
${ttl('必殺技')}<div class="frame"><b class="m gold">${s.sk}</b><br>${s.sd}</div>
${s.x.length?ttl('特性')+`<div class="frame"><ul>${s.x.map(e=>`<li>${e}</li>`).join('')}</ul></div>`:''}
${ttl('削り方のコツ')}<div class="frame"><ul>${s.tips.map(t=>`<li>${t}</li>`).join('')}</ul>巻物は<b>${scrollOf(k)}</b>(コイン20)。型は◇1。</div>
${ttl('素材ごとの能力')}${table(['素材','威力','耐久','速さ','長さ'],MATS.map((m,i)=>[`<span class="badge el${ELS[i]}">${ELS[i]}</span>${m}`,...s.st[i]]))}<p class="note">見本の形・鍛え70点・焼き入れ完璧の場合。削り方で数値は変わる。</p>
${s.sp.length?ttl('相性のいい精霊')+s.sp.map(([n,v],i)=>spRow(bySp[n],pct(v),i+1)).join(''):ttl('おすすめ精霊')+D.spirits.slice(0,3).map((x,i)=>spRow(x,null,i+1)).join('')+'<p class="note">この形は個別の相性を集計していないため、総合上位を表示。</p>'}
${ttl('得意な相手')}${mu.slice(0,5).map(([o,v])=>shRow(o,pct(v))).join('')}
${ttl('苦手な相手')}${mu.slice(-5).reverse().map(([o,v])=>shRow(o,pct(v))).join('')}<p class="note">数字はこの形が勝つ割合。</p>`};
P.combo=()=>'<a class="more" href="#tier">総組み合わせTier(4,125通り)</a><a class="more" href="#best10">編集部おすすめTOP10(作り方つき)</a>'+ttl('最強の組み合わせ')+D.best.map(combo).join('')+ttl('初心者向け(C・Bの精霊)')+'<p class="lead">手に入りやすい精霊だけで組める。</p>'+D.beg.map(combo).join('')+
ttl('目的別おすすめ')+[['回復して粘りたい','回復'],['相手を止めたい','妨害'],['守りを固めたい','防御'],['攻め切りたい','攻撃']].map(([t,r])=>`<h3 class="sub">${t}</h3>`+D.spirits.filter(s=>s.role.includes(r)).slice(0,3).map(s=>spRow(s)).join('')).join('')+
ttl('属性ごとの本命')+ELS.map(e=>{const s=D.spirits.find(x=>x.e===e),k=byShape[s.sh[0][0]];return combo({k:k.k,s:s.n,v:s.sh[0][1]})}).join('');
P.battle=()=>ttl('操作方法')+table(['操作','技','使いどころ'],[['上へスワイプ','上段斬り','重い一撃。構えの上からでも45%通る。出は遅い'],['下へスワイプ','袈裟斬り','基本の斬り'],['右へスワイプ','突き','速くて遠くまで届く。威力は低め'],['左へスワイプ','飛び退く','間合いを取る'],['当たる直前にタップ','弾き返し','相手がよろける。直後は自分の技が速く出る'],['長押し','構え','上段以外は15%まで軽減'],['ゲージ満タンで','必殺技','形ごとに違う']])+
ttl('斬り方の性能')+table(['技','振りかぶり','威力','射程'],[['上段','約0.53秒','1.4倍','1.00'],['袈裟','約0.37秒','1.0倍','1.02'],['突き','約0.28秒','0.82倍','1.16']])+'<p class="note">速さが高いほど短く、重い刀ほど長くなる。</p>'+
ttl('勝つための仕組み')+`<div class="frame"><ul><li>弾きの受付は約0.2秒。空振りすると約0.4秒は弾き直せないので連打は禁物</li><li>必殺ゲージは最初25。約12秒で自然に満タン。当てると+6、斬られると+7</li><li>斬り合いが重なると鍔迫り合い。威力と重さが上の方が勝つ</li><li>重い刀は振りかぶり中、軽い一撃ではひるまない</li><li>耐久が0になると刃が折れ、威力75%・間合いも短くなる</li><li>同じ相手を続けて足止めはできない(約3秒の猶予)</li><li>制限時間は75秒。時間切れは残り体力が多い方の勝ち</li></ul></div>`+
ttl('属性の相性')+'<div class="cycle"><span class="badge el炎">炎</span>は<span class="badge el自然">自然</span>に強い<br><span class="badge el自然">自然</span>は<span class="badge el水">水</span>に強い<br><span class="badge el水">水</span>は<span class="badge el炎">炎</span>に強い<br><span class="badge el光">光</span>と<span class="badge el闇">闇</span>はお互いに強い<small>有利なら威力1.3倍。玉鋼(無属性)は相性なし。</small></div>'+
ttl('対戦モード')+table(['モード','内容'],[['自由対戦','CPUは、のんびり／ふつう／達人'],['本日の修行','日替わり属性の3連戦。敵の鍛えは約35→68→92'],['剣豪番付','5章45戦'],['友達対戦','合言葉で部屋を作る。コインを賭けることもできる(公開版のみ)']])+'<p class="note">賭け対戦は途中でやめると賭けたコインが相手に渡る。</p>'+
ttl('よくある質問')+[['すぐ負ける','まず自由対戦の「のんびり」で弾きの合図に慣れよう。苦手なら長押しの構えと突きだけでも戦える。'],['精霊が出てこない・寝ている','鍛え25点未満の刀は40%で居眠りする。鍛え直し(◇3)で点を上げよう。貧乏神に憑かれている間も精霊は沈黙する。'],['限定精霊が宿せない','その精霊と同じ属性の刀か、玉鋼の刀が必要。'],['刀がいっぱい','ショップで刀掛けを5本増やせる(コイン20)。いらない刀は手放すとコインになる。'],['コインをダイヤにできる？','できない。ダイヤ→コインの一方通行。'],['刀の形が思った名前にならない','形図鑑の「削り方のコツ」を参照。型(◇1)を使うと確実。'],['鍛え直すと精霊は消える？','鍛え直しは形も精霊もそのまま。点は下がることもある。精霊を変えるのは「引き直し」。']].map(a=>acc(...a)).join('')+
ttl('用語')+[['鍛え','鍛冶の点数(0〜100)。能力と精霊のレア度に影響'],['勾玉','精霊が入った玉。刀に宿して使う'],['継承','別の刀の精霊を移す。元の刀はなくなる'],['玉鋼','無属性の特別な鉄。限定精霊が宿ることがある'],['柄巻き','持ち手の飾り。強さは変わらない'],['図鑑','打った形と出会った精霊の記録']].map(a=>acc(...a)).join('');
P.forge=()=>ttl('鍛えのコツ')+`<div class="frame"><ul><li>輪が重なる瞬間に叩く。8回の平均が点数</li><li>早叩きすると1回ごとに−4点、2回目からヒビ(耐久が下がる)</li><li>焼き入れは<b>炉に入れてから2秒</b>で取り出すのが完璧。鍛え+4</li><li>早いと硬くて脆く、遅いと粘るが鈍る</li></ul></div>`+
ttl('鍛えの点と精霊の確率')+table(['鍛え','C','B','A','S'],[['88以上','10%','30%','35%','25%'],['55〜87','39.9%','35%','25%','0.1%'],['25〜54','79.8%','20%','0.1%','0.1%'],['24以下','99.7%','0.1%','0.1%','0.1%']])+'<p class="note">S狙いなら88点が分かれ目。引き直し(◇3)も同じ確率。</p>'+
ttl('刀の格')+table(['格','総合値','手放すと'],[['伝説','6800以上','コイン8'],['大業物','5200以上','コイン5'],['業物','3800以上','コイン3'],['良品','2600以上','コイン2'],['数打ち','2600未満','コイン1']])+'<p class="note">総合値は能力・鍛え・精霊のレア度・特殊な形の合計で、鍛えの点数とは別。</p>'+
ttl('素材')+table(['素材','属性','威力','耐久','速さ'],[['紅蓮鉄','炎','+12','−6','±0'],['水鏡鋼','水','±0','±0','+10(軽い)'],['古木鋼','自然','+2','+16','−5'],['白光銀','光','+6','+4','+4'],['黒曜鉄','闇','+18','−14','+2'],['玉鋼','無','全体0.9倍','',''] ])+
ttl('ガチャ')+table(['ガチャ','値段','中身'],[['はじまり','無料(1回だけ)','限定精霊5体のどれか'],['毎日の無料','無料(1日1回)','玉鋼1%・飾り79%・コイン20%'],['宝船','コイン30／10連280','同上'],['伝説召喚','コイン20／10連150','勾玉 S5%・A15%・B30%・残りC／玉鋼3%'],['究極召喚','◇5','限定15%(1体3%)、外れてもS30%かA70%']])+
`<div class="frame"><b class="m">天井</b><ul><li>伝説召喚：S勾玉は30回以内に確定</li><li>伝説召喚：玉鋼は40回以内に確定</li></ul><b class="m">コインが出たときの内訳</b><br>3枚 約61%／5枚 約28%／10枚 10%／30枚 約1%</div>`+
ttl('値段一覧')+table(['内容','値段'],[['刀を打つ(1日6本目から)','コイン10'],['型を手に入れる','◇1'],['相手の刀を写す','◇2'],['鍛え直し','◇3'],['精霊の引き直し','◇3'],['勾玉を宿す・継承','◇3'],['刀掛け +5本(最初は10本)','コイン20'],['巻物(全6巻)','各コイン20'],['飾り 並／珍しい／伝説','コイン100／250／500'],['柄巻き','コイン150・200／◇5'],['ダイヤ1→コイン20','1日3回まで']])+
ttl('飾り')+[['並','コイン100','光の粉・炎まとい・稲妻・桜吹雪・水泡・闇のもや・虹の光'],['珍しい','コイン250','雪の結晶・蛍火・紅葉・花火・白い羽根・氷柱・水流・翠風・蝶の舞・双鯉・満月・流星・紫雷・蒼炎・紅の花びら・菊花'],['伝説','コイン500','昇り龍・鳳凰の翼・銀河・後光・金龍・赤龍・青龍・白龍・黒龍・蒼炎の翼・氷の翼'],['非売品','番付の章ごほうび','炎帝の輪・水神の渦・森羅の翼・天照の翼・冥王の渦']].map(([a,b,c])=>acc(`${a}(${b})`,c)).join('')+'<p class="note">飾りは見た目だけで強さは変わらない。</p>';
P.farm=()=>{const t=get(TODOKEY,{}),day=new Date().toDateString(),done=t.day===day?t.done:[];return ttl('今日のチェックリスト')+'<div class="frame">'+['ログインする','無料ガチャを引く','無料で5本打つ(形を変える)','本日の修行をクリアする','いらない刀を手放す'].map((x,i)=>`<button class="check" data-todo="${i}" aria-pressed="${done.includes(i)}"><i></i>${x}</button>`).join('')+'</div>'+
ttl('ダイヤの集め方')+table(['方法','もらえる数','回数'],[['本日の修行','◇5','毎日'],['7日連続ログイン','◇1','7日ごと'],['図鑑に新しい形','◇1','全75'],['図鑑に新しい精霊','◇1','全55'],['1属性の通常精霊10体','◇2','×5属性'],['番付の章を完全制覇','◇3','×5章'],['50勝・100勝','各◇1','1回'],['初の伝説の刀・伝説の精霊','各◇1','1回']])+'<div class="frame">毎日分だけで<b>週に◇36</b>(修行35＋ログイン1)。究極召喚なら週7回ぶん。</div>'+
ttl('コインの集め方')+table(['方法','枚数'],[['ログイン','毎日5'],['本日の修行','毎日10'],['5本打って手放す','毎日 5〜40(格しだい)'],['番付ボス初制覇','10〜15(全部で177)'],['無料ガチャ','20%で3〜30'],['ダイヤを両替','◇1で20(1日3回)']])+
ttl('ためるまで何日？')+'<div class="frame"><label>ほしいコイン <input id="goal" type="number" inputmode="numeric" value="500" min="0"></label><p id="days"></p></div>'+
'<div class="frame"><b>初回ログイン特典(5日間)</b><br>1日目◇50／2日目コイン100／3日目玉鋼10／4日目コイン100／5日目◇50。前から遊んでいる人も新しく始める人も1日目から。ログインした日ごとに1日分ずつ進み、日が空いても続きから受け取れます。<br><small>◇は合計100(究極召喚20回分)。</small></div>'+ttl('使い道のおすすめ順')+`<div class="frame">${[['◇は「宿す」か究極召喚','限定精霊がいないなら究極召喚。欲しい精霊の勾玉があるなら宿す。'],['コインは伝説召喚の10連','1回あたり15枚で単発より25%お得。'],['飾りは後回し','強さは変わらない。']].map(([a,c],i)=>`<div class="step"><i>${i+1}</i><span><b>${a}</b><br>${c}</span></div>`).join('')}</div>`};
P.boss=()=>ttl('剣豪番付 全45戦')+`<div class="frame">★は、制覇／ボス戦を体力半分以上で勝つ／有利な属性でボスに勝つ、の3つ。章の15個を集めると完全制覇(◇3＋非売品の飾り)。<br>称号：剣士9・達人18・剣豪27・剣聖36・天下無双45</div>`+[['炎','fire','炎帝の輪'],['水','water','水神の渦'],['自然','nature','森羅の翼'],['光','light','天照の翼'],['闇','dark','冥王の渦']].map(([e,f,rw],c)=>{const u=D.boss[c*3].use;return `<div class="chap el${e}" style="--bg:url(${IMG['s_'+f]})"><h3>${e}の章</h3><span><span class="badge el${u}">${u}の刀</span>で挑む</span></div><p class="note">ごほうび：${rw}</p>`+D.boss.slice(c*3,c*3+3).map((b,j)=>`<div class="boss"><img loading="lazy" src="${IMG['b'+(c*3+j+1)]}" alt=""><div><small>${b.place}</small><br><b>${b.n}</b><div class="st" aria-label="強さ${b.star}">${'★'.repeat(b.star)}<i>${'★'.repeat(5-b.star)}</i></div><small>「${b.line}」</small></div></div><details><summary>3戦の中身と対策</summary>${table(['戦','相手の刀','敵の鍛え','敵の力'],b.floors.map((x,n)=>[n===2?'ボス':n+1,n===2?`<a href="#k/${b.key}">${x.w}</a>`:x.w,x.forge,x.pw+'%']))}<p>報酬：コイン${b.coin}(初制覇)<br>ボス戦で勝率が高い形</p>${b.top.map(k=>shRow(byShape[k])).join('')}</details>`).join('')}).join('')+'<p class="note">「敵の力」は相手の威力と耐久の倍率。</p>';
P.check=()=>{const sp=D.spirits.filter(s=>own.sp.includes(s.n)),sh=D.shapes.filter(s=>own.sh.includes(s.k));
const pairs=[];for(const s of sp)for(const[k,v]of s.sh)if(own.sh.includes(k))pairs.push({s:s.n,k,v});pairs.sort((a,b)=>b.v-a.v);
const bar=(n,a,b)=>`<div class="meter"><b>${n}</b><b class="gold">${a}/${b}(${Math.floor(a/b*100)}%)</b><span class="bar"><s style="width:${a/b*100}%"></s></span><small>残り${b-a}。埋めると◇${b-a}</small></div>`;
return ttl('所持チェッカー')+'<p class="lead">タップで記録。この端末のブラウザに保存される。</p><div class="frame">'+bar('精霊',sp.length,55)+bar('形',sh.length,75)+'</div>'+
ttl('持っている中の最強')+(pairs.length?pairs.slice(0,5).map(combo).join(''):sp.length?spRow(sp[0])+'<p class="note">形にもチェックを付けると組み合わせが出る。</p>':'<p class="lead">下でチェックを付けると表示される。</p>')+
ttl('精霊')+ELS.map(e=>`<h3 class="sub"><span class="badge el${e}">${e}</span>${sp.filter(s=>s.e===e&&s.r!=='限定').length}/10</h3><div class="pick">${D.spirits.filter(s=>s.e===e).map(s=>`<button data-own="sp" data-k="${s.n}" aria-pressed="${own.sp.includes(s.n)}">${spImg(s)}<span>${s.n}</span></button>`).join('')}</div>`).join('')+
ttl('形')+`<div class="pick">${D.shapes.map(s=>`<button data-own="sh" data-k="${s.k}" aria-pressed="${own.sh.includes(s.k)}">${blade(s,26)}<span>${s.n}</span></button>`).join('')}</div>`};

const BEST10=[{"s":"滅龍バハムート","k":"namiha","v":88,"h":"長期戦の王","c":"成龍になる9秒まで粘れば主導権はこちら。序盤は無理に攻めず、構えと弾きで時間を使う。","p":"序盤は守る、後半で攻める"},{"s":"死神","k":"pizza","v":88,"h":"一撃と封印","c":"大ダメージと精霊封じを兼ねる。ピザ型の必殺は打ち上げと大やけど。当てたあとのやけども削りになる。","p":"やけどを入れて削る"},{"s":"召喚士カノン","k":"bolt","v":88,"h":"手数で押す","c":"精霊が2体ずつ来るので画面がにぎやか。稲妻型は当てるたびに痺れるから、こまめに斬って止める。","p":"軽い斬りを何度も当てる"},{"s":"鳳凰","k":"d6","v":87,"h":"復活でねばる","c":"倒れても一度立て直せる。復活時の火柱は弱くなったので、反撃より「もう一回ぶんの体力」と考える。六連斬りはゲージが溜まったら使って押し切る。","p":"弾きが苦手でも勝ちを拾いやすい"},{"s":"首無し武者","k":"uni","v":86,"h":"手に入りやすい代表","c":"TOP10で唯一のBランク。ウニ型は防がれてもダメージが入るので、反撃の構えと合わせて相手は手を出しにくい。","p":"まずはここから"},{"s":"時の天使","k":"mugen","v":85,"h":"時間を止める","c":"時を止めている間に3回斬り込む。無限型の六連斬りを重ねれば一気に押し込める。","p":"止まった隙に必殺"},{"s":"貧乏神ビン爺","k":"suzu","v":85,"h":"痺れてじわじわ","c":"相手を弱らせながら、鈴型の響きで足を止める。移し返されないよう、攻めすぎない。","p":"守りながら痺れさせる"},{"s":"黒九尾","k":"rocket","v":84,"h":"回復しながら突く","c":"9回攻撃の半分を回復できる。ロケット型は突きが強いので、突き中心で間合いを保つ。","p":"突きを軸にする"},{"s":"丁半河童","k":"anaaki","v":84,"h":"運も実力","c":"賽の目しだいで爆発力が出る。穴あきの笛で相手が踊れば、まとめて斬り込む好機。","p":"相手が踊ったら上段"},{"s":"化け狸ぽん吉","k":"d8","v":82,"h":"相手を無力化","c":"大根にしている4秒は相手の必殺も出ない。その間に八連斬りを合わせたい。","p":"大根の間が攻め時"}];
function howGet(s){
  if(s.r==='限定')return ['はじまりのガチャ(1/5)か究極召喚で勾玉を入手し、刀に宿す(◇3)。玉鋼の刀を打って宿ることもある',`究極召喚で狙うと1回3%。平均33回(約◇165)なので、引けていない人は別の順位を先に`];
  if(s.r==='S')return ['鍛え88点以上で打つ。違う精霊が出たら引き直し(◇3)',`この1体が出る確率は1回約8%(S 25%を3体で分ける)。平均12回ほどかかる`];
  return ['鍛え25点以上で打つ。違う精霊が出たら引き直し(◇3)',`鍛え55〜87点で1回約18%と一番狙いやすい`];
}
P.best10=()=>ttl('編集部おすすめTOP10')+'<p class="lead">開発(作り方)つき。CPU対戦を各800戦して順位を決定。精霊と形は重複なし。</p>'+BEST10.map((c,i)=>{const s=bySp[c.s],k=byShape[c.k],m=ELS.indexOf(s.e),[how,odds]=howGet(s),mat=MATS[m]+(s.r==='限定'?'(または玉鋼)':''),sub=k.sp.map(x=>bySp[x[0]]).find(x=>x&&x.n!==s.n&&['A','B','C'].includes(x.r));
return `<article class="pick10 el${s.e}"><h3 class="sub">${i+1}位　${c.h}</h3>${combo(c)}<div class="frame"><b class="m gold">編集部コメント</b><br>${c.c}</div>
${table(['開発','内容'],[['1 素材',mat],['2 削る',k.tips.join('。')+`<br><small>${scrollOf(c.k)}／型◇1</small>`],['3 鍛える',(s.r==='S'?'88点以上':s.r==='限定'?'高いほど強い':'55点以上')+'。焼き入れは2秒'],['4 精霊',how+`<br><small>${odds}</small>`],['完成の目安',`威力${k.st[m][0]}／耐久${k.st[m][1]}／速さ${k.st[m][2]}／長さ${k.st[m][3]}<br><small>鍛え70点の場合</small>`],['戦い方',c.p]])}
${sub?`<p class="note">代わりの精霊：<a href="#s/${encodeURIComponent(sub.n)}">${sub.n}</a>(${sub.e}・${sub.r})。素材は${MATS[ELS.indexOf(sub.e)]}に変える</p>`:''}</article>`}).join('')+'<a class="more" href="#tier">全4,125通りのTierを見る</a><p class="note">人が操作すると結果は変わります。</p>';

/* ---- 全組み合わせ ---- */
const C=window.COMBO;
const ALL=[];D.spirits.forEach(s=>C[s.n].forEach((v,i)=>ALL.push({s,k:D.shapes[i],v})));ALL.sort((a,b)=>b.v-a.v);
const ctier=v=>v>=83?'SS':v>=75?'S':v>=64?'A':v>=51?'B':v>=37?'C':'D';
/* 各ページの相性・組み合わせも同じ数字にそろえる */
D.spirits.forEach(s=>s.sh=ALL.filter(x=>x.s===s).slice(0,5).map(x=>[x.k.k,x.v]));
D.shapes.forEach(k=>k.sp=ALL.filter(x=>x.k===k).slice(0,5).map(x=>[x.s.n,x.v]));
const uniq=(l,n)=>{const us=new Set,uk=new Set,o=[];for(const x of l){if(us.has(x.s.n)||uk.has(x.k.k))continue;us.add(x.s.n);uk.add(x.k.k);o.push({s:x.s.n,k:x.k.k,v:x.v});if(o.length===n)break}return o};
D.best=uniq(ALL,D.best.length);D.beg=uniq(ALL.filter(x=>x.s.r==='B'||x.s.r==='C'),D.beg.length);
let T={tier:'SS',sp:'',sh:'',el:'全',r:'全',own:false,n:50};
const opt=(v,l,cur)=>`<option value="${v}" ${v===cur?'selected':''}>${l}</option>`;
P.tier=()=>{const base=ALL.filter(x=>(!T.sp||x.s.n===T.sp)&&(!T.sh||x.k.k===T.sh)&&(T.el==='全'||x.s.e===T.el)&&(T.r==='全'||x.s.r===T.r)&&(!T.own||own.sp.includes(x.s.n)&&own.sh.includes(x.k.k)));
const list=T.tier==='全'?base:base.filter(x=>ctier(x.v)===T.tier);
return ttl('総組み合わせTier')+'<p class="lead">形75種×精霊55体＝4,125通り。素材は精霊と同じ属性。</p>'+
`<select id="tsp" aria-label="精霊で絞る">${opt('','精霊：すべて',T.sp)}${D.spirits.map(s=>opt(s.n,`${s.n}(${s.e}・${s.r})`,T.sp)).join('')}</select><select id="tsh" aria-label="形で絞る">${opt('','形：すべて',T.sh)}${D.shapes.map(s=>opt(s.k,s.n,T.sh)).join('')}</select>`+
[['el',['全',...ELS]],['r',['全','限定','S','A','B','C']]].map(([k,l])=>`<div class="chips">${l.map(v=>`<button class="${ELS.includes(v)?'el'+v:''} ${T[k]===v?'on':''}" data-t="${k}" data-v="${v}">${v}</button>`).join('')}</div>`).join('')+
`<button class="ownb" data-t="own" aria-pressed="${T.own}">所持チェックした物だけで見る</button>`+
`<div class="chips">${['SS','S','A','B','C','D','全'].map(t=>`<button class="${T.tier===t?'on':''}" data-t="tier" data-v="${t}">${t}<small>${t==='全'?base.length:base.filter(x=>ctier(x.v)===t).length}</small></button>`).join('')}</div>`+
(list.length?list.slice(0,T.n).map(x=>`<div class="cr el${x.s.e}"><span class="badge t${ctier(x.v)}b">${ctier(x.v)}</span><a href="#k/${x.k.k}">${blade(x.k,20)}<span>${x.k.n}</span></a><span class="x">×</span><a href="#s/${encodeURIComponent(x.s.n)}">${spImg(x.s)}<span>${x.s.n}</span></a>${pct(x.v)}</div>`).join(''):'<p class="lead">この条件の組み合わせはない。ほかのランクを選んでください。</p>')+
(list.length>T.n?`<button class="ownb" data-t="more">さらに50件(残り${list.length-T.n})</button>`:'')+
'<p class="note">SS 勝率83%以上／S 75%以上／A 64%以上／B 51%以上／C 37%以上／D 37%未満。CPU対戦を各200戦(上位200組は800戦)。数%の差は誤差の範囲。</p>'};
document.addEventListener('change',e=>{if(e.target.id==='tsp')T.sp=e.target.value;else if(e.target.id==='tsh')T.sh=e.target.value;else return;T.tier='全';T.n=50;render(true)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;const{t,v}=b.dataset;if(t==='more')T.n+=50;else{T.n=50;if(t==='own'){T.own=!T.own;T.tier='全'}else T[t]=v}render(true)});
/* ---- 移動 ---- */
const TABS=[['top','城','トップ'],['spirit','霊','精霊'],['shape','刀','形'],['battle','戦','戦い方'],['forge','鍛','鍛え'],['farm','宝','集め方'],['boss','鬼','番付']];
$('#nav').innerHTML=TABS.map(([id,k,n])=>`<a href="#${id}" data-tab="${id}"><b>${k}</b>${n}</a>`).join('');
const route=()=>{const [id,...r]=location.hash.slice(1).split('/');return [P[id]?id:'top',decodeURIComponent(r.join('/'))]};
const pos={};let cur=location.hash;
function days(){const g=$('#goal');if(!g)return;const v=Math.max(0,+g.value||0);$('#days').innerHTML=`ログイン＋修行＋刀の手放し(毎日約25枚)で<b class="gold">約${Math.ceil(v/25)}日</b><br>ダイヤ両替(1日3回)も足すと<b class="gold">約${Math.ceil(v/85)}日</b><small>(両替は1日◇3を使う)</small>`}
function render(keep){const [id,a]=route(),y=scrollY;$('#view').innerHTML=P[id](a);$('#hero').style.display=id==='top'?'':'none';
  const tab={s:'spirit',k:'shape',combo:'top',check:'top',best10:'top',tier:'top'}[id]||id;
  document.querySelectorAll('nav a').forEach(x=>{const on=x.dataset.tab===tab;x.classList.toggle('on',on);on?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current')});
  days();scrollTo(0,keep?y:0)}
addEventListener('hashchange',()=>{pos[cur]=scrollY;cur=location.hash;render();if(pos[cur]&&!/^#[sk]\//.test(cur))scrollTo(0,pos[cur])});
$('#hero').style.backgroundImage=`url(${IMG.s_fire})`;document.querySelectorAll('[data-img]').forEach(e=>e.src=IMG[e.dataset.img]);
document.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;$('#hits').innerHTML=hits()}else if(e.target.id==='goal')days()});
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.f){F[d.f]=d.v}else if(d.view){H.view=d.view}else if(d.mat){H.mat=+d.mat}
  else if(d.own){const l=own[d.own];own[d.own]=l.includes(d.k)?l.filter(x=>x!==d.k):[...l,d.k];put(OWNKEY,own)}
  else if(d.todo){const day=new Date().toDateString(),t=get(TODOKEY,{});let l=t.day===day?t.done:[];const i=+d.todo;l=l.includes(i)?l.filter(x=>x!==i):[...l,i];put(TODOKEY,{day,done:l})}
  else return;
  render(true)});
render();
