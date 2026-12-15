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
      // 글은 분야 폴더에 두고 주소는 `permalink:` 로 평평하게 둔다 (2026-12-15). 빠뜨리면 주소에 폴더 이름이
      // 붙어 한 번 공개되면 바꾸기 어렵다. 그래서 빌드를 멈추고 알린다. 홈 (index) 만 예외.
      const pfm = (file.data.frontmatter ?? {}) as Record<string, unknown>
      if (file.data.slug !== "index" && !String(pfm.permalink ?? "").trim()) {
        throw new Error(`글 머리에 permalink 가 없습니다: ${String(file.data.relativePath ?? file.data.slug)} (영어 파일 이름을 적어 주세요)`)
      }
      // 전체 그래프의 분야 점 (2026-12-15 진우님 (나)): 글 머리 `분야:` 를 태그로도 넣는다. 태그를 따로 적지 않는다.
      const fm = (file.data.frontmatter ?? {}) as Record<string, unknown>
      const v = fm["분야"]
      const fields = (Array.isArray(v) ? v : typeof v === "string" ? v.split(",") : []).map((x) => String(x).trim()).filter(Boolean)
      if (fields.length) {
        const tags = Array.isArray(fm.tags) ? (fm.tags as unknown[]).map(String) : []
        fm.tags = [...new Set([...tags, ...fields])]
        file.data.frontmatter = fm as never
      }
    },
  ],
})
export default config

// YAML 로 놓은 부품 (검색 · 바탕 단추 · 목차 · 그래프) 은 그대로 두고, 직접 만든 부품을 앞뒤에 붙인다.
const base = await loadQuartzLayout()
const d = base.defaults
const c = base.byPageType.content ?? {}
const t = base.byPageType.tag ?? {}
export const layout = await loadQuartzLayout({
  byPageType: {
    content: {
      header: [SiteNav, ...(c.header ?? d.header ?? [])],
      beforeBody: [PostHeader, ...(c.beforeBody ?? d.beforeBody ?? [])],
      left: [...(c.left ?? d.left ?? []), ReadingProgress],
      afterBody: [...(c.afterBody ?? d.afterBody ?? []), DefinitionData, DefinitionPopover, HomeList],
    },
    // 분야 페이지 (tags/딥러닝): 전체 그래프의 분야 점을 누르면 온다. 같은 메뉴 · 제목 틀을 쓴다.
    tag: {
      header: [SiteNav, ...(t.header ?? d.header ?? [])],
      beforeBody: [PostHeader],
      // [G] 전체 그래프 창을 쓰려면 그래프 부품이 있어야 한다 (화면에는 숨김)
      right: c.right ?? d.right ?? [],
    },
  },
})
