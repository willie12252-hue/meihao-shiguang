// 美好蒔光：第一次使用的引導設定＋畫面上逐步指引
(function () {
  const TX = {
    zh: { step: '{a} / {b}', next: '下一步', skip: '略過', back: '上一步', done: '完成', start: '開始使用',
      q1: '怎麼稱呼你？', h1: '會顯示在分享圖上，之後可以改。', p1: '例如：小美',
      q2: '你的生日是？', h2: '用來算你已經走過、還有多少天。不想填可以略過。',
      q3: '想活到幾歲？', h3: '首頁會顯示倒數天數。不設定就只顯示已經走過幾天。', none: '不設定', other: '自己填',
      q4: '寫下第一個願望', h4: '這輩子一定要做的一件事是什麼？', p4: '我想要…', cat: '分類', orTpl: '沒靈感？從主題清單挑',
      tips: [
        ['#addBtn', '按這裡寫下新願望', '想到什麼就記下來，分類、預算、幾歲前完成都能填。'],
        ['.it, .yr', '點一下願望看細節', '可以加小步驟（里程碑），一步一步推進：想望 → 規劃 → 進行中 → 完成。'],
        ['.tab[data-v=list]', '清單', '所有願望都在這裡，可以依分類、狀態篩選。'],
        ['.tab[data-v=ideas]', '靈感', '沒靈感就來這裡，有主題清單可以一鍵整組加入。'],
        ['.tab[data-v=wall]', '回憶', '完成願望時放一張照片、寫下心得，會貼在回憶牆。'],
        ['.tab[data-v=me]', '我的', '改暱稱、生日、語言，看成就徽章，分享整份清單。'],
        ['#loginBtn', '登入同步', '登入 Google 後，清單會存到雲端，換手機也不會不見。']
      ] },
    en: { step: '{a} / {b}', next: 'Next', skip: 'Skip', back: 'Back', done: 'Done', start: 'Get started',
      q1: 'What should we call you?', h1: 'Shown on your share images. You can change it later.', p1: 'e.g. Amy',
      q2: 'When is your birthday?', h2: 'Used to count the days you have lived and have left. You can skip this.',
      q3: 'Live to what age?', h3: 'Home shows a countdown. If not set, it shows the days you have lived.', none: 'Not set', other: 'Other',
      q4: 'Write your first wish', h4: 'What is one thing you must do in this life?', p4: 'I want to…', cat: 'Category', orTpl: 'Need ideas? Pick a theme list',
      tips: [
        ['#addBtn', 'Add a new wish here', 'Write it down — category, budget and target age are optional.'],
        ['.it, .yr', 'Tap a wish for details', 'Add milestones and move it along: Wish → Planned → Doing → Done.'],
        ['.tab[data-v=list]', 'List', 'All your wishes, with category and status filters.'],
        ['.tab[data-v=ideas]', 'Ideas', 'Browse ideas and add whole theme lists in one tap.'],
        ['.tab[data-v=wall]', 'Memories', 'Add a photo and a note when you finish a wish.'],
        ['.tab[data-v=me]', 'Me', 'Nickname, birthday, language, badges and sharing your list.'],
        ['#loginBtn', 'Sign in to sync', 'Sign in with Google to keep your list in the cloud.']
      ] },
    ja: { step: '{a} / {b}', next: '次へ', skip: 'スキップ', back: '戻る', done: '完了', start: 'はじめる',
      q1: 'なんと呼べばいい？', h1: 'シェア画像に表示されます。あとで変更できます。', p1: '例：ミキ',
      q2: '誕生日は？', h2: '生きてきた日数・残りの日数を計算します。スキップもできます。',
      q3: '何歳まで生きたい？', h3: 'ホームにカウントダウンを表示します。', none: '設定しない', other: '自分で入力',
      q4: '最初のやりたいことを書こう', h4: '人生で絶対やりたいことは？', p4: 'やりたいこと…', cat: 'カテゴリ', orTpl: 'テーマリストから選ぶ',
      tips: [
        ['#addBtn', 'ここで新しく書く', 'カテゴリや予算、何歳までにも記録できます。'],
        ['.it, .yr', 'タップで詳細', 'マイルストーンを追加して、やりたい → 計画中 → 進行中 → 達成 と進めます。'],
        ['.tab[data-v=list]', 'リスト', 'すべてのやりたいことを絞り込みできます。'],
        ['.tab[data-v=ideas]', 'アイデア', 'テーマリストをまとめて追加できます。'],
        ['.tab[data-v=wall]', '思い出', '達成したら写真と感想を残しましょう。'],
        ['.tab[data-v=me]', 'マイ', 'ニックネーム・誕生日・言語・バッジ・リストのシェア。'],
        ['#loginBtn', 'ログインして同期', 'Google でログインするとクラウドに保存されます。']
      ] },
    ko: { step: '{a} / {b}', next: '다음', skip: '건너뛰기', back: '이전', done: '완료', start: '시작하기',
      q1: '어떻게 불러 드릴까요?', h1: '공유 이미지에 표시돼요. 나중에 바꿀 수 있어요.', p1: '예: 지민',
      q2: '생일이 언제예요?', h2: '살아온 날과 남은 날을 계산해요. 건너뛰어도 돼요.',
      q3: '몇 살까지 살고 싶어요?', h3: '홈에 카운트다운이 표시돼요.', none: '설정 안 함', other: '직접 입력',
      q4: '첫 번째 버킷리스트', h4: '이번 생에 꼭 하고 싶은 일은?', p4: '하고 싶은 일…', cat: '분류', orTpl: '테마 리스트에서 고르기',
      tips: [
        ['#addBtn', '여기서 새로 적기', '분류, 예산, 목표 나이도 적을 수 있어요.'],
        ['.it, .yr', '눌러서 자세히 보기', '마일스톤을 추가하고 하고 싶음 → 계획 → 진행 중 → 완료로 진행해요.'],
        ['.tab[data-v=list]', '리스트', '모든 버킷리스트를 분류·상태별로 볼 수 있어요.'],
        ['.tab[data-v=ideas]', '아이디어', '테마 리스트를 한 번에 추가할 수 있어요.'],
        ['.tab[data-v=wall]', '추억', '완료하면 사진과 소감을 남겨요.'],
        ['.tab[data-v=me]', '마이', '닉네임, 생일, 언어, 배지, 리스트 공유.'],
        ['#loginBtn', '로그인하고 동기화', 'Google로 로그인하면 클라우드에 저장돼요.']
      ] }
  };
  const B = () => window.BL, S = () => B().st;
  const t = () => TX[S().lang] || TX.zh;
  const esc = s => B().esc(s);

  const css = document.createElement('style');
  css.textContent = `
#onb{position:fixed;inset:0;max-width:480px;margin:0 auto;z-index:45;background:var(--bg);display:none;flex-direction:column;overflow:hidden}
#onb.on{display:flex}
#onb .art{height:32vh;min-height:190px;flex:none;display:flex;align-items:flex-end;justify-content:center;padding-bottom:8px;background:linear-gradient(#bfe9ea,var(--bg))}#onb .art img{width:min(46vw,190px);height:auto;border-radius:50%;box-shadow:0 10px 26px -10px rgba(20,80,90,.45);border:5px solid #fff;animation:up .4s}
#onb .bd{flex:1;padding:6px 26px calc(env(safe-area-inset-bottom) + 22px);display:flex;flex-direction:column;overflow:auto}
#onb .dots{display:flex;gap:6px;margin-bottom:14px}#onb .dots i{height:6px;flex:1;border-radius:9px;background:var(--line)}#onb .dots i.on{background:var(--skyd)}
#onb h2{font-size:26px;margin:0 0 6px}#onb .hint{margin:0 0 18px;color:var(--soft);font-size:15px}
#onb input{width:100%;font-size:19px;padding:14px 16px;border-radius:16px;border:1.5px solid var(--line);background:#fff;-webkit-appearance:none;appearance:none;box-sizing:border-box;color:var(--ink)}
#onb .chs{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 12px}
#onb .ch{border:1.5px solid var(--line);background:#fff;border-radius:999px;padding:9px 16px;font-size:16px;color:var(--ink)}
#onb .ch.on{background:var(--skyd);color:#fff;border-color:var(--skyd)}
#onb .lbl{font-size:14px;color:var(--soft);margin:16px 0 6px}
#onb .nav{margin-top:auto;padding-top:18px;display:flex;gap:10px;align-items:center}
#onb .nav .btn{flex:1;font-size:18px;padding:14px}#onb .nav .ghost{flex:none;padding:14px 18px}
#onb .tplk{background:none;border:0;color:var(--skyd);font-size:15px;text-decoration:underline;margin-top:14px;align-self:flex-start;padding:4px 0}
#coach{position:fixed;inset:0;z-index:46;display:none}#coach.on{display:block}
#coach .hole{position:fixed;border-radius:18px;box-shadow:0 0 0 9999px rgba(18,40,50,.62);transition:all .35s;pointer-events:none;outline:3px solid #ffd76a;outline-offset:3px}
#coach .tip{position:fixed;left:16px;right:16px;max-width:448px;margin:0 auto;background:var(--bg);border-radius:20px;padding:16px 18px;box-shadow:0 14px 40px -10px rgba(0,0,0,.45);transition:top .35s}
#coach .tip b{font-size:19px;display:block;margin-bottom:4px}#coach .tip p{margin:0 0 12px;color:var(--soft);font-size:15px;line-height:1.55}
#coach .tip .row{display:flex;align-items:center;gap:10px}#coach .tip .row span{margin-right:auto;font-size:13px;color:var(--soft)}
`;
  document.head.appendChild(css);
  const box = document.createElement('div'); box.id = 'onb'; document.body.appendChild(box);
  const coach = document.createElement('div'); coach.id = 'coach'; coach.innerHTML = '<div class="hole"></div><div class="tip"></div>'; document.body.appendChild(coach);

  let step = 0, after = null, wish = { t: '', c: 'travel' }, goTpl = false;
  const N = 4;
  const dots = () => `<div class="dots">${Array.from({ length: N }, (_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>`;

  function draw() {
    const x = t(), st = S(), L = B().L();
    let body = '';
    if (step === 0) body = `<h2>${esc(x.q1)}</h2><p class="hint">${esc(x.h1)}</p><input id="oNick" maxlength="20" placeholder="${esc(x.p1)}" value="${esc(st.nick)}">`;
    if (step === 1) body = `<h2>${esc(x.q2)}</h2><p class="hint">${esc(x.h2)}</p><input id="oBday" type="date" value="${esc(st.bday)}">`;
    if (step === 2) body = `<h2>${esc(x.q3)}</h2><p class="hint">${esc(x.h3)}</p><div class="chs" id="oLife">${[70, 80, 90, 100].map(n => `<button class="ch ${st.life === n ? 'on' : ''}" data-n="${n}">${n}</button>`).join('')}<button class="ch ${!st.life ? 'on' : ''}" data-n="0">${esc(x.none)}</button></div><div class="lbl">${esc(x.other)}</div><input id="oLifeN" type="number" inputmode="numeric" min="1" max="150" value="${st.life && ![70, 80, 90, 100].includes(st.life) ? st.life : ''}">`;
    if (step === 3) body = `<h2>${esc(x.q4)}</h2><p class="hint">${esc(x.h4)}</p><input id="oWish" maxlength="60" placeholder="${esc(x.p4)}" value="${esc(wish.t)}"><div class="lbl">${esc(x.cat)}</div><div class="chs" id="oCat">${B().CATS.map(([c, ic]) => `<button class="ch ${wish.c === c ? 'on' : ''}" data-c="${c}"><img src="cats/${c}.webp" alt="" style="width:22px;height:22px;border-radius:6px;vertical-align:-6px;margin-right:4px">${esc(L.cat[c])}</button>`).join('')}</div><button class="tplk" id="oTpl">${esc(x.orTpl)}</button>`;
    const last = step === N - 1;
    box.innerHTML = `<div class="art"><img src="art/onb_${['nick','bday','life','wish'][step]}.webp" alt=""></div><div class="bd">${dots()}${body}<div class="nav">${step ? `<button class="btn ghost" id="oBack">${esc(x.back)}</button>` : ''}${step === 1 || step === 3 ? `<button class="btn ghost" id="oSkip">${esc(x.skip)}</button>` : ''}<button class="btn" id="oNext">${esc(last ? x.start : x.next)}</button></div></div>`;
    const q = s => box.querySelector(s);
    if (q('#oLife')) q('#oLife').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; st.life = +b.dataset.n; q('#oLifeN').value = ''; draw(); };
    if (q('#oCat')) q('#oCat').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; wish.t = q('#oWish').value; wish.c = b.dataset.c; draw(); };
    if (q('#oTpl')) q('#oTpl').onclick = () => { goTpl = true; finish(); };
    if (q('#oBack')) q('#oBack').onclick = () => { keep(); step--; draw(); };
    if (q('#oSkip')) q('#oSkip').onclick = () => { if (step === 3) { wish.t = ''; return finish(); } step++; draw(); };
    q('#oNext').onclick = () => { keep(); if (last) return finish(); step++; draw(); };
    const inp = box.querySelector('input'); if (inp && inp.type !== 'date') setTimeout(() => inp.focus(), 250);
  }
  function keep() {
    const st = S(), q = s => box.querySelector(s);
    if (q('#oNick')) st.nick = q('#oNick').value.trim();
    if (q('#oBday')) st.bday = q('#oBday').value;
    if (q('#oLifeN') && +q('#oLifeN').value) st.life = Math.min(150, +q('#oLifeN').value);
    if (q('#oWish')) wish.t = q('#oWish').value.trim();
    B().save();
  }
  function finish() {
    keep();
    const st = S(), b = B();
    if (wish.t) { st.items.unshift(b.newItem(wish.t, wish.c)); }
    st.onb = true; b.save();
    try { b.applyLang(); b.renderHero(); b.renderMe(); } catch (e) {}
    b.render(); b.show('home');
    box.classList.remove('on');
    setTimeout(() => startCoach(), 300);
  }

  // ---- 畫面上逐步指引 ----
  let ci = 0, list = [];
  function startCoach() {
    list = t().tips.filter(([sel]) => { const el = [...document.querySelectorAll(sel)].find(e => e.getClientRects().length && getComputedStyle(e).visibility !== "hidden"); return !!el; });
    ci = 0; coach.classList.add('on'); place();
  }
  function place() {
    const x = t(), [sel, h, p] = list[ci];
    const el = [...document.querySelectorAll(sel)].find(e => e.getClientRects().length && getComputedStyle(e).visibility !== "hidden");
    if (!el) return nextTip();
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
    const r = el.getBoundingClientRect(), pad = 6, hole = coach.querySelector('.hole'), tip = coach.querySelector('.tip');
    Object.assign(hole.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
    const last = ci === list.length - 1;
    tip.innerHTML = `<b>${esc(h)}</b><p>${esc(p)}</p><div class="row"><span>${ci + 1} / ${list.length}</span>${last ? '' : `<button class="btn ghost" id="cSkip">${esc(x.skip)}</button>`}<button class="btn" id="cNext">${esc(last ? x.done : x.next)}</button></div>`;
    const below = r.top < innerHeight / 2;
    tip.style.top = ''; tip.style.bottom = '';
    if (below) tip.style.top = Math.min(innerHeight - 220, r.bottom + 16) + 'px';
    else tip.style.top = Math.max(16, r.top - 16 - tip.offsetHeight) + 'px';
    tip.querySelector('#cNext').onclick = nextTip;
    const sk = tip.querySelector('#cSkip'); if (sk) sk.onclick = endCoach;
  }
  function nextTip() { ci++; if (ci >= list.length) endCoach(); else place(); }
  function endCoach() {
    coach.classList.remove('on'); window.scrollTo(0, 0);
    if (goTpl) { goTpl = false; B().show('ideas'); }
    const f = after; after = null; if (f) f();
  }
  addEventListener('resize', () => { if (coach.classList.contains('on')) place(); });

  // 「我的」頁加一顆重看教學
  const RE = { zh: '重看使用教學', en: 'Replay the tour', ja: '使い方をもう一度見る', ko: '사용법 다시 보기' };
  const me = document.querySelector('#v-me');
  if (me) {
    const rb = document.createElement('button');
    rb.className = 'btn ghost'; rb.id = 'replayTour';
    rb.style.cssText = 'display:block;margin:18px auto 8px;font-size:15px';
    me.appendChild(rb);
    const lab = () => { rb.textContent = RE[S().lang] || RE.zh; };
    setTimeout(lab, 0); document.addEventListener('change', e => { if (e.target.id === 'lang' || e.target.id === 'lang0') setTimeout(lab, 0); });
    rb.onclick = () => { B().show('home'); setTimeout(() => startCoach(), 250); };
  }

  window.BLOnb = {
    start(cb) { after = cb; step = 0; wish = { t: '', c: 'travel' }; box.classList.add('on'); draw(); },
    coach(cb) { after = cb || null; startCoach(); }
  };
})();
