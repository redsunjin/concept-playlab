'use strict';
const lessons = {
  ...bitcoinLessons,
  keys: {
    chapter:'02 · 대칭키 암호', title:'누가 메시지를 읽을 수 있을까?',
    question:'같은 암호문을 받아도 열쇠가 다르면 결과가 달라집니다.',
    specimen:'메신저의 메시지', label:'보낼 내용', sample:'연습실에서 4시에 만나.', output:'전송할 암호문 · 앞 12바이트',
    task:'복호화할 열쇠를 고르세요', prompt:'중계 서버도 암호문을 받았습니다. 서버의 다른 키로 열면 어떻게 될까요?',
    choices:['수신자의 공유 키','서버의 다른 키'],
    theory:'암호화는 원문과 키로 암호문을 만드는 계산입니다. 대칭키 방식에서는 보내는 쪽과 받는 쪽이 같은 비밀 키를 사용합니다. 여기서는 브라우저가 만든 AES 키로 메시지를 잠그고, 선택한 키로 실제 복호화를 시도합니다. AES-GCM은 내용이 바뀌었는지도 함께 검사합니다.',
    caseTitle:'메신저와 웹사이트는 어디에서 열릴까?',
    example:'Signal의 종단간 암호화에서는 대화 참여자의 기기에서 내용을 읽습니다. 일반적인 HTTPS 웹 폼에서는 연결의 양 끝이 브라우저와 웹 서버이므로 서버가 제출 내용을 처리할 수 있습니다. 이 실험은 미리 공유한 키로 내용을 여는 부분만 보여 줍니다. 실제 서비스는 키를 안전하게 합의하는 절차도 갖춥니다.',
    transfer:'같은 “암호화된 연결”인데, 웹사이트는 왜 내가 입력한 검색어를 읽을 수 있을까요?',
    answer:'검색 서비스가 연결의 수신자이기 때문입니다. 어디까지 비밀이 유지되는지 판단하려면 누가 복호화 키를 가지고 있는지 먼저 살펴보세요.',
    refs:[
      ['서비스 안내 · 한국어','Signal · 안심하고 공유하세요','https://signal.org/ko/','한국어 안내에서 대화 내용이 보호되는 범위를 확인하세요.'],
      ['기술 표준 · 영어','IETF · TLS 1.3, RFC 8446 (2018)','https://www.rfc-editor.org/rfc/rfc8446.html#section-1.2','1.2절에서 핸드셰이크와 이후 기록 보호가 맡는 일을 비교하세요.'],
      ['기술 표준 · 영어','NIST · AES, FIPS 197','https://csrc.nist.gov/pubs/fips/197/final','초록에서 하나의 비밀 키를 사용하는 블록 암호와 키 길이를 확인하세요.']],
  },
  hash: {
    chapter:'03 · 해시 함수',title:'파일 한 글자가 바뀌었다면?',
    question:'과학 동아리의 온도 기록을 내려받았습니다. 원본과 같은지 어떻게 확인할까요?',
    specimen:'온도 기록 파일',label:'원본 텍스트',sample:'기온 21도',output:'선택한 파일의 SHA-256 · 전체 64자리',
    task:'비교할 파일을 고르세요',prompt:'먼저 원본을 보고 숫자 하나를 바꿔 보세요. 다시 원본으로 돌아오면 같은 지문이 나올까요?',
    choices:['원본 · 21도','수정본 · 22도'],
    theory:'해시 함수는 데이터를 정해진 길이의 값으로 바꿉니다. SHA-256의 결과는 256비트이고 화면에서는 16진수 64자리로 표시합니다. 같은 입력은 항상 같은 값을 냅니다. 서로 다른 해시가 나오면 두 입력은 반드시 다릅니다. 해시값에는 원문을 열어 보는 복호화 키가 없습니다.',
    caseTitle:'다운로드 페이지의 체크섬',
    example:'배포자가 신뢰할 수 있는 경로로 원본 해시를 알려 주면, 내려받은 파일의 해시와 대조할 수 있습니다. 수업 자료를 다시 내려받거나 기기를 옮긴 뒤에도 같은 방식으로 비교할 수 있습니다.',
    transfer:'누군가 파일과 비교용 해시를 함께 바꾸었다면, 두 값이 맞는 것만으로 배포자를 확인할 수 있을까요?',
    answer:'확인할 수 없습니다. 새 파일에서 새 해시를 계산할 수도 있습니다. 배포자를 확인하려면 신뢰하는 공개키로 전자서명을 검증하는 등 별도의 근거가 필요합니다.',
    refs:[['기술 표준 · 영어','NIST · Secure Hash Standard, FIPS 180-4','https://csrc.nist.gov/pubs/fips/180-4/upd1/final','표준 PDF의 그림 1에서 SHA-256의 결과 길이 256비트를 찾아 화면의 16진수 64자리와 비교하세요.'],['코드 예제 · 영어','MDN · SubtleCrypto.digest()','https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest','Examples에서 문자열을 바이트로 바꾸고 SHA-256 결과를 16진수로 표시하는 과정을 보세요.']],
  },
  sign: {
    chapter:'04 · 공개키와 전자서명',title:'이 업데이트를 누가 승인했을까?',
    question:'모두가 볼 수 있는 파일에서도 배포자의 승인을 확인할 수 있습니다.',
    specimen:'앱 업데이트 안내문',label:'개발자가 서명한 문구',sample:'음악 앱 버전 2',output:'검사할 안내문',
    task:'검증 조건을 고르세요',prompt:'서명은 그대로 두고 문구 또는 검증용 공개키를 바꾸면 어떤 결과가 나올까요?',
    choices:['원본 문구','버전 번호 변경','다른 공개키'],
    theory:'공개키 방식에서는 서로 짝인 두 키가 서로 다른 역할을 합니다. 전자서명에서는 개인키가 특정 데이터에 대한 서명을 만들고, 공개키는 그 서명이 맞는지 검증합니다. 공개키를 가진 사람도 서명을 검사할 수 있습니다. 여기서는 브라우저가 새 키 쌍을 만들고 ECDSA로 안내문에 실제 서명합니다.',
    caseTitle:'휴대폰이 앱 업데이트를 받을 때',
    example:'Android는 앱에 붙은 서명을 검사하고, 업데이트가 기존 앱의 서명 관계를 이어 가는지 확인합니다. 여기서 검사하는 것은 짧은 연습용 문구입니다. 실제 Android는 앱 패키지와 서명 인증서를 다룹니다. 서명한 사람을 믿을 수 있는지는 어떤 공개키를 신뢰했는지에 달려 있습니다.',
    transfer:'서명이 유효하면 앱의 내용도 숨겨질까요? 비트코인에서 공개된 거래에 서명하는 이유도 생각해 보세요.',
    answer:'서명은 승인한 데이터와 키 사이의 관계를 확인해 줍니다. 문구는 여전히 읽을 수 있습니다. 비트코인에서는 거래를 공개하면서도 필요한 키의 소유자가 지출을 승인했는지 검증할 수 있습니다.',
    refs:[['기술 문서 · 한국어','Android 오픈소스 프로젝트 · 앱 서명','https://source.android.com/docs/security/features/apksigning?hl=ko','한국어 문서에서 앱 업데이트와 서명 키가 어떤 관계인지 확인하세요.'],['코드 예제 · 영어','MDN · SubtleCrypto.verify()','https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/verify','검증에 필요한 공개키·서명·데이터 세 가지를 찾아보세요.'],['영상과 그림 · 영어','3Blue1Brown · But how does bitcoin actually work?','https://www.3blue1brown.com/lessons/bitcoin/','영상과 그림에서 장부의 거래를 디지털 서명으로 확인하는 대목을 보세요.']]
  }
};
const lessonId = new URLSearchParams(location.search).get('lesson');
const id = Object.hasOwn(lessons,lessonId) ? lessonId : 'keys';
const lesson = lessons[id];
const el = name => document.getElementById(name);
const bytes = text => new TextEncoder().encode(text);
const hex = buffer => Array.from(new Uint8Array(buffer), b=>b.toString(16).padStart(2,'0')).join('');

async function prepareExperiment() {
  if (lesson.prepare) return lesson.prepare();
  const api = globalThis.crypto?.subtle;
  if (!api) throw new Error('Web Crypto unavailable');
  if (id === 'keys') {
    const newKey = () => api.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
    const [shared,other] = await Promise.all([newKey(),newKey()]);
    const params = {name:'AES-GCM',iv:crypto.getRandomValues(new Uint8Array(12))};
    const encrypted = await api.encrypt(params,shared,bytes(lesson.sample));
    el('output').textContent = hex(encrypted).slice(0,24)+'…';
    return async i => {
      try {
        const clear = await api.decrypt(params,i===0?shared:other,encrypted);
        return '복호화 성공 · '+new TextDecoder().decode(clear);
      } catch(error) {
        if (error.name !== 'OperationError') throw error;
        return '복호화 실패 · 다른 키로는 이 암호문을 열 수 없습니다.';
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
      const actual = await digest(i===0?lesson.sample:'기온 22도');
      return {output:actual,result:actual===reference?'원본 지문과 일치합니다. 같은 입력으로 같은 값을 얻었습니다.':'원본 지문과 다릅니다. 같은 자리의 글자를 비교해 보세요. 여러 자리가 바뀌어도 길이는 64자리입니다.'};
    };
  }
  const newPair = () => api.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign','verify']);
  const [author,other] = await Promise.all([newPair(),newPair()]);
  const algorithm = {name:'ECDSA',hash:'SHA-256'};
  const signature = await api.sign(algorithm,author.privateKey,bytes(lesson.sample));
  el('output').textContent = lesson.sample;
  return async i => {
    const documentText = i===1?'음악 앱 버전 3':lesson.sample;
    const verified = await api.verify(algorithm,i===2?other.publicKey:author.publicKey,signature,bytes(documentText));
    return {output:documentText,result:verified?'서명 유효 · 개발자가 서명한 문구와 공개키가 일치합니다.':i===1?'서명 불일치 · 버전 3은 이 서명이 승인한 문구가 아닙니다.':'서명 불일치 · 같은 문구라도 짝이 다른 공개키로는 검증에 실패합니다.'};
  };
}
async function start() {
  document.title=lesson.title+' · 개념 플레이랩';
  for (const [name,value] of Object.entries({chapter:lesson.chapter,title:lesson.title,question:lesson.question,specimen:lesson.specimen,'sample-label':lesson.label,sample:lesson.sample,'output-label':lesson.output,task:lesson.task,prompt:lesson.prompt,theory:lesson.theory,'case-title':lesson.caseTitle,case:lesson.example,transfer:lesson.transfer,answer:lesson.answer})) el(name).textContent=value;
  for (const [format,title,url,guide] of lesson.refs) {
    const li=document.createElement('li'),a=document.createElement('a'),p=document.createElement('p');
    const info=document.createElement('div'),type=document.createElement('small'),heading=document.createElement('h3');
    type.textContent=format;a.textContent=title+' ↗';a.href=url;heading.append(a);info.append(type,heading);
    p.textContent=guide;li.append(info,p);el('references').append(li);
  }
  let latest = 0;
  try {
    const run = await prepareExperiment();
    el('result').textContent=lesson.hint || '조건을 선택하면 계산 결과가 여기에 표시됩니다.';
    for (const [i,label] of lesson.choices.entries()) {
      const button=document.createElement('button');
      button.textContent=label;button.setAttribute('aria-pressed','false');
      button.onclick=async()=>{
        const request=++latest;
        for (const choice of el('options').children) choice.setAttribute('aria-pressed',String(choice===button));
        try {
          const value=await run(i);
          if(request!==latest)return;
          if(typeof value==='string') el('result').textContent=value;
          else {el('output').textContent=value.output;el('result').textContent=value.result;}
        } catch {if(request===latest) el('result').textContent='계산을 마치지 못했습니다. 다시 선택해 주세요.';}
      };
      el('options').append(button);
    }
  } catch {
    el('output').textContent='실험 준비 실패';
    el('result').textContent='이 브라우저에서 암호 계산을 시작할 수 없습니다. HTTPS로 공개 페이지를 열어 주세요.';
  }
}
start();
