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

// 개념 블로그 틀 (docs/spec.md). quartz.config.yaml 의 layout.byPageType.content.template: blog 가 이 틀을 고른다.
frameRegistry.register("blog", BlogFrame, "site")

const config = await loadQuartzConfig()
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
