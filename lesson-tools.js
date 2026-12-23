'use strict';
(() => {
  const course = catalog.find(entry => entry.id === 'bitcoin-crypto');
  const published = course.lessons.filter(item => item.url);
  const file = location.pathname.split('/').pop() || 'index.html';
  const requested = new URLSearchParams(location.search).get('lesson');
  const lesson = published.find(item => {
    const url = new URL(item.url, location.href);
    return url.pathname.split('/').pop() === file && url.searchParams.get('lesson') === requested;
  }) || (file === 'crypto.html' ? published[1] : published[0]);
  const index = published.indexOf(lesson);
  const number = course.lessons.indexOf(lesson) + 1;
  const catalogUrl = './series.html#' + course.id;
  const make = (tag,text) => {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  };
  function destination(label,title,url) {
    const slot = make(url ? 'a' : 'span','');
    slot.className = 'pager-side';
    if (url) slot.href = url;
    else slot.classList.add('unavailable');
    slot.append(make('small',label),make('strong',title));
    return slot;
  }
  function pager(name) {
    const nav = document.createElement('nav');
    nav.className = 'lesson-pager';
    nav.setAttribute('aria-label',name);
    const prev = published[index-1], next = published[index+1];
    const center = make('a','목차');
    center.className = 'pager-center';
    center.href = catalogUrl;
    center.append(make('small',number+' / '+course.lessons.length+'편'));
    nav.append(destination('← 이전 편',prev?.title || '첫 편',prev?.url),center,
      next ? destination('다음 편 →',next.title,next.url) : destination('공개된 마지막 편','시리즈 목차로 →',catalogUrl));
    return nav;
  }
  document.querySelector('#lesson-nav').append(pager('상단 편 이동'));
  document.querySelector('#lesson-end').append(pager('하단 편 이동'));

  const sources = document.querySelector('#sources');
  const entries = sources.querySelectorAll('li');
  const nextLesson = published[index+1];
  if (lesson.bridge && nextLesson) {
    const bridge = make('a','');
    bridge.className = 'lesson-bridge';
    bridge.href = nextLesson.url;
    bridge.append(make('span',lesson.bridge),make('strong','다음 실험 · '+nextLesson.title+' →'));
    sources.before(bridge);
  }
  for (const link of sources.querySelectorAll('a[href^="https:"]')) {
    link.target='_blank';
    link.rel='noopener noreferrer';
  }
  const sourceNote=make('small','외부 자료는 새 탭에서 열립니다.');
  sources.querySelector('ol').before(sourceNote);

  const tools = make('div','');
  tools.className = 'lesson-tools';
  const listen = make('button','▶ 설명 듣기');
  listen.type='button';
  listen.setAttribute('aria-pressed','false');
  const jump = make('a','참고자료 '+entries.length+'개 ↓');
  jump.href='#sources';
  const notice = make('span','');
  notice.className='speech-note';
  notice.setAttribute('role','status');
  const credit = make('small','AI 합성 음성');
  tools.append(listen,jump,credit,notice);
  const intro = document.querySelector('.intro');
  intro.after(tools);
  if (requested==='mission') {
    const direct = make('a','송금 실험으로 이동 ↓');
    direct.href='#transfer-lab';
    tools.append(direct);
  }
  const wheel = file === 'index.html';
  const chapter = wheel ? 'wheel' : id === 'keys' ? 'note' : id;
  const byId = name => document.getElementById(name);
  const results = make('button','결과 듣기');
  const recap = make('button','▶ 정리 듣기');
  const example = make('button','사례 듣기');
  for (const button of [results,recap,example]) button.type = 'button';
  listen.after(results);
  if (wheel) tools.insertBefore(recap,jump);
  else {
    document.querySelector('.lesson-reading h2').after(recap);
    byId('case-title').after(example);
  }

  const engine = window.speechSynthesis;
  const player = typeof Audio === 'function' ? new Audio() : null;
  let active = null, follow = false;
  const locked = () => chapter === 'note' && !byId('note-received').hidden;
  function render() {
    for (const [button,label] of [[listen,locked() ? '▶ 조작 듣기' : '▶ 설명 듣기'],
      [recap,'▶ 정리 듣기'],[example,'사례 듣기']]) {
      const playing = active?.button === button;
      button.textContent = playing ? '■ 듣기 중지' : label;
      button.setAttribute('aria-pressed',String(playing));
    }
    results.textContent = follow ? '■ 결과 듣기 끄기' : '결과 듣기';
    results.setAttribute('aria-pressed',String(follow));
  }
  function stop(keepFollowing = false) {
    const last = active;
    active = null;
    if (!keepFollowing) follow = false;
    notice.textContent = '';
    if (player && last) {
      player.onplaying = player.onended = player.onerror = null;
      player.pause();
      player.removeAttribute('src');
      player.load();
    }
    if (last?.speech) engine.cancel();
    render();
  }

  // Only static cue IDs and authored scripts enter the player, never DOM text or note values.
  function play(button,cue) {
    stop();
    if (!Object.hasOwn(voiceScripts,cue)) return;
    const turn = {button, started:false};
    active = turn;
    follow = button === results;
    render();
    function finish(failed = false) {
      if (active !== turn) return;
      active = null;
      if (failed) follow = false;
      notice.textContent = failed ? '음성을 재생할 수 없어요. 화면의 설명을 읽어 주세요.' : '';
      render();
    }
    function fallback() {
      if (active !== turn || turn.speech) return;
      if (player) {
        player.onplaying = player.onended = player.onerror = null;
        player.pause();
      }
      if (turn.started || !engine || !window.SpeechSynthesisUtterance) return finish(true);
      try {
        const speech = turn.speech = new SpeechSynthesisUtterance(voiceScripts[cue]);
        speech.lang = 'ko-KR';
        const voices = engine.getVoices().filter(v => /^ko(?:[-_]|$)/i.test(v.lang));
        const voice = voices.find(v => v.localService) || voices[0];
        if (voice) speech.voice = voice;
        speech.onend = () => finish();
        speech.onerror = () => finish(true);
        notice.textContent = '기본 음성으로 읽고 있어요.';
        engine.speak(speech);
      } catch { finish(true); }
    }
    if (!player) return fallback();
    // Reuse the element activated by a tap, including for later result updates on Safari.
    player.onplaying = () => { turn.started = true; };
    player.onended = () => { if (player.ended && !turn.speech) finish(); };
    player.onerror = () => { if (player.error) fallback(); };
    try {
      player.src = './audio/' + cue + '.mp3';
      player.play()?.catch(fallback);
    } catch { fallback(); }
  }
  let latestResult = byId('result');
  function currentResult() {
    if (!wheel) return latestResult;
    if (!byId('guided').hidden) return byId('guide-feedback');
    return byId('exploration').hidden ? byId('feedback') : byId('observation');
  }
  const introCue = chapter + '-intro';
  function explanation() {
    if (locked()) return 'note-locked';
    if (wheel && !byId('exploration').hidden) return 'wheel-slide';
    if (wheel || chapter === 'chain') return currentResult().dataset.cue || introCue;
    if (chapter === 'mission' && (latestResult.id === 'send-result' || byId('options').querySelector('button')?.disabled)) {
      return currentResult().dataset.cue || introCue;
    }
    return introCue;
  }
  listen.onclick = () => active?.button === listen ? stop() : play(listen,explanation());
  results.onclick = () => follow ? stop() : play(results,currentResult().dataset.cue || introCue);
  recap.onclick = () => active?.button === recap ? stop() : play(recap,chapter+'-recap');
  example.onclick = () => active?.button === example ? stop() : play(example,chapter+'-case');

  const observer = new MutationObserver(changes => {
    const target = changes.map(change => change.target).reverse()
      .find(node => wheel ? node === currentResult() : true);
    if (!target) return;
    if (!wheel) latestResult = target;
    if (follow) play(results,target.dataset.cue);
    else render();
  });
  for (const node of document.querySelectorAll('#result,#send-result,#guide-feedback,#feedback,#observation')) {
    observer.observe(node,{childList:true});
  }
  document.addEventListener('click',event => {
    if (event.target.closest('.controls button, #wheel-turn, .send-actions button')) stop(true);
  },true);
  byId('shift')?.addEventListener('input',() => stop(true),true);
  window.addEventListener('pagehide',() => stop());
  document.addEventListener('visibilitychange',() => { if (document.hidden) stop(); });
  render();
})();
