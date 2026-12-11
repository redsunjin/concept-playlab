'use strict';

const txGuide = 'https://developer.bitcoin.org/devguide/transactions.html';
const confirmationsGuide = 'https://developer.bitcoin.org/devguide/payment_processing.html#verifying-payment';
const paper = 'https://bitcoin.org/bitcoin.pdf';
const bitcoinLessons = {
  spend: {
    chapter: '05 · 미사용 출력', title: '같은 코인을 두 번 보낸다면?',
    question: '준비팀이 같은 축제비 10사토시를 사진부에 보내겠다고 서명했습니다. 방송부에 보내겠다는 요청에도 서명했어요. 장부에는 둘 다 들어갈까요?',
    specimen: '축제 장부', label: '두 팀이 쓰려는 돈', sample: '축제비 10사토시', output: '지금 이 돈을 쓸 수 있는 곳',
    task: '거래를 장부에 넣어 보세요', prompt: '사토시는 금액을 세는 단위입니다. 어느 팀부터 기록할지 고르세요. 첫 거래를 넣은 뒤 다른 팀의 요청도 넣어 보세요.',
    choices: ['사진부에 10 보내기', '방송부에 10 보내기', '장부 되돌리기'],
    hint: '두 요청 모두 서명은 맞습니다. 두 요청이 쓰려는 돈도 같은 한 건입니다.',
    theory: '사토시는 비트코인의 금액 단위입니다. 여기서 출력은 누가 몇 사토시를 다음에 쓸 수 있는지 적은 거래 항목입니다. 입력은 쓰려는 이전 출력을 가리킵니다. 축제비를 쓰면 그 항목이 미사용 목록에서 빠지고, 받은 팀이 쓸 새 출력이 생깁니다. 아직 쓰지 않은 출력 하나를 UTXO라고 하고, 이 항목들을 모은 것이 미사용 출력 목록입니다.',
    caseTitle: '6사토시만 보내려면?', example: '10사토시짜리 출력 하나를 통째로 쓰고 사진부 앞으로 6, 내 거스름돈으로 4인 새 출력을 만들 수 있습니다. 이 예에서는 수수료를 0으로 두었습니다. 실제 거래에서는 입력 합계에서 출력 합계를 뺀 금액이 수수료가 됩니다.',
    transfer: '준비팀이 어제와 똑같은 지급 요청을 실수로 또 냈어요. 서명도 금액도 어제와 같습니다. 장부에서 무엇을 확인하면 두 번 지급하는 일을 막을까요?',
    answer: '그 요청이 가리키는 돈이 아직 남아 있는지 확인합니다. 어제 그 돈을 이미 보냈다면 같은 요청을 다시 받아도 새로 지급할 수 없습니다.',
    refs: [['개발자 가이드 · 영어','Bitcoin Developer Guide · Transactions',txGuide+'#introduction','Introduction의 첫 그림에서 입력이 앞선 거래의 어느 출력을 가리키는지 따라가 보세요.'],['원문 · 영어 PDF','사토시 나카모토 · 비트코인 백서 (2008)',paper+'#page=2','PDF 2쪽의 2절 Transactions에서 수신자가 앞선 소유자의 이중 지출 여부를 알아야 하는 이유를 찾아보세요.']],
    takeaway: '이 연습 장부에 먼저 기록된 팀이 10사토시를 받습니다. 두 번째 요청에도 서명은 있지만, 준비팀이 쓰려는 원래 돈은 이미 쓰였습니다.',
    prepare: prepareSpend
  },
  chain: {
    chapter: '06 · 해시 연결과 작업증명', title: '어제 기록을 고치면 오늘 블록은?',
    question: '어제 장부의 6만 7로 고친다고 해 봅시다. 오늘 장부는 그대로인데도 고친 흔적을 찾을 수 있을까요?',
    specimen: '블록 A와 B', label: 'A의 거래 기록', sample: '사진부에 6 보내기', output: '계산한 지문 · 앞 8자리',
    task: '앞 장의 금액 한 글자를 고쳐 보세요', prompt: 'B에는 어제 계산한 A의 지문이 적혀 있습니다. 금액을 고친 뒤, 숫자를 바꿔 첫 글자가 0인 지문을 찾아보세요.',
    choices: ['① 금액 6 → 7', '숫자 한 번 시험', '통과할 때까지 찾기', 'B 다시 연결', '처음부터'], initialEnabled:[true,false,false,false,false],
    hint: '시작할 때는 ‘지금 A의 지문’과 ‘B에 적힌 A 지문’이 같습니다.',
    theory: '블록은 앞 블록의 지문을 기록합니다. 작업증명은 숫자(논스)를 바꿔 가며 목표 범위에 드는 지문을 찾는 일입니다. 여기서는 SHA-256 지문의 첫 글자가 0이면 통과입니다. 실제 비트코인은 거래들을 요약한 값 등이 들어 있는 블록 헤더를 두 번 해시하고, 그 값을 네트워크의 목표값과 비교합니다.',
    caseTitle: '고친 기록을 모두가 받아들일까?', example: '내 화면의 두 블록을 다시 잇는 데 성공해도 다른 노드의 장부는 그대로입니다. 각 노드는 거래와 블록 규칙을 확인하고, 유효한 체인들 중 누적 작업량이 가장 큰 체인을 따릅니다.',
    transfer: 'A에서 첫 글자가 0인 지문을 찾았어요. 그런데 왜 화면에는 아직 B와의 연결이 끊겼다고 나올까요? 근거가 된 두 값을 짚어 보세요.',
    answer: '지금 계산한 A의 지문과 B에 적힌 옛 A 지문이 서로 다릅니다. 첫 글자 0은 A가 이 실험의 작업 조건을 통과했다는 뜻입니다. B를 다시 연결하면 새 A 지문을 B에 적고 B의 작업도 다시 합니다.',
    refs: [['원문 · 영어 PDF','비트코인 백서 · 4절 Proof-of-Work',paper+'#page=3','그림 속 Prev Hash와 Nonce를 찾고 화면의 이전 지문 및 논스와 짝지어 보세요.'],['영상과 그림 · 영어','3Blue1Brown · But how does bitcoin actually work?','https://www.3blue1brown.com/lessons/bitcoin/','영상에서 숫자를 바꿔 조건에 맞는 해시를 찾는 장면을 보세요. 찾는 쪽과 확인하는 쪽 중 누가 더 많이 계산할까요?']],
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
    theory: '서명은 거래에 필요한 키의 승인을 검사하고, 미사용 출력 목록은 지금 쓸 수 있는 금액인지 확인합니다. 두 검사의 역할은 다릅니다. 이 미션은 두 검사에 집중하도록 서명 검사 결과를 미리 제공합니다. 실제 서명 검증은 4편에서 직접 실행할 수 있습니다.',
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
      return {output:initial, result:'처음 장부입니다. 이번에는 다른 팀부터 선택해 보세요.'};
    }
    if (recipient) return {output:recipient+' · 10사토시 / 원래 축제비는 사용 완료', result:'거절 · 준비팀이 쓰려던 축제비는 이미 '+recipient+'에 보냈습니다. 장부를 되돌려 반대 순서도 시험해 보세요.'};
    recipient = teams[choice];
    return {output:recipient+' · 10사토시 / 원래 축제비는 사용 완료', result:'기록 완료 · 이제 '+recipient+'가 이 돈을 쓸 수 있습니다. 준비팀이 같은 돈을 한 번 더 보내면 어떻게 될까요?'};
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
  const original = await mine('시작','사진부 6');
  const next = await mine(original.hash,'방송부 4');
  const edited = await block(original.previous,'사진부 7',original.nonce);
  let a = original, b = next, tries = 0;
  const input = el('nonce');
  const table = el('attempts');
  const rows = table.tBodies[0];
  el('nonce-field').hidden = false;
  table.hidden = false;
  el('nonce-comparison').hidden = false;

  function searching() {
    return a !== original && !a.hash.startsWith('0');
  }
  function show(result) {
    const linked = a.hash === b.previous;
    const status = linked ? '연결됨 · 두 지문이 같아요' : '연결 끊김 · 두 지문이 달라요';
    input.disabled = !searching();
    el('sample').textContent = a.record+'사토시 · 숫자 '+a.nonce;
    return {
      output:status+'\n지금 A의 지문　'+a.hash.slice(0,8)+'\nB에 적힌 A 지문　'+b.previous.slice(0,8),
      result,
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
      rows.replaceChildren();
      displayAttempt('manual-attempt',null);
      displayAttempt('auto-attempt',null);
      input.value=String(original.nonce+1);
      return show('원래 장부와 시험 기록을 복원했습니다.');
    }
    if (choice===0) {
      a=edited;
      input.value=String(a.nonce+1);
      return show('금액을 바꾸자 지문이 달라졌습니다. 원하는 숫자를 입력하거나 표시된 숫자로 첫 시도를 해 보세요.');
    }
    if (choice===3) {
      b=await mine(a.hash,next.record);
      return show('연결 복구 · B에 새 A 지문을 적고 B의 작업증명도 다시 찾았습니다.');
    }
    if (!input.value || !input.validity.valid) {
      return show('0부터 999999 사이의 정수를 입력하세요.');
    }
    let nonce=input.valueAsNumber;
    do {
      a=await block(original.previous,edited.record,nonce);
      const passed=record(a);
      if (choice===1) displayAttempt('manual-attempt',a);
      else if (passed) displayAttempt('auto-attempt',a);
      if (passed) {
        return show('A 작업 통과 · 숫자 '+a.nonce+'의 지문은 0으로 시작합니다. 총 '+tries+'번 시험했습니다. A는 통과했는데 B는 왜 아직 끊겨 있을까요? 위에 표시된 두 지문을 비교한 뒤 B를 다시 연결하세요.');
      }
      nonce=(nonce+1)%1000000;
    } while (choice===2);
    input.value=String(nonce);
    return show('실패 · 숫자 '+a.nonce+'의 지문은 '+a.hash[0]+'로 시작합니다. 다른 숫자를 시험해 보세요.');
  };
}

function prepareMission() {
  const firstSet = [
    {name:'사진 인화비 · 4사토시', evidence:'서명 검사　인화비 담당자의 공개키로 확인 실패\n장부 기록　인화비 4사토시가 남아 있음', answer:1, why:'인화비는 남아 있지만 돈을 쓸 사람의 서명이 맞지 않아요.'},
    {name:'마이크 대여비 · 6사토시', evidence:'서명 검사　대여비 담당자의 공개키로 확인 성공\n장부 기록　대여비 6사토시가 남아 있음', answer:0, why:'대여비가 남아 있고 지출 권한자의 서명도 맞습니다.'},
    {name:'포스터 값 · 3사토시', evidence:'서명 검사　인쇄비 담당자의 공개키로 확인 성공\n장부 기록　이 3사토시는 어제 인쇄소에 지급', answer:2, why:'서명은 맞지만 인쇄비는 이미 장부에서 사용됐습니다.'}
  ];
  const secondSet = [
    {name:'도시락 값 · 5사토시', evidence:'서명 검사　식비 담당자의 공개키로 확인 성공\n장부 기록　이 5사토시는 아침에 식당에 지급', answer:2, why:'담당자가 승인했어도 식당에 이미 보낸 돈은 또 쓸 수 없습니다.'},
    {name:'버스비 · 8사토시', evidence:'서명 검사　교통비 담당자의 공개키로 확인 실패\n장부 기록　교통비 8사토시가 남아 있음', answer:1, why:'돈은 남아 있지만 교통비 담당자가 승인한 요청인지 확인되지 않았습니다.'},
    {name:'물 구입비 · 2사토시', evidence:'서명 검사　물품비 담당자의 공개키로 확인 성공\n장부 기록　물품비 2사토시는 아직 쓰지 않음', answer:0, why:'담당자의 서명이 맞고 이 돈을 지급한 기록도 없습니다.'}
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
    return item ? item.evidence : confirmed ? '블록에 포함 · 1회 확인 / 대여비 사용 완료' : '후보에만 포함 · 0회 확인 / 아직 블록 밖';
  }
  el('output').textContent=display();
  return choice => {
    let result;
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
        result='미션 완료 · 첫 시도에 근거까지 맞힌 거래 '+firstTry+'/3건. '+acceptedName()+' 한 건이 이 연습 장부에서 1회 확인됐습니다. 다른 거래로도 판단해 보세요.';
      }
    } else if (current===cases.length) {
      result=confirmed ? '미션을 마쳤습니다. 다시 도전할 수 있습니다.' : '세 건 모두 검토했습니다. 승인한 한 건으로 블록을 만드세요.';
    } else {
      const item=cases[current];
      if (choice===item.answer) {
        if (!missed) firstTry++;
        reviewed=true;
        result=item.name+' 판정 정확 · '+item.why;
      } else {
        missed=true;
        result='다시 확인 · '+(choice===1?'담당자의 공개키로 검사에 성공했습니다. 이번에는 장부에서 이 돈을 쓴 기록을 찾아보세요.':choice===2?'장부에는 돈이 남아 있습니다. 이 요청을 담당자가 승인했는지도 확인해 보세요.':'두 단서 중 어느 쪽이 승인과 맞지 않는지 찾아보세요. 서명은 확인됐나요? 쓰려는 돈은 남았나요?');
      }
    }
    const judging=current<cases.length && !reviewed;
    return {output:display(),result,enabled:[judging,judging,judging,current===cases.length && !confirmed,reviewed || missed || current>0,reviewed], labels:{4:confirmed?'다른 거래로 도전':'다시 도전',5:current===cases.length-1?'검토 결과 보기':'다음 거래 보기'}};
  };
}
