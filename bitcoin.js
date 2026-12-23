'use strict';

const txGuide = 'https://developer.bitcoin.org/devguide/transactions.html';
const confirmationsGuide = 'https://developer.bitcoin.org/devguide/payment_processing.html#verifying-payment';
const paper = 'https://bitcoin.org/bitcoin.pdf';
const bitcoinLessons = {
  spend: {
    chapter: '05 · 미사용 출력', title: '같은 코인을 두 번 보낸다면?',
    question: '준비팀이 같은 축제비 10사토시를 사진부에 보내겠다고 서명했습니다. 방송부에 보내겠다는 요청에도 서명했어요. 장부에는 둘 다 들어갈까요?',
    specimen: '축제 장부', label: '두 팀이 쓰려는 돈', sample: '축제비 10사토시', output: '지금 이 돈을 쓸 수 있는 곳',
    task: '거래를 장부에 넣어 보세요', prompt: '비트코인은 작은 금액을 사토시로 셉니다. 어느 팀부터 기록할지 고르세요. 첫 거래를 넣은 뒤 다른 팀의 요청도 넣어 보세요.',
    choices: ['사진부에 10 보내기', '방송부에 10 보내기', '장부 되돌리기'],
    hint: '두 요청 모두 서명은 맞습니다. 두 요청이 쓰려는 돈도 같은 한 건입니다.',
    theory: '사토시는 비트코인의 금액 단위입니다. 여기서 출력은 누가 몇 사토시를 다음에 쓸 수 있는지 적은 거래 항목입니다. 입력은 쓰려는 이전 출력을 가리킵니다. 축제비를 쓰면 그 항목이 미사용 목록에서 빠지고, 받은 팀이 쓸 새 출력이 생깁니다. 아직 쓰지 않은 출력 하나를 UTXO라고 하고, 이 항목들을 모은 것이 미사용 출력 목록입니다.',
    caseTitle: '6사토시만 보내려면?', example: '10사토시짜리 출력 하나를 통째로 쓰고 사진부 앞으로 6, 내 거스름돈으로 4인 새 출력을 만들 수 있습니다. 여기서는 수수료를 0으로 가정합니다. 실제 거래에서는 입력 합계에서 출력 합계를 뺀 금액이 수수료가 됩니다.',
    transfer: '준비팀이 어제와 똑같은 지급 요청을 실수로 또 냈어요. 서명도 금액도 어제와 같습니다. 장부에서 무엇을 확인하면 두 번 지급하는 일을 막을까요?',
    answer: '그 요청이 가리키는 돈이 아직 남아 있는지 확인합니다. 어제 그 돈을 이미 보냈다면 같은 요청을 다시 받아도 새로 지급할 수 없습니다.',
    refs: [['개발자 가이드 · 영어','Bitcoin Developer Guide · Transactions',txGuide+'#introduction','Introduction의 첫 그림에서 입력이 앞선 거래의 어느 출력을 가리키는지 따라가 보세요.'],['원문 · 영어 PDF','사토시 나카모토 · 비트코인 백서 (2008)',paper+'#page=2','PDF 2쪽의 2절 Transactions에서 수신자가 앞선 소유자의 이중 지출 여부를 알아야 하는 이유를 찾아보세요.']],
    takeaway: '이 장부에 먼저 기록된 팀이 10사토시를 받습니다. 실제로는 채택된 블록에 어느 거래가 들어갔는지가 중요합니다. 두 번째 요청에도 서명은 있지만, 준비팀이 쓰려는 원래 돈은 이미 쓰였습니다.',
    prepare: prepareSpend
  },
  chain: {
    chapter: '06 · 해시 연결과 작업증명', title: '어제 기록을 고치면 오늘 블록은?',
    question: '어제 사진부에 6사토시를 보내기로 서명했습니다. 내 장부에서 6을 7로 고치면 다른 사람도 7을 인정할까요?',
    specimen: '블록 A와 B', label: 'A의 거래 기록', sample: '사진부에 6 보내기', output: '계산한 지문 · 앞 8자리',
    task: '앞 장의 금액 한 글자를 고쳐 보세요', prompt: '오늘 장부 B에는 어제 장부 A의 지문이 적혀 있어요. 먼저 금액을 바꾸고 두 지문을 비교해 보세요.',
    choices: ['① 금액 6 → 7', '숫자 한 번 시험', '통과할 때까지 찾기', 'B 다시 연결하고 서명 검사', '처음부터'], initialEnabled:[true,false,false,false,false],
    hint: '처음에는 두 지문이 같고, 송금인은 6사토시에 서명했습니다.',
    theory: '블록은 앞 블록의 지문을 기록합니다. 작업증명은 숫자(논스)를 바꿔 가며 목표 범위에 드는 지문을 찾는 일입니다. 여기서는 SHA-256 지문의 첫 글자가 0이면 통과입니다. 실제 비트코인은 거래들을 요약한 값 등이 들어 있는 블록 헤더를 두 번 해시하고, 그 값을 네트워크의 목표값과 비교합니다. 이 실험은 블록의 연결과 송금 서명을 따로 검사합니다.',
    caseTitle: '고친 기록을 모두가 받아들일까?', example: '내 화면의 두 블록을 다시 잇는 데 성공해도 다른 노드의 장부는 그대로입니다. 장부를 검사하는 컴퓨터를 노드라고 합니다. 노드는 거래와 블록의 규칙을 모두 확인합니다. 규칙을 통과한 체인이 여럿이면 누적 작업량이 가장 큰 체인을 따릅니다.',
    transfer: 'A에서 첫 글자가 0인 지문을 찾았어요. 그런데 왜 화면에는 아직 B와의 연결이 끊겼다고 나올까요? 근거가 된 두 값을 짚어 보세요.',
    answer: '지금 계산한 A의 지문과 B에 적힌 옛 A 지문이 서로 다릅니다. 첫 글자 0은 A가 이 실험의 작업 조건을 통과했다는 뜻입니다. B를 다시 연결하면 새 A 지문을 B에 적고 B의 작업도 다시 합니다.',
    refs: [['원문 · 영어 PDF','비트코인 백서 · 4절 Proof-of-Work',paper+'#page=3','그림 속 Prev Hash와 Nonce를 찾고 화면의 이전 지문 및 논스와 짝지어 보세요.'],['원문 · 영어 PDF','비트코인 백서 · 5절 Network',paper+'#page=3','5번째 단계에서 노드가 블록을 받아들이기 전에 거래에 대해 검사하는 두 조건을 찾아보세요.'],['영상과 그림 · 영어','3Blue1Brown · But how does bitcoin actually work?','https://www.3blue1brown.com/lessons/bitcoin/','영상에서 숫자를 바꿔 조건에 맞는 해시를 찾는 장면을 보세요. 찾는 쪽과 확인하는 쪽 중 누가 더 많이 계산할까요?']],
    takeaway: 'A를 고치면 지금 계산한 지문이 달라집니다. B에는 옛 지문이 그대로 남아 두 값이 어긋납니다. 조건을 만족할 숫자를 찾을 때는 여러 번 계산할 수 있지만, 찾은 숫자는 한 번 계산해 확인할 수 있습니다.',
    prepare: prepareChain
  },
  mission: {
    chapter: '07 · 종합 미션', title: '축제 장부의 검증자가 된다면?',
    question: '축제비 송금 요청 세 건이 도착했습니다. 장부 담당자인 여러분은 어느 요청을 받아들일까요?',
    specimen: '거래 검토대', label: '지금 보는 거래', sample: '', output: '검증 자료',
    task: '판정과 근거를 고르세요', prompt: '검사 결과와 지난 지출 기록을 함께 읽으세요. 누가 이 송금을 승인했는지, 같은 돈을 전에 보낸 적이 있는지가 단서입니다.',
    choices: ['승인 · 두 검사 통과', '거절 · 서명이 다름', '거절 · 이미 쓴 돈', '블록에 담기', '다시 도전', '다음 거래 보기'], initialEnabled:[true,true,true,false,false,false],
    hint: '선택하기 전에 판단의 근거가 된 한 줄을 짚어 보세요.',
    theory: '서명은 거래에 필요한 키의 승인을 검사하고, 미사용 출력 목록은 지금 쓸 수 있는 금액인지 확인합니다. 두 검사의 역할은 다릅니다. 세 건의 연습 문제는 서명 검사 결과를 미리 제공합니다. 아래 송금 실험에서는 브라우저가 직접 서명을 만들고 확인합니다.',
    caseTitle: '승인과 확인은 언제 다를까?', example: '후보로 승인한 거래는 아직 블록 밖에 있습니다. 유효한 블록이 채택된 체인에 들어가야 첫 확인을 얻습니다. 이후 그 위에 블록 하나가 더 쌓이면 확인 수는 2가 됩니다. 체인이 바뀌어 그 거래가 빠지면 확인 수도 달라질 수 있습니다. 여기서는 한 장부만 쓰고 수수료와 네트워크 경쟁은 생략합니다.',
    transfer: '지후는 공개 장부에서 민지의 지난 송금과 서명을 보았습니다. 받는 사람을 자기로 바꾼 새 거래에 민지의 옛 서명을 붙이면 돈을 받을 수 있을까요?',
    answer: '받을 수 없습니다. 받는 사람이 달라지면 민지가 승인했던 거래 내용도 달라집니다. 이 예에서 옛 서명은 새 거래의 검사를 통과하지 못합니다. 거래를 읽을 수 있어도 민지 대신 새 송금을 승인할 수는 없습니다.',
    refs: [['개발자 가이드 · 영어','Bitcoin Developer Guide · Transactions',txGuide,'거래 그림에서 입력이 가리키는 출력과 그 출력을 쓸 조건을 찾아보세요.'],['개발자 가이드 · 영어','Bitcoin Developer Guide · Payment Processing',confirmationsGuide,'Verifying Payment의 0 confirmations와 1 confirmation을 비교하세요. 두 설명 사이에서 거래에 어떤 일이 생겼나요?']],
    takeaway: '거래를 승인하려면 서명이 맞고 돈도 남아 있어야 합니다. 이 연습 장부에서는 승인한 거래를 블록에 담으면 첫 확인을 얻습니다.',
    prepare: prepareMission
  }
};

function prepareSpend() {
  const teams = ['사진부','방송부'];
  const initial = '축제 준비팀 · 10사토시 (아직 쓸 수 있음)';
  let recipient;
  el('output').textContent = initial;
  return choice => {
    if (choice === 2) {
      recipient = undefined;
      return {cue:'spend-intro',output:initial, result:'처음 장부입니다. 이번에는 다른 팀부터 선택해 보세요.'};
    }
    if (recipient) return {cue:'spend-used',output:recipient+' · 10사토시 / 원래 축제비는 사용 완료', result:'거절 · 준비팀이 쓰려던 축제비는 이미 '+recipient+'에 보냈습니다. 장부를 되돌려 반대 순서도 시험해 보세요.'};
    recipient = teams[choice];
    return {cue:choice===0?'spend-photo':'spend-broadcast',output:recipient+' · 10사토시 / 원래 축제비는 사용 완료', result:'기록 완료 · 이제 '+recipient+'가 이 돈을 쓸 수 있습니다. 준비팀이 같은 돈을 한 번 더 보내면 어떻게 될까요?'};
  };
}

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

async function prepareChain() {
  const original = await mine('시작','사진부 6');
  const next = await mine(original.hash,'방송부 4');
  const edited = await block(original.previous,'사진부 7',original.nonce);
  const sender = await newSigningPair();
  const signature = await signText(sender.privateKey, original.record);
  let a = original, b = next, tries = 0;
  let signatureStatus = '원래 송금 · 6사토시';
  const input = el('nonce');
  const table = el('attempts');
  const rows = table.tBodies[0];
  el('nonce-field').hidden = false;
  table.hidden = false;
  el('nonce-comparison').hidden = false;

  function searching() {
    return a !== original && !a.hash.startsWith('0');
  }
  function show(result, cue = 'chain-intro') {
    const linked = a.hash === b.previous;
    const status = linked ? '내 장부 · 연결됨' : '내 장부 · 연결 끊김';
    input.disabled = !searching();
    el('sample').textContent = a.record+'사토시 · 숫자 '+a.nonce;
    return {
      output:status+'\n'+signatureStatus+'\n지금 A의 지문　'+a.hash.slice(0,8)+'\nB에 적힌 A 지문　'+b.previous.slice(0,8),
      result, cue,
      enabled:[a===original,searching(),searching() && tries>0,!linked && !searching(),a!==original]
    };
  }
  function displayAttempt(rowId, candidate) {
    const cells=el(rowId).cells;
    cells[1].textContent=candidate?.nonce ?? '—';
    cells[2].textContent='—';
    cells[3].textContent='대기';
    if (!candidate) return;
    const first=document.createElement('strong');
    first.textContent=candidate.hash[0];
    cells[2].replaceChildren(first,candidate.hash.slice(1,8));
    cells[3].textContent=candidate.hash.startsWith('0')?'통과':'실패';
  }
  function record(candidate) {
    const passed = candidate.hash.startsWith('0');
    const row = rows.insertRow(0);
    for (const value of [candidate.nonce,candidate.hash.slice(0,8),passed?'통과':'실패']) {
      row.insertCell().textContent=value;
    }
    if (passed) row.className='matched';
    if (rows.rows.length>3) rows.deleteRow(3);
    tries++;
    return passed;
  }
  el('output').textContent=show('').output;
  return async choice => {
    if (choice===4) {
      a=original; b=next; tries=0;
      signatureStatus='원래 송금 · 6사토시';
      rows.replaceChildren();
      displayAttempt('manual-attempt',null);
      displayAttempt('auto-attempt',null);
      input.value=String(original.nonce+1);
      return show('원래 장부와 시험 기록을 복원했습니다.');
    }
    if (choice===0) {
      a=edited;
      signatureStatus='7사토시 · 서명 검사 전';
      input.value=String(a.nonce+1);
      return show('두 지문이 달라졌어요. 이번엔 금액을 그대로 두고 시험할 숫자를 바꿔 지문이 0으로 시작하는지 보세요.', 'chain-change');
    }
    if (choice===3) {
      const valid = await verifyText(sender.publicKey,signature,a.record);
      b=await mine(a.hash,next.record);
      signatureStatus=valid ? '서명 일치' : '서명 불일치 · 블록 거절';
      return show(valid
        ? '내 장부의 연결과 송금 서명이 모두 맞습니다.'
        : '내 장부는 다시 연결됐지만 서명 검사에 실패했어요. 6사토시에 한 서명으로는 7사토시를 보낼 수 없어서 다른 참여자는 이 블록을 거절합니다.', valid ? 'chain-recap' : 'chain-end');
    }
    if (!input.value || !input.validity.valid) {
      return show('0부터 999999 사이의 정수를 입력하세요.', 'chain-number');
    }
    let nonce=input.valueAsNumber;
    do {
      a=await block(original.previous,edited.record,nonce);
      const passed=record(a);
      if (choice===1) displayAttempt('manual-attempt',a);
      else if (passed) displayAttempt('auto-attempt',a);
      if (passed) {
        input.value=String(a.nonce);
        return show('A 작업 통과 · 숫자 '+a.nonce+'의 지문은 0으로 시작합니다. 총 '+tries+'번 시험했습니다. A는 통과했는데 B는 왜 아직 끊겨 있을까요? 위에 표시된 두 지문을 비교한 뒤 B를 다시 연결하세요.', 'chain-pass');
      }
      nonce=(nonce+1)%1000000;
    } while (choice===2);
    input.value=String(nonce);
    return show('실패 · 숫자 '+a.nonce+'의 지문은 '+a.hash[0]+'로 시작합니다. 다른 숫자를 시험해 보세요.', 'chain-fail');
  };
}

function prepareMission() {
  setupTransfer();
  const firstSet = [
    {cue:'mission-photo', name:'사진 인화비 · 4사토시', evidence:'서명 검사　인화비 담당자의 공개키로 확인 실패\n장부 기록　인화비 4사토시가 남아 있음', answer:1, why:'인화비는 남아 있지만 돈을 쓸 사람의 서명이 맞지 않아요.'},
    {cue:'mission-mic', name:'마이크 대여비 · 6사토시', evidence:'서명 검사　대여비 담당자의 공개키로 확인 성공\n장부 기록　대여비 6사토시가 남아 있음', answer:0, why:'대여비가 남아 있고 지출 권한자의 서명도 맞습니다.'},
    {cue:'mission-poster', name:'포스터 값 · 3사토시', evidence:'서명 검사　인쇄비 담당자의 공개키로 확인 성공\n장부 기록　이 3사토시는 어제 인쇄소에 지급', answer:2, why:'서명은 맞지만 인쇄비는 이미 장부에서 사용됐습니다.'}
  ];
  const secondSet = [
    {cue:'mission-lunch', name:'도시락 값 · 5사토시', evidence:'서명 검사　식비 담당자의 공개키로 확인 성공\n장부 기록　이 5사토시는 아침에 식당에 지급', answer:2, why:'담당자가 승인했어도 식당에 이미 보낸 돈은 또 쓸 수 없습니다.'},
    {cue:'mission-bus', name:'버스비 · 8사토시', evidence:'서명 검사　교통비 담당자의 공개키로 확인 실패\n장부 기록　교통비 8사토시가 남아 있음', answer:1, why:'돈은 남아 있지만 교통비 담당자가 승인한 요청인지 확인되지 않았습니다.'},
    {cue:'mission-water', name:'물 구입비 · 2사토시', evidence:'서명 검사　물품비 담당자의 공개키로 확인 성공\n장부 기록　물품비 2사토시는 아직 쓰지 않음', answer:0, why:'담당자의 서명이 맞고 이 돈을 지급한 기록도 없습니다.'}
  ];
  let cases=firstSet;
  function acceptedName() {
    return cases.find(item=>item.answer===0).name.split(' · ')[0];
  }
  let current=0, firstTry=0, missed=false, confirmed=false, reviewed=false;
  function display() {
    const item=cases[current];
    const stage=confirmed ? '블록에 담긴 거래' : '블록 후보';
    el('sample').textContent=item ? (current+1)+'/3 · '+item.name : stage+' · '+acceptedName()+' 1건';
    return item ? item.evidence : confirmed ? '블록에 포함 · 1회 확인 / '+acceptedName()+' 사용 완료' : '후보에만 포함 · 0회 확인 / 아직 블록 밖';
  }
  el('output').textContent=display();
  return choice => {
    let result, cue;
    if (choice===4) {
      if (confirmed) cases=cases===firstSet ? secondSet : firstSet;
      current=0; firstTry=0; missed=false; confirmed=false; reviewed=false;
      result='세 거래를 처음부터 검토합니다. 어떤 기록을 근거로 골랐는지 짚어 보세요.';
    } else if (choice===5 && reviewed) {
      current++; reviewed=false; missed=false;
      result=current===cases.length ? '세 거래 중 '+acceptedName()+'만 통과했어요. 블록에 담아 확인 수를 살펴보세요.' : '새 거래입니다. 두 줄을 읽고 판정하세요.';
    } else if (choice===3) {
      if (current<cases.length) result='먼저 남은 거래의 판정과 근거를 선택하세요.';
      else {
        confirmed=true;
        result='미션 완료 · 첫 시도에 근거까지 맞힌 거래 '+firstTry+'/3건. '+acceptedName()+' 한 건이 이 연습 장부에서 1회 확인됐습니다. 아래에서 직접 송금에 서명해 보세요.';
      }
    } else if (current===cases.length) {
      result=confirmed ? '미션을 마쳤습니다. 다시 도전할 수 있습니다.' : '세 건 모두 검토했습니다. 승인한 한 건으로 블록을 만드세요.';
    } else {
      const item=cases[current];
      if (choice===item.answer) {
        if (!missed) firstTry++;
        reviewed=true;
        cue = ['mission-approved','mission-reject','mission-spent'][item.answer];
        result=item.name+' 판정 정확 · '+item.why;
      } else {
        cue = ['mission-retry','mission-money','mission-sign'][choice];
        missed=true;
        result='다시 확인 · '+(choice===1?'담당자의 공개키로 검사에 성공했습니다. 이번에는 장부에서 이 돈을 쓴 기록을 찾아보세요.':choice===2?'장부에는 돈이 남아 있습니다. 이 요청을 담당자가 승인했는지도 확인해 보세요.':'두 단서 중 어느 쪽이 승인과 맞지 않는지 찾아보세요. 서명은 확인됐나요? 쓰려는 돈은 남았나요?');
      }
    }
    const judging=current<cases.length && !reviewed;
    cue ||= confirmed ? 'mission-done' : cases[current]?.cue || 'mission-block';
    return {cue,output:display(),result,enabled:[judging,judging,judging,current===cases.length && !confirmed,reviewed || missed || current>0,reviewed], labels:{4:confirmed?'다른 거래로 도전':'다시 도전',5:current===cases.length-1?'검토 결과 보기':'다음 거래 보기'}};
  };
}

// Each participant starts with a copy of the same unspent output.
function setupTransfer() {
  const lab = el('transfer-lab');
  const step = el('send-step');
  const change = el('change-recipient');
  const reset = el('send-reset');
  const feedback = el('send-result');
  const initialMessage = feedback.textContent;
  feedback.dataset.cue = 'send-start';
  const [signed,checked,proof,...copies] = lab.querySelectorAll('li span');
  const input = '축제비 1번';
  const payment = recipient => '민지 → '+recipient+' · 6사토시';
  const record = recipient => JSON.stringify([input,payment(recipient)]);
  const participants = copies.map(label=>({label,unspent:new Set()}));
  let sender, signature, previous, candidate, nextAction;
  lab.hidden = false;

  function restart() {
    for (const peer of participants) {
      peer.unspent = new Set([input]);
      peer.label.textContent = '대기';
    }
    signed.textContent = checked.textContent = proof.textContent = '대기';
    el('payment').textContent = payment('수아');
    feedback.dataset.cue = 'send-start';
    feedback.textContent = initialMessage;
    step.textContent = '송금에 서명하기';
    change.hidden = true;
    nextAction = signPayment;
  }

  async function signPayment() {
    sender = await newSigningPair();
    signature = await signText(sender.privateKey,record('수아'));
    signed.textContent = '수아에게 6사토시';
    feedback.dataset.cue = 'send-signed';
    feedback.textContent = '민지가 수아에게 보내기로 서명했어요. 원래 요청을 검사하거나, 지후로 이름만 바꿔 옛 서명이 통하는지 시험하세요.';
    step.textContent = '원래 요청 검사하기';
    change.hidden = false;
    nextAction = checkPayment;
  }

  async function checkPayment(recipient='수아') {
    const valid = await verifyText(sender.publicKey,signature,record(recipient));
    el('payment').textContent = payment(recipient);
    if (!valid) {
      checked.textContent = '서명 불일치';
      feedback.dataset.cue = 'send-wrong';
      feedback.textContent = '거절됐습니다. 수아에게 보내기로 한 서명은 지후에게 보내는 요청에 쓸 수 없어요. 원래 요청을 검사해 보세요.';
      return;
    }
    if (!participants[0].unspent.has(input)) {
      feedback.dataset.cue = 'send-reject';
      feedback.textContent = '서명은 여전히 맞지만 민지는 이 6사토시를 이미 보냈어요. 같은 요청을 다시 보내도 두 번째 지급은 거절됩니다.';
      checked.textContent = '재요청 거절 · 이미 사용';
      step.textContent = '새 송금 시작하기';
      nextAction = restart;
      return;
    }
    checked.textContent = '서명 일치 · 미사용';
    change.hidden = true;
    feedback.dataset.cue = 'send-check';
    feedback.textContent = '서명이 맞고 아직 쓰지 않은 돈입니다. 지금은 0회 확인이에요. 이 거래를 넣고 앞 블록과 연결할 지문을 찾아보세요.';
    step.textContent = '블록 만들기';
    nextAction = buildBlock;
  }

  async function buildBlock() {
    previous = await mine('시작',input);
    candidate = await mine(previous.hash,JSON.stringify([record('수아'),hex(signature)]));
    proof.textContent = candidate.hash.slice(0,8)+'…';
    feedback.dataset.cue = 'send-block';
    feedback.textContent = '지문이 0으로 시작하는 블록을 찾았습니다. 수아와 지후가 각자 이 블록과 송금 내용을 확인할 차례예요.';
    step.textContent = '두 장부에서 검증하기';
    nextAction = verifyBlock;
  }

  async function verifyBlock() {
    const [message,signatureHex] = JSON.parse(candidate.record);
    const receivedSignature = Uint8Array.from(signatureHex.match(/../g),pair=>parseInt(pair,16));
    const [source] = JSON.parse(message);
    for (const peer of participants) {
      const calculated = await block(previous.hash,candidate.record,candidate.nonce);
      const valid = candidate.previous===previous.hash && calculated.hash===candidate.hash
        && calculated.hash.startsWith('0')
        && await verifyText(sender.publicKey,receivedSignature,message) && peer.unspent.has(source);
      if (!valid) throw new Error('Invalid practice block');
    }
    checked.textContent = '서명 일치 · 사용 완료';
    for (const peer of participants) {
      peer.unspent.delete(source);
      peer.label.textContent = '수아에게 6 · 1회 확인';
    }
    feedback.dataset.cue = 'send-done';
    feedback.textContent = '두 장부에 수아의 거래가 기록됐습니다. 지후도 내용을 볼 수 있어요. 같은 서명으로 같은 돈을 한 번 더 보내 볼까요?';
    step.textContent = '같은 요청 다시 보내기';
    nextAction = checkPayment;
  }

  async function perform(action) {
    const focused = document.activeElement;
    step.disabled = change.disabled = reset.disabled = true;
    try {
      await action();
    } catch {
      restart();
      feedback.dataset.cue = 'error';
      feedback.textContent = '송금 실험을 시작하지 못했습니다. 브라우저에서 페이지를 다시 열어 주세요.';
    } finally {
      step.disabled = change.disabled = false;
      reset.disabled = nextAction===signPayment;
      if (lab.contains(focused)) step.focus({preventScroll:true});
    }
  }
  step.onclick = () => perform(nextAction);
  change.onclick = () => perform(()=>checkPayment('지후'));
  reset.onclick = () => perform(restart);
  restart();
}
