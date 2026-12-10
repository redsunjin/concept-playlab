'use strict';

const txGuide = 'https://developer.bitcoin.org/devguide/transactions.html';
const chainGuide = 'https://developer.bitcoin.org/devguide/block_chain.html';
const paper = 'https://bitcoin.org/bitcoin.pdf';
const bitcoinLessons = {
  spend: {
    chapter: '05 · 미사용 출력', title: '같은 코인을 두 번 보낸다면?',
    question: '축제 사진부와 방송부가 같은 10사토시를 받으려 합니다. 어느 쪽 거래부터 장부에 넣을까요?',
    specimen: '축제 장부', label: '두 거래가 가리키는 이전 출력', sample: '축제비 #0 · 10사토시', output: '현재 미사용 출력',
    task: '거래를 장부에 넣어 보세요', prompt: '두 거래 모두 지출 권한자의 서명을 받았습니다. 한 팀에 먼저 보내고 다른 팀에도 보내 보세요.',
    choices: ['사진부에 10 보내기', '방송부에 10 보내기', '장부 되돌리기'],
    hint: '첫 팀을 선택하기 전에 두 팀 모두 받을 수 있을지 예상해 보세요.',
    theory: '사토시는 비트코인의 금액 단위입니다. 여기서 출력은 누가 몇 사토시를 다음에 쓸 수 있는지 적은 거래 항목입니다. 입력은 쓰려는 이전 출력을 가리킵니다. 축제비 #0을 쓰면 그 항목이 미사용 목록에서 빠지고, 받은 팀이 쓸 새 출력이 생깁니다. 목록을 줄여서 UTXO라고 부릅니다.',
    caseTitle: '6사토시만 보내려면?', example: '10사토시짜리 출력 하나를 통째로 쓰고 사진부 앞으로 6, 내 거스름돈으로 4인 새 출력을 만들 수 있습니다. 이 예에서는 수수료를 0으로 두었습니다. 실제 거래에서는 입력 합계에서 출력 합계를 뺀 금액이 수수료가 됩니다.',
    transfer: '장부를 되돌리고 순서를 바꾸면 어느 팀이 받나요? 두 번째 팀이 받으려면 무엇이 더 필요할까요?',
    answer: '이 장부에는 먼저 넣은 팀의 출력만 남습니다. 다른 팀에도 보내려면 지출 권한이 있는 별도의 미사용 출력이 필요합니다. 실제 네트워크에서는 노드마다 거래를 본 순서가 다를 수 있어 유효한 체인에 포함된 기록을 기준으로 확인합니다.',
    refs: [['개발자 가이드 · 영어','Bitcoin Developer Guide · Transactions',txGuide,'Introduction의 첫 그림에서 입력이 앞선 거래의 어느 출력을 가리키는지 따라가 보세요.'],['원문 · 영어 PDF','사토시 나카모토 · 비트코인 백서 (2008)',paper,'2절 Transactions에서 수신자가 앞선 소유자의 이중 지출 여부를 알아야 하는 이유를 찾아보세요.']],
    prepare: prepareSpend
  },
  chain: {
    chapter: '06 · 해시 연결과 작업증명', title: '어제 기록을 고치면 오늘 블록은?',
    question: '첫 블록의 금액을 바꾸고, 다음 블록에 적힌 이전 지문이 여전히 맞는지 확인해 보세요.',
    specimen: '블록 A와 B', label: 'A의 거래 기록', sample: '사진부에 6 보내기', output: '계산한 지문 · 앞 8자리',
    task: '두 블록의 연결을 복원하세요', prompt: '6을 7로 고친 뒤 A와 B를 차례로 복구해 보세요. A만 복구한 순간에 두 지문을 비교하세요.',
    choices: ['금액 6 → 7', 'A 작업증명 찾기', 'B 다시 연결하고 작업증명 찾기', '원래 기록으로'],
    hint: 'B는 만들어졌을 때의 A 지문을 가지고 있습니다.',
    theory: '블록은 앞 블록의 지문을 기록합니다. 작업증명은 숫자(논스)를 바꿔 가며 목표 범위에 드는 지문을 찾는 일입니다. 여기서는 SHA-256 지문의 첫 글자가 0이면 통과입니다. 실제 비트코인은 거래들을 요약한 값 등이 들어 있는 블록 헤더를 두 번 해시하고, 그 값을 네트워크의 목표값과 비교합니다.',
    caseTitle: '고친 기록을 모두가 받아들일까?', example: '내 화면의 두 블록을 다시 잇는 데 성공해도 다른 노드의 장부는 그대로입니다. 각 노드는 거래와 블록 규칙을 확인하고, 유효한 체인들 중 누적 작업량이 가장 큰 체인을 따릅니다.',
    transfer: 'B 뒤에 C가 있고 C에는 옛 B 지문이 적혀 있습니다. A부터 고쳤다면 어디까지 다시 작업해야 할까요?',
    answer: 'A에서 시작해 B, C까지 이어집니다. 각 블록은 바로 앞 블록의 새 지문을 기록하고 작업증명 조건도 만족해야 합니다. 뒤에 쌓인 블록이 많을수록 다시 해야 할 작업이 늘어납니다.',
    refs: [['원문 · 영어 PDF','비트코인 백서 · 4절 Proof-of-Work',paper+'#page=3','그림 속 Prev Hash와 Nonce를 찾고 화면의 이전 지문 및 논스와 짝지어 보세요.'],['영상과 그림 · 영어','3Blue1Brown · But how does bitcoin actually work?','https://www.3blue1brown.com/lessons/bitcoin/','영상에서 숫자를 바꿔 조건에 맞는 해시를 찾는 장면을 보세요. 찾는 쪽과 확인하는 쪽 중 누가 더 많이 계산할까요?']],
    prepare: prepareChain
  },
  mission: {
    chapter: '07 · 종합 미션', title: '축제 장부의 검증자가 된다면?',
    question: '블록 후보에 들어온 송금 세 건을 검토하세요. 어느 거래를 담을지 근거까지 선택합니다.',
    specimen: '거래 검토대', label: '후보 거래', sample: '', output: '검증 자료',
    task: '판정과 근거를 고르세요', prompt: '서명 검사표와 이전 출력의 상태를 함께 보세요. 세 건을 검토하면 블록에 담을 수 있습니다.',
    choices: ['승인 · 서명과 출력 모두 유효', '거절 · 서명 불일치', '거절 · 이미 쓴 출력', '검토한 거래로 블록 만들기', '다시 도전'],
    hint: '서로 다른 두 검사를 모두 통과해야 합니다.',
    theory: '서명은 거래에 필요한 키의 승인을 검사하고, 미사용 출력 목록은 지금 쓸 수 있는 금액인지 확인합니다. 두 검사의 역할은 다릅니다. 이 미션은 두 검사에 집중하도록 서명 검사 결과를 미리 제공합니다. 실제 서명 검증은 4편에서 직접 실행할 수 있습니다.',
    caseTitle: '승인과 확인은 언제 다를까?', example: '후보로 승인한 거래는 아직 블록 밖에 있습니다. 유효한 블록이 채택된 체인에 들어가야 첫 확인을 얻습니다. 이후 그 위에 블록 하나가 더 쌓이면 확인 수는 2가 됩니다. 여기서는 한 장부만 쓰고 수수료와 네트워크 경쟁은 생략합니다.',
    transfer: '서명이 맞고 아직 쓰지 않은 출력을 가리키는 거래가 도착했습니다. 그것만으로 이미 1회 확인되었다고 말할 수 있을까요?',
    answer: '아직은 후보입니다. 채택된 체인의 블록에 실제로 포함됐는지도 확인해야 합니다. 5편의 출력 목록과 6편의 블록 연결이 이 지점에서 만납니다.',
    refs: [['개발자 가이드 · 영어','Bitcoin Developer Guide · Transactions',txGuide,'거래 그림에서 입력이 가리키는 출력과 그 출력을 쓸 조건을 찾아보세요.'],['개발자 가이드 · 영어','Bitcoin Developer Guide · Block Chain',chainGuide,'Introduction에서 블록이 어떤 순서로 연결되고 각 노드가 무엇을 검증하는지 살펴보세요.']],
    prepare: prepareMission
  }
};

function prepareSpend() {
  const teams = ['사진부','방송부'];
  const initial = '축제비 #0 · 10사토시';
  let recipient;
  el('output').textContent = initial;
  return choice => {
    if (choice === 2) {
      recipient = undefined;
      return {output:initial, result:'처음 장부입니다. 이번에는 다른 팀부터 선택해 보세요.'};
    }
    if (recipient) return {output:recipient+' #0 · 10사토시', result:'거절 · 축제비 #0은 앞선 거래에서 이미 썼습니다. 서명이 맞아도 다시 쓸 수 없습니다.'};
    recipient = teams[choice];
    return {output:recipient+' #0 · 10사토시', result:'기록 완료 · 축제비 #0을 사용했고 '+recipient+' 앞으로 새 출력이 생겼습니다.'};
  };
}

async function prepareChain() {
  async function block(previous, record, nonce) {
    const hash = hex(await crypto.subtle.digest('SHA-256', bytes(JSON.stringify([previous, record, nonce]))));
    return {previous,record,nonce,hash};
  }
  async function mine(previous, record) {
    for (let nonce = 0; ; nonce++) {
      const candidate = await block(previous,record,nonce);
      if (candidate.hash.startsWith('0')) return candidate;
    }
  }
  // Precompute the small, fixed examples so rapid choices always apply in click order.
  const original = await mine('시작','사진부 6');
  const next = await mine(original.hash,'방송부 4');
  const edited = await block(original.previous,'사진부 7',original.nonce);
  const repaired = await mine(original.previous,edited.record);
  const linked = await mine(repaired.hash,next.record);
  let a = original, b = next;
  function show(result) {
    el('sample').textContent = a.record+' · 논스 '+a.nonce;
    const status = a.hash.startsWith('0') ? '작업 통과' : '작업 미달';
    return {output:'A '+a.hash.slice(0,8)+' ('+status+') / B가 가리키는 A '+b.previous.slice(0,8)+' / B '+b.hash.slice(0,8)+' · 논스 '+b.nonce, result};
  }
  el('output').textContent = show('').output;
  return choice => {
    if (choice===3) { a=original; b=next; return show('원래 기록을 복원했습니다. 두 블록이 연결되어 있습니다.'); }
    if (choice===0) {
      if (a!==original) return show('이미 7로 바꿨습니다. 현재 연결을 확인하세요.');
      a=edited;
      return show('금액을 바꾸자 A의 지문이 바뀌었습니다. B가 가리키는 지문은 그대로입니다.');
    }
    if (a===original) return show('원래 두 블록은 유효합니다. 먼저 A의 금액을 바꿔 보세요.');
    if (choice===1) {
      a=repaired;
      return show(b.previous===a.hash ? '두 블록 모두 복구되었습니다.' : 'A 작업 통과 · 논스 0부터 '+(a.nonce+1)+'번 계산했습니다. B에는 아직 옛 지문이 남아 있습니다.');
    }
    if (!a.hash.startsWith('0')) return show('A가 작업 조건을 통과해야 합니다. A의 작업증명부터 찾아보세요.');
    b=linked;
    return show('연결 복구 · B에 새 A 지문을 넣고 '+(b.nonce+1)+'번 계산해 B의 작업증명도 찾았습니다.');
  };
}

function prepareMission() {
  const cases = [
    {name:'사진 인화비 · 4사토시', evidence:'인화비 #0 · 미사용 / 서명 검사 불일치', answer:1, why:'출력은 남았지만 이 거래를 승인한 서명이 맞지 않습니다.'},
    {name:'마이크 대여비 · 6사토시', evidence:'대여비 #0 · 미사용 / 서명 검사 일치', answer:0, why:'대여비 #0이 남아 있고 지출 권한자의 서명도 맞습니다.'},
    {name:'포스터 값 · 3사토시', evidence:'인쇄비 #0 · 이전 블록에서 사용 / 서명 검사 일치', answer:2, why:'서명은 맞지만 인쇄비 #0은 이미 장부에서 사용됐습니다.'}
  ];
  let current=0, firstTry=0, missed=false, confirmed=false;
  function display() {
    const item=cases[current];
    el('sample').textContent=item ? (current+1)+'/3 · '+item.name : '블록 후보 · 마이크 대여비 1건';
    return item ? item.evidence : confirmed ? '블록에 포함 · 1회 확인 / 대여비 #0 사용 완료' : '후보에만 포함 · 0회 확인 / 아직 블록 밖';
  }
  el('output').textContent=display();
  return choice => {
    let result;
    if (choice===4) {
      current=0; firstTry=0; missed=false; confirmed=false;
      result='세 거래를 처음부터 다시 검토합니다.';
    } else if (choice===3) {
      if (current<cases.length) result='먼저 남은 거래의 판정과 근거를 선택하세요.';
      else {
        confirmed=true;
        result='미션 완료 · 첫 시도에 근거까지 맞힌 거래 '+firstTry+'/3건. 대여비 한 건이 이 연습 장부에서 1회 확인됐습니다.';
      }
    } else if (current===cases.length) {
      result=confirmed ? '미션을 마쳤습니다. 다시 도전할 수 있습니다.' : '세 건 모두 검토했습니다. 승인한 한 건으로 블록을 만드세요.';
    } else {
      const item=cases[current];
      if (choice===item.answer) {
        if (!missed) firstTry++;
        missed=false; current++;
        result=item.name+' 판정 정확 · '+item.why+(current===cases.length?' 이제 블록을 만드세요.':' 다음 거래도 검토하세요.');
      } else {
        missed=true;
        result='다시 확인 · '+(choice===1?'서명 검사표에 적힌 결과부터 확인하세요.':choice===2?'해당 출력이 미사용으로 남아 있는지 보세요.':'승인하려면 서명 일치와 미사용 출력이 모두 필요합니다.');
      }
    }
    return {output:display(),result};
  };
}
