// 개념 블로그 페이지 틀 (docs/spec.md 4절): claude.dev 배치를 따른다.
// 첫 화면 = 왼쪽 사이트 소개 + 오른쪽 글 목록, 개념 글 = 머리 + [TREE 목차 | 본문 | 연결 그래프].
import type { PageFrame, PageFrameProps } from "../quartz/components/frames/types"
import { frameCss } from "./styles"
import { PrereqMap } from "./prereq"

export const BlogFrame: PageFrame = {
  name: "blog",
  css: frameCss,
  render({ componentData, header, beforeBody, pageBody: Content, afterBody, left, right, footer }: PageFrameProps) {
    const home = componentData.fileData.slug === "index"
    // 소개 페이지에는 글 옆 지도를 보이지 않는다 (2026-12-15 진우님).
    const about = componentData.fileData.slug === "about"
    const render = (cs: PageFrameProps["header"]) => cs.map((C) => <C {...componentData} />)
    return (
      <>
        <header class="bf-nav">{render(header)}</header>
        {home ? (
          <div class="bf-home">
            <section class="bf-home-intro">
              <Content {...componentData} />
            </section>
            <main class="center bf-home-main">{render(afterBody)}</main>
            {/* 첫 화면에는 연결 그래프 칸이 없다. [G] 전체 그래프 창만 쓰려고 그래프 부품을 숨겨 둔다. */}
            <aside class="bf-home-hidden">{render(right)}</aside>
          </div>
        ) : (
          <>
            <div class="bf-head">{render(beforeBody)}</div>
            <div class="bf-grid">
              <aside class="left sidebar bf-left">{render(left)}</aside>
              <main class="center bf-main">
                <Content {...componentData} />
                {render(afterBody)}
              </main>
              {/* 글 옆 = 선수 지도 (2026-12-15 진우님 (라)). Quartz 그래프 부품은 [G] 전체 그래프 창만 쓰도록 숨겨 둔다. */}
              <aside class="right sidebar bf-right">{!about && <PrereqMap {...componentData} />}</aside>
              <aside class="bf-home-hidden">{render(right)}</aside>
            </div>
          </>
        )}
        {render(footer)}
      </>
    )
  },
}
