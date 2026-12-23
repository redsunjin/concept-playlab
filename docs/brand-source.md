# 개념 플레이랩 로고 원본

원본은 헤더에 쓰인 문자 **◒** (U+25D2, CIRCLE WITH LOWER HALF BLACK)와 아래 스타일이다. 기준 커밋에는 별도 로고 이미지가 없다.

```html
<span class="logo" aria-hidden="true">◒</span>
```

```css
:root{--blue:#204cc0}
.logo{font:32px/1 Georgia;color:var(--blue)}
```

## 출처

- [회전판에서 도입한 로고](https://github.com/redsunjin/concept-playlab/blob/0e65cf74e1007be04d4c597418630f83e08237bc/index.html)
- [로고 유지 결정](https://github.com/redsunjin/concept-playlab/blob/65b1fce019b1ddd9a6bafb644873233916f47067/docs/POC-ROADMAP.md)과 [시리즈 공통 디자인](https://github.com/redsunjin/concept-playlab/blob/65b1fce019b1ddd9a6bafb644873233916f47067/docs/SERIES-MVP.md)
- [홈](https://github.com/redsunjin/concept-playlab/blob/65b1fce019b1ddd9a6bafb644873233916f47067/index.html) · [목차](https://github.com/redsunjin/concept-playlab/blob/65b1fce019b1ddd9a6bafb644873233916f47067/series.html) · [실험](https://github.com/redsunjin/concept-playlab/blob/65b1fce019b1ddd9a6bafb644873233916f47067/crypto.html) · [원본 스타일](https://github.com/redsunjin/concept-playlab/blob/65b1fce019b1ddd9a6bafb644873233916f47067/lab.css)

초기 [비밀 우체국의 봉투 표시](https://github.com/redsunjin/concept-playlab/blob/78a9c4c4585a6e83193b8a5d3b2eaedab68163f8/index.html)는 이전 시안에 쓰였다. 현재 세 페이지와 두 기획 문서가 공통으로 지정한 표시는 ◒다.

## 탭용 파일

[파비콘](../favicon.png)은 원본 문자를 Windows의 Edge에서 헤더와 같은 글꼴 설정과 색으로 크게 렌더링한 뒤 32×32 픽셀로 축소한 PNG다. 브라우저가 해당 문자에 대체 글꼴을 쓸 수 있어 이 파일로 탭 모양을 고정했다. 테두리 안의 빈 부분에는 페이지 배경색 `#f5f6f1`을 넣고 바깥은 투명하게 두었다. 헤더의 문자와 스타일은 그대로 유지한다.
