'use strict';
const lessons = {
  ...bitcoinLessons,
  keys: {
    chapter:'02 · 비밀 메시지', title:'내 쪽지는 어떤 열쇠로 열릴까?',
    question:'쪽지를 잠근 뒤 친구 입장에서 열어 보세요. 이 화면에서만 하는 실험이라 실제로 전송되지는 않아요.',
    specimen:'쪽지', label:'전달되는 암호문', sample:'아직 잠그기 전입니다.', output:'열어 본 결과',
    task:'한 줄 쓰고 잠가 보세요', prompt:'예시를 그대로 써도 좋아요. 실제 비밀이나 개인정보는 적지 마세요.',
    choices:['쪽지 잠그기','같은 열쇠로 열기','다른 열쇠로 열기','다시 쓰기'], initialEnabled:[true,false,false,false],
    hint:'문장이 준비되면 ‘쪽지 잠그기’를 누르세요.',
    feedback:{
      empty:'잠글 내용을 한 글자 이상 써 주세요.',
      locked:'쪽지가 잠겼어요. 두 열쇠 중 어느 쪽으로 열릴까요?',
      opened:'같은 열쇠로 열었더니 처음 쓴 문장이 돌아왔어요. 다른 열쇠로도 열릴까요?',
      wrong:'다른 열쇠로는 열리지 않았어요. 이번에는 같은 열쇠로 열어 보세요.'
    },
    takeaway:'잠긴 쪽지를 복사해도 열쇠까지 생기진 않아요. 쪽지를 읽으려면 잠글 때 쓴 열쇠가 필요해요. 이렇게 같은 열쇠로 잠그고 여는 방식을 대칭키 암호라고 해요.',
    theory:'암호화는 원문과 키로 암호문을 만드는 계산입니다. 대칭키 방식에서는 보내는 쪽과 받는 쪽이 같은 비밀 키를 사용합니다. 여기서는 브라우저가 두 개의 열쇠를 만듭니다. 하나로 쪽지를 잠그고, 여러분이 고른 열쇠로 원문을 되찾는 복호화를 시도합니다. 두 사람이 열쇠를 안전하게 나누는 과정은 생략했습니다. AES-GCM은 내용이 바뀌었는지도 함께 검사합니다.',
    caseTitle:'메신저와 검색창에 같은 말을 쓰면 누가 읽을까요?',
    example:'시그널 같은 메신저에서 종단간 암호화로 친구에게 보낸 말은 중간에서 전달하는 서버가 읽을 수 없어요. 반면에 검색창에 같은 말을 입력하고 검색하면 검색 사이트가 그 말을 읽고 결과를 보여 줘요. 이때 HTTPS는 내 브라우저와 검색 사이트 사이에서 오가는 내용을 보호해요.',
    transfer:'다른 친구가 잠긴 쪽지를 그대로 전달받았습니다. 내용을 읽으려면 무엇이 더 필요할까요?',
    answer:'그 쪽지를 잠글 때 쓴 비밀 열쇠가 필요합니다. 쪽지를 복사해도 열쇠까지 생기지는 않습니다.',
    refs:[
      ['서비스 안내 · 한국어','Signal · 안심하고 공유하세요','https://signal.org/ko/','‘안심하고 공유하세요’에서 엔드투엔드 암호화를 찾아보세요. 대화의 양 끝에는 누구의 기기가 있을까요?'],
      ['기술 표준 · 영어','IETF · TLS 1.3, RFC 9846 (2026)','https://www.rfc-editor.org/rfc/rfc9846.html#section-1','1절 Introduction에서 handshake와 record를 찾으세요. 앞 단계에서 정한 열쇠를 다음 단계에서 어떤 일에 쓸까요?'],
      ['기술 표준 · 영어','NIST · AES, FIPS 197','https://csrc.nist.gov/pubs/fips/197/final','초록에서 AES-128·192·256의 숫자가 뜻하는 키 길이를 확인하세요. 이 실험은 256비트 키를 씁니다.'],
      ['기술 표준 · 영어','NIST · GCM, SP 800-38D','https://csrc.nist.gov/pubs/sp/800/38/d/final','초록의 authenticated encryption은 내용을 숨기는 동시에 바뀌었는지 검사한다는 뜻입니다.']],
  },
  hash: {
    chapter:'03 · 해시 함수',title:'파일 한 글자가 바뀌었다면?',
    question:'동아리 친구 둘이 같은 이름의 온도 기록을 보냈습니다. 안에 든 내용도 같은지 어떻게 살펴볼까요?',
    specimen:'온도 기록 파일',label:'지금 검사하는 기록',sample:'기온 21도',output:'선택한 파일의 SHA-256 · 전체 64자리',
    task:'온도를 1도 바꿔 보세요',prompt:'지문은 파일 내용으로 계산한 값입니다. 21도를 22도로 바꾸면 두 지문은 몇 자리나 달라질까요?',
    takeaway:'2편의 쪽지는 열쇠로 원문을 되찾았죠. 여기서 만든 지문을 해시값이라고 합니다. 지문은 두 파일을 비교할 때 씁니다. 같은 방법으로 계산한 두 지문이 다르면 파일의 내용도 다릅니다.',
    choices:['21도로 되돌리기','22도로 바꾸기'], hint:'원본 지문을 기준으로 삼으세요. 22도로 바꾼 뒤 다시 21도로 돌려볼 수 있습니다.',
    theory:'해시 함수는 데이터를 정해진 길이의 값으로 바꿉니다. SHA-256의 결과는 256비트이고 화면에서는 16진수 64자리로 표시합니다. 같은 입력은 항상 같은 값을 냅니다. 서로 다른 해시가 나오면 두 입력은 반드시 다릅니다. 반대로 길이가 한정된 해시에는 서로 다른 입력이 같은 값이 되는 경우도 있습니다. 해시값에는 원문을 열어 보는 복호화 키가 없습니다.',
    caseTitle:'다운로드 페이지의 체크섬',
    example:'배포자가 신뢰할 수 있는 경로로 원본 해시를 알려 주면, 내려받은 파일의 해시와 대조할 수 있습니다. 파일과 기준 지문을 같은 사람이 함께 바꿀 수도 있습니다. 그래서 비교할 지문을 어디서 받았는지도 중요합니다.',
    transfer:'친구가 보낸 파일의 지문이 어제 선생님이 칠판에 적은 원본 지문과 달라요. 이 단서만으로 무엇까지 말할 수 있을까요?',
    answer:'친구가 보낸 파일의 내용은 원본과 다릅니다. 어느 글자가 왜 바뀌었는지, 누가 바꿨는지는 두 지문만 보고 알아낼 수 없습니다.',
    refs:[['기술 표준 · 영어','NIST · Secure Hash Standard, FIPS 180-4','https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf#page=8','PDF 8쪽 그림 1에서 SHA-256의 결과 길이 256비트를 찾아 화면의 16진수 64자리와 비교하세요.'],['코드 예제 · 영어','MDN · SubtleCrypto.digest()','https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest','Examples에서 문자열을 바이트로 바꾸고 SHA-256 결과를 16진수로 표시하는 과정을 보세요.']],
  },
  sign: {
    chapter:'04 · 공개키와 전자서명',title:'이 업데이트를 누가 승인했을까?',
    question:'개발자가 승인한 안내문에는 ‘버전 2’라고 적혀 있습니다. 누군가 숫자만 3으로 고쳐도 원래 서명이 통할까요?',
    specimen:'앱 업데이트 안내문',label:'개발자가 서명한 문구',sample:'음악 앱 버전 2',output:'검사할 안내문',
    task:'개발자의 서명이 맞는지 검사하세요',prompt:'먼저 원본의 서명을 확인하세요. 이번에는 같은 서명과 같은 공개키를 두고 숫자만 바꿔 검사하세요.',
    takeaway:'원본은 통과했고, 숫자 하나를 고친 안내문은 실패했습니다. 서명은 개발자가 승인한 바로 그 내용에 연결됩니다. 검사할 때는 개발자의 것으로 믿을 수 있는 공개키가 필요합니다.',
    choices:['원본 검사하기','버전 3으로 바꿔 검사','다른 사람의 키로 검사'], hint:'공개키는 누구나 받아서 서명을 검사할 때 쓰는 열쇠입니다.',
    theory:'공개키 방식에서는 서로 짝인 두 키가 서로 다른 역할을 합니다. 전자서명에서는 개인키가 특정 데이터에 대한 서명을 만들고, 공개키는 그 서명이 맞는지 검증합니다. 공개키를 가진 사람도 서명을 검사할 수 있습니다. 여기서는 브라우저가 새 키 쌍을 만들고 ECDSA로 안내문에 실제 서명합니다.',
    caseTitle:'휴대폰이 앱 업데이트를 받을 때',
    example:'Android는 앱에 붙은 서명을 검사하고, 업데이트가 기존 앱의 서명 관계를 이어 가는지 확인합니다. 여기서 검사하는 것은 짧은 연습용 문구입니다. 실제 Android는 앱 패키지와 서명 인증서를 다룹니다. 서명한 사람을 믿을 수 있는지는 어떤 공개키를 신뢰했는지에 달려 있습니다.',
    transfer:'동아리 회장이 ‘금요일 공연’ 공지에 서명했습니다. 친구가 토요일로 고치고 원래 서명을 붙였어요. 회장의 공개키로 검사하면 어떤 결과가 날까요?',
    answer:'검사에 실패합니다. 회장이 서명할 때 공지에 적혀 있던 날은 금요일입니다. 토요일 공지가 같은 검사를 통과하려면 회장이 바뀐 내용에 새로 서명해야 합니다.',
    refs:[['기술 문서 · 한국어','Android Developers · 앱 서명','https://developer.android.com/studio/publish/app-signing?hl=ko','문서에서 ‘앱 서명 키’를 찾아보세요. 사용자 기기에 설치되는 앱에는 어떤 키로 만든 서명이 붙을까요?'],['코드 예제 · 영어','MDN · SubtleCrypto.verify()','https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/verify','검증에 필요한 공개키·서명·데이터 세 가지를 찾아보세요.'],['영상과 그림 · 영어','3Blue1Brown · But how does bitcoin actually work?','https://www.3blue1brown.com/lessons/bitcoin/','영상과 그림에서 장부의 거래를 디지털 서명으로 확인하는 대목을 보세요.']]
  }
};
const lessonId = new URLSearchParams(location.search).get('lesson');
const id = Object.hasOwn(lessons,lessonId) ? lessonId : 'keys';
const lesson = lessons[id];
const el = name => document.getElementById(name);
const bytes = text => new TextEncoder().encode(text);
const hex = buffer => Array.from(new Uint8Array(buffer), b=>b.toString(16).padStart(2,'0')).join('');

// Shared by the signature, ledger and transfer experiments.
const signingAlgorithm = {name:'ECDSA',hash:'SHA-256'};
function newSigningPair() {
  return crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign','verify']);
}
function signText(key,text) {
  return crypto.subtle.sign(signingAlgorithm,key,bytes(text));
}
function verifyText(key,signature,text) {
  return crypto.subtle.verify(signingAlgorithm,key,signature,bytes(text));
}

async function prepareExperiment() {
  if (lesson.prepare) return lesson.prepare();
  const api = globalThis.crypto?.subtle;
  if (!api) throw new Error('Web Crypto unavailable');
  if (id === 'keys') {
    const newKey = () => api.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
    const [shared,other] = await Promise.all([newKey(),newKey()]);
    const editor = el('note-editor');
    const field = el('note-text');
    const card = el('note-card');
    const received = el('note-received');
    const wire = document.createElement('details');
    const caption = document.createElement('summary');
    caption.textContent = '전달되는 암호문 보기';
    wire.append(caption,el('sample'));
    el('result').after(wire);
    received.append(el('output'));
    card.closest('.lab').classList.add('note-lab');
    card.hidden = false;
    function showRecipient(on) {
      editor.hidden = on;
      received.hidden = !on;
      wire.hidden = !on;
      if (!on) wire.open = false;
      el('task').textContent = on ? '이번엔 친구가 되어 열어 보세요' : lesson.task;
      el('prompt').textContent = on ? '두 열쇠를 하나씩 눌러 보고 결과를 비교해 보세요.' : lesson.prompt;
    }
    showRecipient(false);
    let sealed;
    const editing = [true,false,false,false];
    const locked = [false,true,true,true];
    const waiting = '쪽지가 잠겨 있어요. 어떤 열쇠로 열릴까요?';
    el('output').textContent = waiting;
    return async choice => {
      if (choice === 3) {
        sealed = undefined;
        field.readOnly = false;
        showRecipient(false);
        field.focus();
        return {cue:'note-ready', sample:lesson.sample, output:waiting, result:lesson.hint, enabled:editing};
      }
      if (choice === 0) {
        const note = field.value;
        if (!note.trim()) {
          field.focus();
          return {cue:'note-empty',output:waiting,result:lesson.feedback.empty,enabled:editing};
        }
        const params = {name:'AES-GCM',iv:crypto.getRandomValues(new Uint8Array(12))};
        field.readOnly = true;
        try {
          const encrypted = await api.encrypt(params,shared,bytes(note));
          sealed = {params,encrypted};
          showRecipient(true);
        } catch (error) {
          field.readOnly = false;
          throw error;
        }
        return {cue:'note-locked',sample:hex(sealed.encrypted),output:waiting,result:lesson.feedback.locked,enabled:locked};
      }
      try {
        const clear = await api.decrypt(sealed.params,choice===1?shared:other,sealed.encrypted);
        return {cue:'note-open',output:new TextDecoder().decode(clear),result:lesson.feedback.opened,enabled:locked};
      } catch(error) {
        if (error.name !== 'OperationError') throw error;
        return {cue:'note-wrong',output:'열리지 않았어요. 이 열쇠로는 내용을 읽을 수 없어요.',result:lesson.feedback.wrong,enabled:locked};
      }
    };
  }
  if (id === 'hash') {
    const digest = async text => hex(await api.digest('SHA-256',bytes(text)));
    const reference = await digest(lesson.sample);
    const baseline = document.createElement('div');
    baseline.className = 'sample';
    const caption = document.createElement('small');
    caption.textContent = '원본 지문 · 비교 기준';
    const original = document.createElement('code');
    original.textContent = reference;
    baseline.append(caption,original);
    el('output').parentElement.before(baseline);
    el('output').textContent = reference;
    return async i => {
      const sample = i===0 ? lesson.sample : '기온 22도';
      const actual = await digest(sample);
      const changed = [...actual].filter((digit,index)=>digit!==reference[index]).length;
      return {cue:actual===reference?'hash-same':'hash-change',sample,output:actual,result:actual===reference?'원본 지문과 일치합니다. 같은 입력으로 같은 값을 얻었습니다.':'원본 지문과 다릅니다. 숫자 하나를 고쳤는데 64자리 중 '+changed+'자리가 달라졌습니다. 21도로 되돌려 보세요.'};
    };
  }
  const [author,other] = await Promise.all([newSigningPair(),newSigningPair()]);
  const signature = await signText(author.privateKey,lesson.sample);
  el('key-flow').hidden = false;
  el('output').textContent = lesson.sample;
  return async i => {
    const documentText = i===1?'음악 앱 버전 3':lesson.sample;
    const verified = await verifyText(i===2?other.publicKey:author.publicKey,signature,documentText);
    return {cue:verified?'sign-ok':i===1?'sign-edit':'sign-key',output:documentText+' · '+(i===2?'다른 사람의 공개키':'개발자의 공개키'),result:verified?'서명 유효 · 버전 2에 붙은 서명을 개발자의 공개키로 확인했습니다.':i===1?'서명 불일치 · 버전 3은 이 서명이 승인한 문구가 아닙니다.':'서명 불일치 · 같은 문구라도 짝이 다른 공개키로는 검증에 실패합니다.'};
  };
}
async function start() {
  document.title=lesson.title+' · 개념 플레이랩';
  for (const [name,value] of Object.entries({chapter:lesson.chapter,title:lesson.title,question:lesson.question,specimen:lesson.specimen,'sample-label':lesson.label,sample:lesson.sample,'output-label':lesson.output,task:lesson.task,prompt:lesson.prompt,takeaway:lesson.takeaway,theory:lesson.theory,'case-title':lesson.caseTitle,case:lesson.example,transfer:lesson.transfer,answer:lesson.answer})) el(name).textContent=value;
  for (const [format,title,url,guide] of lesson.refs) {
    const li=document.createElement('li'),a=document.createElement('a'),p=document.createElement('p');
    const info=document.createElement('div'),type=document.createElement('small'),heading=document.createElement('h3');
    type.textContent=format;a.textContent=title+' ↗';a.href=url;heading.append(a);info.append(type,heading);
    p.textContent=guide;li.append(info,p);el('references').append(li);
  }
  let latest = 0;
  let busy = false;
  try {
    const run = await prepareExperiment();
    el('result').dataset.cue = id==='keys' ? 'note-ready' : id==='mission' ? 'mission-photo' : id+'-intro';
    el('result').textContent=lesson.hint || '조건을 선택하면 계산 결과가 여기에 표시됩니다.';
    for (const [i,label] of lesson.choices.entries()) {
      const button=document.createElement('button');
      button.textContent=label;
      button.disabled=lesson.initialEnabled?.[i]===false;
      const isChoice=!['keys','spend','chain','mission'].includes(id);
      if(isChoice) button.setAttribute('aria-pressed','false');
      button.onclick=async()=>{
        if (busy) return;
        busy = id === 'chain' || id === 'keys';
        const request=++latest;
        if(isChoice) for (const choice of el('options').children) choice.setAttribute('aria-pressed',String(choice===button));
        try {
          const value=await run(i);
          if(request!==latest)return;
          if (id==='sign') {
            el('checking-key').textContent = i===2 ? '다른 사람의 공개키' : '개발자의 공개키';
            el('checking-key').classList.toggle('changed',i===2);
            el('checked-text').textContent = i===1 ? '버전 3 검사' : '버전 2 검사';
            el('checked-text').classList.toggle('changed',i===1);
          }
          el('output').textContent=value.output;
          if(value.sample) el('sample').textContent=value.sample;
          el('result').dataset.cue = value.cue || '';
          el('result').textContent=value.result;
          if(value.enabled) {
            const buttons=Array.from(el('options').querySelectorAll('button'));
            const hadFocus=document.activeElement===button;
            buttons.forEach((control,index)=>{
              control.disabled=!value.enabled[index];
              control.textContent=value.labels?.[index] || lesson.choices[index];
            });
            if(hadFocus && button.disabled) {
              const next=id==='mission' && value.enabled[5] ? buttons[5] : buttons.find(control=>!control.disabled);
              next?.focus({preventScroll:true});
            }
          }
        } catch {
          if (request===latest) {
            el('result').dataset.cue = 'error';
            el('result').textContent='계산을 마치지 못했습니다. 다시 선택해 주세요.';
          }
        }
        finally {busy=false;}
      };
      el('options').append(button);
      if (id==='chain' && i===0) button.after(el('nonce-field'),el('nonce-comparison'));
    }
  } catch {
    el('result').dataset.cue = 'error';
    el('output').textContent='실험 준비 실패';
    el('result').textContent='이 브라우저에서 암호 계산을 시작할 수 없습니다. HTTPS로 공개 페이지를 열어 주세요.';
  }
}
start();
