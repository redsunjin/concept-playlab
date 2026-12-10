'use strict';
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
