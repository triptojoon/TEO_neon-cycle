// 휴대폰과 태블릿용 터치 조작. 터치가 기본인 기기에서만 켜지고, 버튼을 누르면 키보드를 누른 것처럼 알려준다.
window.TEO_TOUCH = matchMedia('(pointer: coarse)').matches;
if (window.TEO_TOUCH) (() => {
  document.body.classList.add('touch');
  const down = new Set(); // 지금 눌려 있는 키
  const press = code => { if (!down.has(code)) { down.add(code); dispatchEvent(new KeyboardEvent('keydown', { code, cancelable: true })); } };
  const release = code => { if (down.delete(code)) dispatchEvent(new KeyboardEvent('keyup', { code })); };
  const make = (cls, html = '', label = '') => {
    const el = document.createElement('div');
    el.className = cls;
    el.innerHTML = html;
    if (label) { el.setAttribute('role', 'button'); el.setAttribute('aria-label', label); }
    return el;
  };
  // 손가락 하나를 끝까지 따라간다. 여러 손가락을 동시에 써도 섞이지 않는다.
  const resets = [];
  function track(el, start, move, end) {
    let id = null;
    const stop = () => { if (id === null) return; id = null; el.classList.remove('on'); end?.(); };
    el.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); // 확대, 길게 누르기 메뉴, 가짜 클릭 막기
    el.addEventListener('pointerdown', e => {
      if (id !== null) return;
      id = e.pointerId;
      try { el.setPointerCapture(id); } catch (_) {}
      el.classList.add('on');
      start?.(e);
    });
    el.addEventListener('pointermove', e => { if (e.pointerId === id) move?.(e); });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, e => { if (e.pointerId === id) stop(); });
    resets.push(stop);
  }
  const hold = (el, code) => track(el, () => press(code), null, () => release(code));
  const tap = (el, fn) => track(el, fn);
  // 왼쪽/오른쪽 판: 손가락을 떼지 않고 밀어도 방향이 바뀐다
  function steer(el) {
    const aim = e => {
      const r = el.getBoundingClientRect(), left = e.clientX < r.left + r.width / 2;
      release(left ? 'ArrowRight' : 'ArrowLeft');
      press(left ? 'ArrowLeft' : 'ArrowRight');
      el.dataset.dir = left ? 'left' : 'right';
    };
    track(el, aim, aim, () => { release('ArrowLeft'); release('ArrowRight'); delete el.dataset.dir; });
  }

  const hud = document.getElementById('hud');
  const left = make('tleft'), right = make('tright');
  const add = (box, cls, html, code) => { const b = make('tbtn ' + cls, html, html.replace(/<br>/g, ' ')); hold(b, code); box.append(b); };
  add(left, 'turn', '↶ 90°', 'KeyQ');
  add(left, 'turn', '90° ↷', 'KeyE');
  const pad = make('steer', '<i>◀</i><i>▶</i>', '왼쪽 오른쪽 커브');
  steer(pad);
  left.append(pad);
  add(right, 'wheelie', '앞바퀴<br>들기', 'ControlLeft');
  add(right, 'boost', '부스터', 'KeyR');
  add(right, 'brake', '브레이크', 'ArrowDown');
  add(right, 'drift', '드리프트', 'ShiftLeft');
  hud.append(left, right);
  tap(document.getElementById('hud-camera'), () => { press('KeyC'); release('KeyC'); });
  // 화면을 벗어나거나 게임이 끝나면 눌린 버튼을 모두 놓는다
  const reset = () => { resets.forEach(f => f()); [...down].forEach(release); };
  addEventListener('blur', reset);
  document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
  new MutationObserver(() => { if (hud.classList.contains('hidden')) reset(); }).observe(hud, { attributes: true, attributeFilter: ['class'] });
})();
