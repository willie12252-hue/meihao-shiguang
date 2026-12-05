// 美好蒔光：頭像（8 款插畫＋上傳照片）
(function () {
  const AV = ['swallow', 'fox', 'rabbit', 'bear', 'owl', 'girl', 'boy', 'seal'];
  const TX = {
    zh: { t: '選一個頭像', up: '用自己的照片', close: '關閉' },
    en: { t: 'Choose an avatar', up: 'Use my photo', close: 'Close' },
    ja: { t: 'アイコンを選ぶ', up: '自分の写真を使う', close: '閉じる' },
    ko: { t: '프로필 고르기', up: '내 사진 사용', close: '닫기' }
  };
  const B = () => window.BL, S = () => B().st, t = () => TX[S().lang] || TX.zh;
  const src = () => { const a = S().avatar || 'swallow'; return a.startsWith('data:') ? a : `avatars/${a}.webp`; };

  const css = document.createElement('style');
  css.textContent = `#dlgAvatar .sheet{text-align:center}#dlgAvatar h3{margin:4px 0 14px}
.avg{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:14px}
.avg button{border:3px solid transparent;border-radius:50%;padding:0;background:none;aspect-ratio:1}
.avg button.on{border-color:var(--skyd)}.avg img{width:100%;height:100%;border-radius:50%;display:block}
#avUp{width:100%;min-height:48px;font-size:16px}`;
  document.head.appendChild(css);
  const dlg = document.createElement('div');
  dlg.className = 'dlg'; dlg.id = 'dlgAvatar'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true');
  dlg.innerHTML = `<div class="sheet"><h3 id="avT"></h3><div class="avg" id="avG"></div><button class="btn ghost" id="avUp"></button><input type="file" id="avFile" accept="image/*" hidden><div class="btns" style="justify-content:center"><button class="btn" data-close id="avClose"></button></div></div>`;
  document.body.appendChild(dlg);
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.classList.remove('on'); });

  function paint() {
    const el = document.querySelector('#avatar'); if (!el) return;
    el.textContent = '';
    el.style.backgroundImage = `url("${src()}")`;
    el.innerHTML = '<span class="pen">✎</span>';
  }
  function openPick() {
    const x = t(), cur = S().avatar || 'swallow';
    document.querySelector('#avT').textContent = x.t;
    document.querySelector('#avUp').textContent = '📷 ' + x.up;
    document.querySelector('#avClose').textContent = x.close;
    document.querySelector('#avG').innerHTML = AV.map(a => `<button data-av="${a}" class="${cur === a ? 'on' : ''}"><img src="avatars/${a}.webp" alt=""></button>`).join('');
    dlg.classList.add('on');
  }
  function set(v) { S().avatar = v; B().save(); paint(); dlg.classList.remove('on'); }
  document.querySelector('#avG').addEventListener('click', e => { const b = e.target.closest('[data-av]'); if (b) set(b.dataset.av); });
  document.querySelector('#avUp').onclick = () => document.querySelector('#avFile').click();
  document.querySelector('#avFile').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    const img = new Image();
    img.onload = () => {
      const n = 256, c = document.createElement('canvas'); c.width = c.height = n;
      const s = Math.min(img.width, img.height);
      c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, n, n);
      URL.revokeObjectURL(img.src); e.target.value = '';
      set(c.toDataURL('image/jpeg', .85));
    };
    img.src = URL.createObjectURL(f);
  });
  document.addEventListener('click', e => { if (e.target.closest('#avatar')) openPick(); });

  window.BLAvatar = { paint, open: openPick };
  paint();
})();
