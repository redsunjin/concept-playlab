'use strict';
// A lesson receives a URL once its experiment is published.
const catalog = [{
  id: 'bitcoin-crypto',
  title: '비트코인과 암호',
  question: '누구나 거래 기록을 볼 수 있는데, 어떻게 내 코인을 나만 쓸 수 있을까?',
  readings: [
    {title:'비트코인 백서 · 영문 PDF',url:'https://bitcoin.org/bitcoin.pdf',guide:'Satoshi Nakamoto (2008). 2절 Transactions의 그림에서 앞선 거래와 다음 거래를 잇는 화살표를 따라가 보세요.'},
    {title:'Bitcoin Developer Guide · Transactions',url:'https://developer.bitcoin.org/devguide/transactions.html',guide:'거래가 이전 거래의 출력을 어떻게 가리키는지 살펴보세요. ‘UTXO’는 아직 쓰이지 않은 거래 출력입니다.'}
  ],
  lessons: [
    {title:'암호의 회전판', question:'같은 키로 글자를 바꾸고 되돌려 보세요.', url:'./index.html'},
    {title:'대칭키 · 비밀 메시지', question:'같은 암호문을 받아도 열쇠가 다르면 읽을 수 있을까?', url:'./crypto.html?lesson=keys'},
    {title:'해시 · 파일의 지문', question:'온도 기록 한 글자를 바꾸면 파일 지문은 어떻게 달라질까?', url:'./crypto.html?lesson=hash'},
    {title:'공개키와 전자서명 · 앱 업데이트', question:'문구 또는 공개키가 달라져도 서명이 유효할까?', url:'./crypto.html?lesson=sign'},
    {title:'같은 코인을 두 번 보낸다면', question:'이미 쓴 출력을 다시 쓰는 거래는 왜 거절될까?'},
    {title:'블록을 잇는 일', question:'이전 블록의 기록을 바꾸면 다음 블록에 어떤 흔적이 남을까?'},
    {title:'가상 송금 한 건 검증하기', question:'서명, 미사용 출력, 블록 기록을 보고 무엇을 승인할지 판단해 보세요.'}
  ]
}];
function element(tag,text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}
for (const series of catalog) {
  const section = document.createElement('section');
  section.className = 'sources';
  section.id = series.id;
  const available = series.lessons.filter(lesson => lesson.url).length;
  section.append(element('h2',series.title),element('p',series.question),element('small',series.lessons.length+'편 중 '+available+'편 공개'));
  const list = document.createElement('ol');
  for (const lesson of series.lessons) {
    const item = document.createElement('li');
    const label = document.createElement('div');
    const part = series.id==='bitcoin-crypto' ? (series.lessons.indexOf(lesson)<4 ? '암호 이론과 생활' : '비트코인에 적용')+' · ' : '';
    label.append(element('small',part+(lesson.url ? '공개' : '기획 중')));
    const title = element('h3',lesson.title);
    if (lesson.url) {
      const link = element('a',lesson.title+' →');
      link.href = lesson.url;
      title.replaceChildren(link);
    }
    label.append(title);
    item.append(label,element('p',lesson.question));
    list.append(item);
  }
  section.append(list);
  if (series.readings?.length) {
    const sources = document.createElement('details');
    sources.append(element('summary','시리즈 원문 미리 읽기'));
    for (const reading of series.readings) {
      const paragraph = document.createElement('p');
      const link = element('a',reading.title+' ↗');
      link.href = reading.url;
      paragraph.append(link,document.createElement('br'),reading.guide);
      sources.append(paragraph);
    }
    section.append(sources);
  }
  document.getElementById('series-list').append(section);
}
