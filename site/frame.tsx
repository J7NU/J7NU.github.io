// 개념 블로그 페이지 틀 (docs/spec.md 4절): claude.dev 배치를 따른다.
// 첫 화면 = 왼쪽 사이트 소개 + 오른쪽 글 목록, 개념 글 = 머리 + [TREE 목차 | 본문 | 연결 그래프].
import type { PageFrame, PageFrameProps } from "../quartz/components/frames/types"
import { frameCss } from "./styles"

export const BlogFrame: PageFrame = {
  name: "blog",
  css: frameCss,
  render({ componentData, header, beforeBody, pageBody: Content, afterBody, left, right, footer }: PageFrameProps) {
    const home = componentData.fileData.slug === "index"
    // 소개 페이지에는 연결 그래프 칸을 보이지 않는다 (2026-12-15 진우님). [G] 창은 쓰도록 부품은 숨겨 둔다.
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
              {about ? (
                <aside class="bf-home-hidden">{render(right)}</aside>
              ) : (
                <aside class="right sidebar bf-right">{render(right)}</aside>
              )}
            </div>
          </>
        )}
        {render(footer)}
      </>
    )
  },
}
