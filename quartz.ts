import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { frameRegistry } from "./quartz/components/frames/registry"
import { BlogFrame } from "./site/frame"
import {
  SiteNav,
  PostHeader,
  ReadingProgress,
  DefinitionData,
  DefinitionPopover,
  HomeList,
} from "./site/components"
import { extractDefinitions } from "./site/definitions"

// 개념 블로그 틀 (docs/spec.md). quartz.config.yaml 의 layout.byPageType.content.template: blog 가 이 틀을 고른다.
frameRegistry.register("blog", BlogFrame, "site")

const config = await loadQuartzConfig()
// 글마다 정의 문장을 빌드 때 한 번 뽑아 file.data.bfDefs 에 둔다. 수식 (KaTeX) 이 그려진 뒤에 돌도록 맨 뒤에 붙인다.
// 홈의 최신 글 칸은 다른 글의 본문 트리를 볼 수 없어서 이 값을 쓴다 (2026-12-15 코드 리뷰).
config.plugins.transformers.push({
  name: "BlogDefinitions",
  htmlPlugins: () => [
    () => (tree: unknown, file: { data: Record<string, unknown> }) => {
      file.data.bfDefs = extractDefinitions(tree as never)
    },
  ],
})
export default config

// YAML 로 놓은 부품 (검색 · 바탕 단추 · 목차 · 그래프) 은 그대로 두고, 직접 만든 부품을 앞뒤에 붙인다.
const base = await loadQuartzLayout()
const d = base.defaults
const c = base.byPageType.content ?? {}
export const layout = await loadQuartzLayout({
  byPageType: {
    content: {
      header: [SiteNav, ...(c.header ?? d.header ?? [])],
      beforeBody: [PostHeader, ...(c.beforeBody ?? d.beforeBody ?? [])],
      left: [...(c.left ?? d.left ?? []), ReadingProgress],
      afterBody: [...(c.afterBody ?? d.afterBody ?? []), DefinitionData, DefinitionPopover, HomeList],
    },
  },
})
