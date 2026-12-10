'use strict';
// A lesson receives a URL once its experiment is published.
const catalog = [{
  id: 'bitcoin-crypto',
  title: '비트코인과 암호',
  question: '누구나 송금 기록을 볼 수 있는데, 다른 사람이 그 기록을 베껴 내 돈을 가져갈 수 없는 이유는 뭘까?',
  readings: [
    {title:'비트코인 백서 · 영문 PDF',url:'https://bitcoin.org/bitcoin.pdf#page=2',guide:'Satoshi Nakamoto (2008). 2절 Transactions의 그림에서 앞선 거래와 다음 거래를 잇는 화살표를 따라가 보세요.'},
    {title:'Bitcoin Developer Guide · Transactions',url:'https://developer.bitcoin.org/devguide/transactions.html',guide:'거래가 이전 거래의 출력을 어떻게 가리키는지 살펴보세요. ‘UTXO’는 아직 쓰이지 않은 거래 출력입니다.'}
  ],
  lessons: [
    {title:'암호의 회전판', question:'같은 키로 글자를 바꾸고 되돌려 보세요.', url:'./index.html'},
    {title:'대칭키 · 비밀 메시지', question:'같은 암호문을 받아도 열쇠가 다르면 읽을 수 있을까?', url:'./crypto.html?lesson=keys'},
    {title:'해시 · 파일의 지문', question:'온도 기록 한 글자를 바꾸면 파일 지문은 어떻게 달라질까?', url:'./crypto.html?lesson=hash'},
    {title:'공개키와 전자서명 · 앱 업데이트', question:'문구 또는 공개키가 달라져도 서명이 유효할까?', url:'./crypto.html?lesson=sign'},
    {title:'같은 코인을 두 번 보낸다면', question:'같은 돈을 두 팀에 보내겠다고 서명하면 누가 받을까?', url:'./crypto.html?lesson=spend'},
    {title:'블록을 잇는 일', question:'이전 블록의 기록을 바꾸면 다음 블록에 어떤 흔적이 남을까?', url:'./crypto.html?lesson=chain'},
    {title:'송금 세 건을 검토해 블록 만들기', question:'서명, 미사용 출력, 블록 기록을 보고 무엇을 승인할지 판단해 보세요.', url:'./crypto.html?lesson=mission'}
  ]
}];
