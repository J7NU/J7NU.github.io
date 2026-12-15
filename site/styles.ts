// 개념 블로그 스타일 (docs/spec.md 5절). 색은 quartz.config.yaml 의 theme.colors 변수를 쓴다:
// --light 바탕, --lightgray 테두리, --gray 흐린 글자, --darkgray 본문, --dark 제목, --secondary 강조 (#4F46E5), --textHighlight 옅은 강조.
export const frameCss = `
.page[data-frame="blog"] > #quartz-body {
  display: block;
  max-width: none;
  padding: 0;
}
.page[data-frame="blog"] {
  --bf-cols: minmax(220px, 1fr) minmax(0, 580px) minmax(220px, 1fr);
  --bf-gap: 56px;
  --bf-pad: 30px;
}

/* ── 맨 위 메뉴 ── */
.page[data-frame="blog"] .bf-nav {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 26px var(--bf-pad);
  margin: 0;
  font-family: var(--codeFont);
  font-size: 13px;
}
.bf-nav-links { display: flex; flex: 1; justify-content: space-between; align-items: center; }
.bf-nav-links button { background: none; border: 0; padding: 0; font: inherit; cursor: pointer; color: var(--gray); letter-spacing: .04em; }
.bf-nav-links button:hover { color: var(--dark); }
.bf-nav-links a { color: var(--gray); text-decoration: none; letter-spacing: .04em; background: none; }
.bf-nav-links a:hover, .bf-nav-links a.cur { color: var(--dark); }
.bf-nav-links .bf-key { color: var(--gray); opacity: .7; }
.bf-nav-links .bf-brand { display: block; width: 44px; height: 44px; background: none; border: 0; text-decoration: none; }
.bf-logo { display: block; width: 100%; height: 100%; fill: var(--secondary); }
/* 검색 부품: 원래 검색 단추는 숨기고 [S] 메뉴가 대신 누른다. 검색 창 (search-container) 은 화면 전체에 뜬다. */
.page[data-frame="blog"] .bf-nav .search { position: absolute; width: 0; height: 0; padding: 0; margin: 0; border: 0; overflow: visible; }
.page[data-frame="blog"] .bf-nav .search .search-button { display: none; }
.page[data-frame="blog"] .bf-nav .search .search-container { position: fixed; }
.page[data-frame="blog"] .bf-nav .darkmode { margin: 0; }

/* ── 개념 글 머리 ── */
.bf-head { display: grid; grid-template-columns: var(--bf-cols); column-gap: var(--bf-gap); padding: 28px var(--bf-pad) 40px; border-bottom: 1px solid var(--lightgray); }
.bf-post-head { grid-column: 2 / 3; }
.bf-pix { display: block; width: 100%; height: 100%; }
.bf-pix-bg { fill: var(--secondary); }
.bf-pix-fg { fill: var(--light); }
.bf-icon { display: block; width: 64px; height: 64px; }
.bf-title { font-family: var(--headerFont); font-size: 38px; font-weight: 700; color: var(--dark); margin: 22px 0 8px; line-height: 1.25; }
.bf-sub { color: var(--darkgray); font-size: 17px; margin: 0 0 8px; }
.bf-meta { display: flex; gap: 72px; margin: 26px 0 0; }
.bf-meta div { margin: 0; }
.bf-meta dt { font-family: var(--codeFont); font-size: 12px; color: var(--gray); letter-spacing: .06em; margin: 0; }
.bf-meta dt::after { content: ""; }
.bf-meta dd { margin: 6px 0 0; color: var(--dark); font-size: 15px; }
.bf-meta dd::before { content: "└ "; font-family: var(--codeFont); color: var(--gray); }

/* ── 세 칸 ── */
.bf-grid { display: grid; grid-template-columns: var(--bf-cols); column-gap: var(--bf-gap); padding: 40px var(--bf-pad) 80px; align-items: start; }
.page[data-frame="blog"] > #quartz-body .bf-grid .sidebar {
  position: sticky; top: 24px; height: auto; max-height: calc(100vh - 48px);
  padding: 0; gap: 18px; display: flex; flex-direction: column;
}
.bf-grid > .bf-left { grid-area: auto; grid-column: 1; grid-row: 1; }
.bf-grid > .bf-main { grid-area: auto; grid-column: 2; grid-row: 1; }
.bf-grid > .bf-right { grid-area: auto; grid-column: 3; grid-row: 1; }
.bf-home > * { grid-area: auto; }
.bf-main { min-width: 0; max-width: none; margin: 0; }
.bf-main article { font-size: 17px; line-height: 1.8; color: var(--darkgray); }
.bf-main article h2, .bf-main article h3 { font-family: var(--headerFont); color: var(--dark); }
.bf-main article h2 { font-size: 24px; margin-top: 2.2rem; }
.bf-main article h3 { font-size: 20px; }

/* TREE 목차 */
.bf-left .toc { font-family: var(--bodyFont); }
.bf-left .toc-header { pointer-events: none; }
.bf-left .toc-header h3 { font-size: 0; margin: 0; }
.bf-left .toc-header h3::after { content: "TREE"; font-family: var(--codeFont); font-size: 12px; letter-spacing: .06em; color: var(--gray); }
.bf-left .toc-header .fold { display: none; }
.bf-left .toc-content ul { list-style: none; padding: 0; margin: 8px 0 0; }
.bf-left .toc-content li { margin: 4px 0; }
.bf-left .toc-content a { color: var(--gray); font-size: 14px; text-decoration: none; background: none; }
.bf-left .toc-content a::before { content: "└ "; font-family: var(--codeFont); opacity: .7; }
.bf-left .toc-content a.in-view { color: var(--dark); }

/* 읽은 만큼 막대 */
.bf-progress { font-family: var(--codeFont); font-size: 12px; color: var(--gray); }
.bf-progress-row { display: flex; align-items: center; gap: 8px; }
.bf-progress-bar { display: block; width: 180px; height: 10px; background: repeating-linear-gradient(90deg, var(--lightgray) 0 2px, transparent 2px 4px); }
.bf-progress-fill { display: block; height: 100%; width: 0; background: var(--secondary); }
.bf-readtime { margin-top: 10px; letter-spacing: .04em; }

/* 연결 그래프 칸 */
/* 글 옆 선수 지도 (prereq.tsx). 지금 글 = 강조색, 먼저 볼 글 = 파랑, 다음에 볼 글 = 분홍, 나머지 = 흐리게 */
.bf-map { --bf-pre: #0284c7; --bf-next: #be185d; --bf-dim: #c9c4b8; }
:root[saved-theme="dark"] .bf-map { --bf-pre: #38bdf8; --bf-next: #f472b6; --bf-dim: #4a4945; }
.bf-map-label { font-family: var(--codeFont); font-size: 12px; letter-spacing: .06em; color: var(--gray); margin: 0 0 8px; }
.bf-map-svg { display: block; width: 100%; height: auto; max-height: 70vh; border: 1px solid var(--lightgray); background: var(--light); }
.bf-map-edge { stroke-width: 1.4; }
.bf-map-edge.pre { stroke: var(--bf-pre); stroke-width: 2; }
.bf-map-edge.next { stroke: var(--bf-next); stroke-width: 2; }
.bf-map-edge.dim { stroke: var(--bf-dim); }
.bf-map-head.pre { fill: var(--bf-pre); } .bf-map-head.next { fill: var(--bf-next); } .bf-map-head.dim { fill: var(--bf-dim); }
.bf-map-node { cursor: pointer; text-decoration: none; }
.bf-map-node circle { fill: var(--bf-dim); }
.bf-map-node text { font-family: var(--bodyFont); font-size: 12px; fill: var(--gray); opacity: .7; paint-order: stroke; stroke: var(--light); stroke-width: 3px; }
.bf-map-node.cur circle { fill: var(--secondary); } .bf-map-node.cur text { fill: var(--dark); font-weight: 700; opacity: 1; }
.bf-map-node.pre circle { fill: var(--bf-pre); } .bf-map-node.pre text { fill: var(--bf-pre); font-weight: 700; opacity: 1; }
.bf-map-node.next circle { fill: var(--bf-next); } .bf-map-node.next text { fill: var(--bf-next); font-weight: 700; opacity: 1; }
.bf-map-node:hover text { opacity: 1; text-decoration: underline; }

/* ── 첫 화면 ── */
.bf-home { display: grid; grid-template-columns: minmax(220px, 1fr) minmax(0, 2fr); column-gap: var(--bf-gap); padding: 40px var(--bf-pad) 80px; align-items: start; }
.bf-home-title { font-family: var(--headerFont); font-size: 28px; color: var(--dark); margin: 0 0 12px; }
.bf-home-intro article { color: var(--darkgray); font-size: 15px; }
.bf-home-main { max-width: none; margin: 0; }
.bf-home-hidden { position: absolute; }
.bf-home-hidden .graph > h3, .bf-home-hidden .graph-outer { display: none; }
.bf-filters { display: flex; gap: 20px; padding-bottom: 14px; border-bottom: 1px solid var(--lightgray); font-family: var(--codeFont); font-size: 13px; }
.bf-filter { background: none; border: 0; padding: 0; color: var(--gray); cursor: pointer; font: inherit; letter-spacing: .04em; }
.bf-filter.cur, .bf-filter:hover { color: var(--dark); }
.bf-rows { list-style: none; padding: 0; margin: 0; }
.bf-row { border-bottom: 1px solid var(--lightgray); margin: 0; }
.bf-row a { display: grid; grid-template-columns: 36px 120px 1fr auto; align-items: center; gap: 12px; padding: 16px 0; color: var(--dark); text-decoration: none; background: none; transition: opacity .15s; }
.bf-row-icon { display: block; width: 26px; height: 26px; }
/* 최신 글: 목록 위에 크게 */
.bf-featured { display: grid; grid-template-columns: 120px 1fr auto; gap: 28px; align-items: start; padding: 24px 0; border-bottom: 1px solid var(--lightgray); color: var(--dark); text-decoration: none; background: none; }
.bf-feat-icon { display: block; width: 120px; height: 120px; }
.bf-feat-body { display: flex; flex-direction: column; gap: 10px; }
.bf-feat-tags { display: flex; gap: 6px; }
.bf-tag { font-family: var(--codeFont); font-size: 12px; padding: 2px 8px; border: 1px solid var(--lightgray); color: var(--gray); }
.bf-tag.on { background: var(--dark); color: var(--light); border-color: var(--dark); }
.bf-feat-title { font-family: var(--headerFont); font-size: 32px; font-weight: 700; line-height: 1.2; }
.bf-feat-sub { color: var(--gray); font-size: 15px; }
.bf-feat-desc { color: var(--darkgray); font-size: 15px; line-height: 1.65; }
.bf-feat-time { font-family: var(--codeFont); font-size: 13px; color: var(--gray); }
.bf-featured[hidden] { display: none; }
@media (max-width: 700px) { .bf-featured { grid-template-columns: 72px 1fr; } .bf-feat-icon { width: 72px; height: 72px; } .bf-feat-time { display: none; } .bf-feat-title { font-size: 24px; } }
.bf-row-date, .bf-row-time { font-family: var(--codeFont); font-size: 13px; color: var(--gray); }
.bf-row-title { font-size: 16px; }
/* 목록 줄 강조: 마우스를 올린 줄만 밝게 */
.bf-featured { transition: opacity .15s; }
.bf-posts:has(a:hover) .bf-featured:not(:hover), .bf-posts:has(a:hover) .bf-row a:not(:hover) { opacity: .4; }

/* ── 흐린 링크: 아직 글이 없는 개념 ── */
.bf-main article a.internal.broken {
  color: var(--gray); opacity: .6; background: none; text-decoration: underline dotted; text-underline-offset: 3px;
  pointer-events: none; cursor: default;
}

/* ── 요약 창 ── */
.bf-pop {
  position: fixed; z-index: 999; width: 320px; display: none;
  background: var(--light); border: 1px solid var(--lightgray); box-shadow: 0 8px 28px rgba(0,0,0,.12);
  padding: 14px 16px; color: var(--darkgray); font-size: 14px; line-height: 1.6;
}
.bf-pop.on { display: block; }
.bf-pop-k { font-family: var(--codeFont); font-size: 11px; color: var(--gray); letter-spacing: .06em; }
.bf-pop-n { font-family: var(--headerFont); font-size: 18px; font-weight: 700; color: var(--dark); margin: 4px 0 6px; }
.bf-pop-go { font-family: var(--codeFont); font-size: 12px; color: var(--secondary); margin-top: 8px; }

/* ── 좁은 화면: 칸을 위아래로 (휴대폰 배치는 아직 정하지 않음, spec 9절) ── */
@media (max-width: 1000px) {
  .bf-head, .bf-grid, .bf-home { grid-template-columns: minmax(0, 1fr); }
  .bf-post-head { grid-column: 1; }
  .bf-grid > .bf-left, .bf-grid > .bf-main, .bf-grid > .bf-right { grid-column: 1; grid-row: auto; }
  .page[data-frame="blog"] > #quartz-body .bf-grid .sidebar { position: static; max-height: none; }
}
`
