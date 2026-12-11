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
  document.querySelector('.intro').after(tools);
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
  let session=0, active=false, current=null;
  function finish(message='') {
    active=false;
    current=null;
    listen.textContent='▶ 설명 듣기';
    listen.setAttribute('aria-pressed','false');
    notice.textContent=message;
  }
  function stop() {
    session++;
    engine.cancel();
    finish();
  }
  function narration() {
    const texts = file==='crypto.html'
      ? ['#title','#question','#task','#prompt','#takeaway','#case-title','#case','#transfer']
          .map(selector=>document.querySelector(selector)?.textContent || '')
      : ['암호의 회전판. 글자를 몇 칸 옮기면 메시지가 어떻게 달라질까요?',
        ...Array.from(document.querySelectorAll('.controls section:not([hidden]) h2, .controls section:not([hidden]) > p, .controls section:not([hidden]) legend')).map(el=>el.textContent)];
    return texts.flatMap(text=>text.match(/[^.!?。！？]+[.!?。！？]*/g)||[]).map(s=>s.trim()).filter(Boolean);
  }
  function speak(parts) {
    if (!parts.length) return;
    const token=++session;
    const korean=engine.getVoices().filter(v=>/^ko(?:[-_]|$)/i.test(v.lang));
    const voice=korean.find(v=>v.localService) || korean[0];
    active=true;
    listen.textContent='■ 듣기 중지';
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
  const feedback=document.querySelectorAll('#result,#guide-feedback,#feedback,#observation');
  const observer=new MutationObserver(changes=>{
    if (resultsButton.getAttribute('aria-pressed')!=='true') return;
    const target=changes.map(change=>change.target).reverse().find(node=>node.getClientRects().length);
    if (!target?.textContent.trim()) return;
    stop();
    speak([target.textContent]);
  });
  for (const node of feedback) observer.observe(node,{childList:true});

  window.addEventListener('pagehide',()=>{if(active) stop();});
  document.querySelector('.controls nav')?.addEventListener('click',()=>{if(active) stop();});
})();
