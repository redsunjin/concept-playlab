'use strict';
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const byId = id => document.getElementById(id);
const turn = (letter, steps) => alphabet[(alphabet.indexOf(letter) + steps + 26) % 26];
const transform = (word, steps) => [...word].map(letter => turn(letter, steps)).join('');
const challenges = [
  { word: 'WAVE', key: 5, choices: [3, 5, 7] },
  { word: 'QUIZ', key: 9, choices: [6, 12, 9] },
  { word: 'LAB', key: 2, choices: [2, 4, 8] }
];
let round = 0;
let solved = false;

function svgNode(name, attrs, label) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [attr, value] of Object.entries(attrs)) node.setAttribute(attr, value);
  if (label) node.textContent = label;
  return node;
}
function drawWheel(key, letter) {
  const wheel = byId('wheel');
  const nodes = [];
  const ring = (r, stroke, fill) => svgNode('circle', {cx:160,cy:160,r,stroke,fill});
  nodes.push(ring(152,'#77918e','#1b3638'),ring(125,'#657e7a','#183537'),ring(97,'#698580','#142e31'));
  for (let i=0; i<26; i++) {
    const angle = (i / 26 * 2 - .5) * Math.PI;
    function point(radius) {
      return {x:160+Math.cos(angle)*radius, y:160+Math.sin(angle)*radius};
    }
    const active = alphabet[i] === letter;
    for (const [radius, value, ink] of [[139, alphabet[i], '#f7faf4'],[111, key===null ? '·' : turn(alphabet[i],key), '#a2ebcf']]) {
      const pos = point(radius);
      if (active) nodes.push(svgNode('circle',{cx:pos.x,cy:pos.y,r:11,fill:ink}));
      nodes.push(svgNode('text',{...pos,'text-anchor':'middle','dominant-baseline':'central',fill:active?'#142e31':ink,'font-family':'monospace','font-size':15,'font-weight':active?800:500},value));
    }
  }
  const middle = (y,size,color,label) => svgNode('text',{x:160,y,'text-anchor':'middle',fill:color,'font-family':'monospace','font-size':size},label);
  nodes.push(middle(146,12,'#b0c8c1','KEY '+(key===null?'?':'+'+key)),middle(182,32,'#fcfff8',letter+' → '+(key===null?'?':turn(letter,key))));
  wheel.replaceChildren(...nodes);
  byId('indicator').textContent = key===null ? 'KEY ?' : 'KEY +'+String(key).padStart(2,'0');
}
function updateExperiment() {
  const key = Number(byId('shift').value);
  byId('amount').textContent = key+'칸';
  byId('cipher').textContent = transform('SIGNAL',key);
  byId('less').disabled = key === 0;
  byId('more').disabled = key === 25;
  byId('observation').dataset.cue = key===0 ? 'wheel-still' : 'wheel-step-'+key;
  byId('observation').textContent = key===0 ? '0칸에서는 원문과 암호문이 같습니다.' : 'S에서 '+key+'칸 앞으로 가면 '+turn('S',key)+'입니다. 다른 글자에도 같은 규칙이 적용됩니다.';
  drawWheel(key,'S');
}
function setMode(quiz) {
  byId('wheel-turn').disabled = true;
  byId('guided').hidden = true;
  byId('guide').setAttribute('aria-pressed','false');
  byId('exploration').hidden = quiz;
  byId('challenge').hidden = !quiz;
  byId('explore').setAttribute('aria-pressed',String(!quiz));
  byId('quiz').setAttribute('aria-pressed',String(quiz));
  if (quiz) startRound(); else updateExperiment();
}
function startRound() {
  const data = challenges[round];
  solved = false;
  byId('question').textContent = '신호 '+(round+1)+' / '+challenges.length+' 해독';
  byId('plain').textContent = data.word;
  byId('coded').textContent = transform(data.word,data.key);
  byId('feedback').dataset.cue = 'wheel-quiz';
  byId('feedback').textContent = data.word[0]+'에서 '+turn(data.word[0],data.key)+'까지 앞으로 몇 칸일까요? Z 다음은 A입니다.';
  byId('next').disabled = true;
  byId('next').textContent = round===challenges.length-1 ? '실험으로 돌아가기' : '다음 신호 →';
  byId('choices').replaceChildren(...data.choices.map(value => {
    const button = document.createElement('button');
    button.textContent = value+'칸';
    button.setAttribute('aria-pressed','false');
    button.onclick = () => checkPrediction(value,button);
    return button;
  }));
  drawWheel(null,data.word[0]);
}
function checkPrediction(value,button) {
  if (solved) return;
  const data = challenges[round];
  const coded = transform(data.word,data.key);
  const decoded = transform(coded,-value);
  for (const choice of byId('choices').children) choice.setAttribute('aria-pressed',String(choice===button));
  drawWheel(value,data.word[0]);
  solved = decoded === data.word;
  byId('feedback').dataset.cue = solved ? 'wheel-yes' : 'wheel-no';
  byId('feedback').textContent = coded+'를 '+value+'칸 되돌리면 '+decoded+'입니다. '+(solved ? '원문과 일치합니다.' : '원문과 비교하고 다시 선택하세요.');
  if (solved) {
    for (const choice of byId('choices').children) choice.disabled = choice!==button;
    byId('next').disabled = false;
  }
}
byId('shift').oninput = updateExperiment;
for (const [id,delta] of [['less',-1],['more',1]]) byId(id).onclick = () => {
  byId('shift').value = Number(byId('shift').value)+delta;
  updateExperiment();
};
byId('explore').onclick = () => setMode(false);
byId('quiz').onclick = () => setMode(true);
byId('start-quiz').onclick = () => {setMode(true);byId('choices').firstElementChild.focus()};
byId('next').onclick = () => {
  round = (round+1)%challenges.length;
  setMode(round!==0);
  (round ? byId('choices').firstElementChild : byId('explore')).focus();
};
function startGuide() {
  byId('guided').hidden = false;
  byId('exploration').hidden = byId('challenge').hidden = true;
  for (const id of ['guide','explore','quiz']) byId(id).setAttribute('aria-pressed',String(id==='guide'));
  byId('guide-plain').textContent = 'A';
  byId('guide-letter').textContent = 'A';
  byId('wheel-turn').disabled = false;
  byId('step').disabled = false;
  byId('continue').disabled = true;
  byId('guide-feedback').dataset.cue = 'wheel-intro';
  byId('guide-feedback').textContent = '지금은 A와 A가 마주 봅니다. 한 칸 돌려 보세요.';
  for (const answer of byId('answers').children) {
    answer.disabled = true;
    answer.setAttribute('aria-pressed','false');
  }
  drawWheel(0,'A');
}
byId('guide').onclick = startGuide;
byId('step').onclick = () => {
  drawWheel(1,'A');
  byId('guide-letter').textContent = turn('A',1);
  byId('wheel-turn').disabled = true;
  byId('step').disabled = true;
  for (const answer of byId('answers').children) answer.disabled = false;
  byId('guide-feedback').dataset.cue = 'wheel-turn';
  byId('guide-feedback').textContent = 'A 다음은 B입니다. 같은 방향으로 Z 다음에 올 글자를 고르세요.';
  byId('answers').firstElementChild.focus({preventScroll:true});
};
byId('wheel-turn').onclick = () => byId('step').click();
for (const answer of byId('answers').children) answer.onclick = () => {
  const selected = answer.textContent;
  const solvedGuide = selected === turn('Z',1);
  for (const choice of byId('answers').children) choice.setAttribute('aria-pressed',String(choice===answer));
  byId('guide-feedback').dataset.cue = solvedGuide ? 'wheel-wrap' : selected==='Y' ? 'wheel-back' : 'wheel-zero';
  byId('guide-feedback').textContent = solvedGuide
    ? 'Z 다음은 다시 A입니다. 같은 키를 쓰면 모든 글자가 한 칸씩 이동합니다.'
    : selected==='Y' ? 'Y는 Z에서 한 칸 뒤로 간 결과입니다. 앞으로 한 칸 가 보세요.' : 'Z 그대로라면 키가 0입니다. 알파벳을 원으로 이어 보세요.';
  if (solvedGuide) {
    drawWheel(1,'Z');
    byId('guide-plain').textContent = 'Z';
    byId('guide-letter').textContent = turn('Z',1);
    for (const choice of byId('answers').children) choice.disabled = choice !== answer;
    byId('continue').disabled = false;
  }
};
byId('continue').onclick = () => {
  byId('shift').value = 1;
  setMode(false);
  byId('shift').focus();
};
startGuide();
