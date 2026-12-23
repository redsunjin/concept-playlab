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
  tools.append(listen,jump,notice);
  const intro = document.querySelector('.intro');
  intro.after(tools);
  if (requested==='mission') {
    const direct = make('a','송금 실험으로 이동 ↓');
    direct.href='#transfer-lab';
    tools.append(direct);
  }
  // The note may contain personal text. Only authored strings can enter either player.
  function noteReader(note) {
    const engine = window.speechSynthesis;
    const canSpeak = !!engine && typeof window.SpeechSynthesisUtterance === 'function';
    const results = make('button','결과 듣기');
    const recap = make('button','▶ 정리 듣기');
    const example = make('button','사례 듣기');
    for (const button of [results,recap,example]) button.type = 'button';
    listen.after(results);
    document.querySelector('.lesson-reading h2').after(recap);
    document.getElementById('case-title').after(example);
    const result = document.getElementById('result');
    const locked = () => !document.getElementById('note-received').hidden;
    const introText = '친구에게 쪽지를 보내 볼까요? 화면에 있는 문장을 바꿔도 좋아요. 먼저 쪽지를 잠가 보세요.';
    const clips = {intro:'./note-intro.mp3', recap:'./note-recap.mp3'};
    const messages = [note.hint, ...Object.values(note.feedback),
      '실험을 준비하고 있습니다.', '계산을 마치지 못했습니다. 다시 선택해 주세요.',
      '이 브라우저에서 암호 계산을 시작할 수 없습니다. HTTPS로 공개 페이지를 열어 주세요.'];
    const instructions = () => locked()
      ? '두 열쇠를 하나씩 눌러 보세요. ' + note.choices.slice(1).join(', ') + ' 중에서 고를 수 있어요.'
      : note.hint;

    let active = null, follow = false;
    function render() {
      for (const [button,label] of [[listen,locked() ? '▶ 조작 듣기' : '▶ 설명 듣기'],
        [recap,'▶ 정리 듣기'],[example,'사례 듣기']]) {
        const playing = active?.button === button;
        button.textContent = playing ? '■ 듣기 중지' : label;
        button.setAttribute('aria-pressed',String(playing));
      }
      results.textContent = follow ? '■ 결과 듣기 끄기' : '결과 듣기';
      results.setAttribute('aria-pressed',String(follow));
      results.disabled = example.disabled = !canSpeak;
      listen.disabled = locked() && !canSpeak;
    }
    function stop(keepFollowing = false) {
      const last = active;
      active = null;
      follow = keepFollowing === true && follow;
      notice.textContent = '';
      if (last?.audio) {
        last.audio.onended = last.audio.onerror = null;
        last.audio.pause();
        last.audio.removeAttribute('src');
        last.audio.load();
      }
      if (last?.speech) engine.cancel();
      render();
    }
    function play(button,text,clip) {
      stop();
      const turn = {button};
      active = turn;
      follow = button === results;
      render();
      function finish(failed = false) {
        if (active !== turn) return;
        active = null;
        if (failed) {
          follow = false;
          notice.textContent = '소리를 재생할 수 없어요. 화면의 설명을 읽어 주세요.';
        }
        render();
      }
      function speak() {
        if (active !== turn || turn.speech) return;
        if (!canSpeak) return finish(true);
        try {
          const speech = turn.speech = new SpeechSynthesisUtterance(text);
          speech.lang = 'ko-KR';
          const voices = engine.getVoices().filter(v => /^ko(?:[-_]|$)/i.test(v.lang));
          const voice = voices.find(v => v.localService) || voices[0];
          if (voice) speech.voice = voice;
          speech.onend = () => finish();
          speech.onerror = () => finish(true);
          engine.speak(speech);
        } catch { finish(true); }
      }
      if (!clip || typeof Audio !== 'function') return speak();
      let audio;
      try { audio = turn.audio = new Audio(clip); } catch { return speak(); }
      function fallback() {
        if (active !== turn || turn.audio !== audio) return;
        turn.audio = null;
        audio.onended = audio.onerror = null;
        audio.pause();
        // An interrupted clip must never start over in the browser voice.
        if (audio.currentTime > 0) finish(true);
        else speak();
      }
      audio.onended = () => { if (turn.audio === audio) finish(); };
      audio.onerror = fallback;
      try { audio.play()?.catch(fallback); } catch { fallback(); }
    }
    function readResult() {
      const message = messages.find(value => value === result.textContent);
      if (!message) return stop();
      const actions = message === note.feedback.locked ? ' ' + instructions() : '';
      play(results,message + actions);
    }
    listen.onclick = () => {
      if (active?.button === listen) return stop();
      if (locked()) play(listen,instructions());
      else play(listen,introText,clips.intro);
    };
    results.onclick = () => follow ? stop() : readResult();
    recap.onclick = () => active?.button === recap ? stop() : play(recap,note.takeaway,clips.recap);
    example.onclick = () => active?.button === example ? stop()
      : play(example,[note.caseTitle,note.example.replace('HTTPS','에이치 티 티 피 에스'),note.transfer].join(' '));
    new MutationObserver(() => {
      if (follow) readResult();
      else render();
    }).observe(result,{childList:true});
    document.getElementById('options').addEventListener('click',event => {
      if (!event.target.closest('button')) return;
      stop(true);
    },true);
    window.addEventListener('pagehide',() => stop());
    document.addEventListener('visibilitychange',() => { if (document.hidden) stop(); });
    render();
  }

  if (file === 'crypto.html' && id === 'keys') return noteReader(lessons.keys);

  const engine=window.speechSynthesis;
  if (!engine || typeof window.SpeechSynthesisUtterance!=='function') {
    listen.disabled=true;
    notice.textContent='이 브라우저는 읽어주기를 지원하지 않습니다.';
    return;
  }
  const resultsButton=make('button','결과 듣기');
  resultsButton.type='button';
  resultsButton.setAttribute('aria-pressed','false');
  listen.after(resultsButton);
  function setResults(on) {
    resultsButton.setAttribute('aria-pressed',String(on));
    resultsButton.textContent=on?'결과 듣기 끄기':'결과 듣기';
  }
  resultsButton.addEventListener('click',()=>{
    const on=resultsButton.getAttribute('aria-pressed')==='false';
    setResults(on);
    if (!on) stop();
  });
  const reading = document.querySelector('.lesson-reading');
  const recap = make('button','▶ 정리 듣기');
  if (reading) {
    recap.type = 'button';
    recap.addEventListener('click',()=>{
      if (active) {stop();return;}
      speak(sentences(['takeaway','case-title','case','transfer'].map(id=>document.getElementById(id).textContent)));
    });
    reading.querySelector('h2').after(recap);
  }
  let session=0, active=false, current=null;
  function finish(message='') {
    active=false;
    current=null;
    listen.textContent='▶ 설명 듣기';
    listen.setAttribute('aria-pressed','false');
    notice.textContent=message;
    recap.textContent='▶ 정리 듣기';
  }
  function stop() {
    session++;
    engine.cancel();
    finish();
  }
  function sentences(texts) {
    return texts.flatMap(text=>text.match(/[^.!?。！？]+[.!?。！？]*/g)||[]).map(s=>s.trim()).filter(Boolean);
  }
  function narration() {
    const texts = [intro.querySelector('h1').textContent,intro.querySelector('p:last-child').textContent];
    const instructions = file==='crypto.html'
      ? '#task, #prompt'
      : '.controls section:not([hidden]) h2, .controls section:not([hidden]) > p, .controls section:not([hidden]) legend';
    for (const node of document.querySelectorAll(instructions)) texts.push(node.textContent);
    if (requested==='mission') {
      texts.push(document.getElementById('sample').textContent,document.getElementById('output').textContent);
    }
    const choices = Array.from(document.querySelectorAll('main > .lab .controls button:enabled'))
      .filter(button=>button.getClientRects().length && !button.closest('nav'))
      .map(button=>button.textContent.replace('→','').trim());
    if (choices.length) texts.push('선택할 수 있는 버튼은 '+choices.join(', ')+'입니다.');
    return sentences(texts);
  }
  function speak(parts) {
    if (!parts.length) return;
    const token=++session;
    const korean=engine.getVoices().filter(v=>/^ko(?:[-_]|$)/i.test(v.lang));
    const voice=korean.find(v=>v.localService) || korean[0];
    active=true;
    listen.textContent='■ 듣기 중지';
    recap.textContent='■ 듣기 중지';
    listen.setAttribute('aria-pressed','true');
    notice.textContent='';
    function speakPart(i) {
      if (token!==session) return;
      if (i===parts.length) {finish();return;}
      current=new SpeechSynthesisUtterance(parts[i]);
      current.lang='ko-KR';
      if (voice) current.voice=voice;
      current.onend=()=>speakPart(i+1);
      current.onerror=()=>{if(token===session) finish('음성을 재생할 수 없습니다. 기기의 한국어 음성 설정을 확인하세요.');};
      try {engine.speak(current);} catch {finish('이 기기에서 음성을 재생할 수 없습니다.');}
    }
    speakPart(0);
  }
  listen.addEventListener('click',()=>{
    if (active) {stop();return;}
    setResults(true);
    speak(narration());
  });
  const feedback=document.querySelectorAll('#result,#send-result,#guide-feedback,#feedback,#observation');
  const observer=new MutationObserver(changes=>{
    if (resultsButton.getAttribute('aria-pressed')!=='true') return;
    const target=changes.map(change=>change.target).reverse().find(node=>node.getClientRects().length);
    if (!target?.textContent.trim()) return;
    stop();
    const parts=[target.textContent];
    if (requested==='mission' && target.id==='result') {
      parts.push(document.getElementById('sample').textContent,document.getElementById('output').textContent);
    }
    if (target.id==='send-result') {
      parts.push(document.getElementById('send-step').textContent);
      const alternative=document.getElementById('change-recipient');
      if (!alternative.hidden) parts.push(alternative.textContent);
    }
    speak(parts);
  });
  for (const node of feedback) observer.observe(node,{childList:true});

  window.addEventListener('pagehide',()=>{if(active) stop();});
  document.querySelector('.controls nav')?.addEventListener('click',()=>{if(active) stop();});
})();
