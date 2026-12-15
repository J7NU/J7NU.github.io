// 선수 지도 (docs/spec.md 4-3, 2026-12-15 진우님: 글 옆 = (라) 선수 관계 지도).
// 글 머리의 `선수:` 로 "먼저 알아야 할 글 → 이 글" 화살표를 긋는다. 글 옆 칸에는 지금 글과
// 가까이 이어진 글만 그린다: 먼저 볼 글 (위로 두 단계) · 다음에 볼 글 (아래로 한 단계).
// 글이 많아져도 읽히는 크기로 남게 하려는 것이다 (2026-12-15 진우님, 블로그 전체를 그리던 판을 바꿈).
// 빌드 때 자리를 정해 SVG 로 낸다: 위 = 먼저, 아래 = 다음 (층 배치), 한 줄에 세 편까지.
import type { QuartzComponent, QuartzComponentProps } from "../quartz/components/types"
import { resolveRelative } from "@quartz-community/utils"

type FileData = QuartzComponentProps["fileData"]

const SYSTEM_PAGES = new Set(["index", "404"])
function isPost(fd: FileData): boolean {
  const slug = String(fd.slug ?? "")
  if (SYSTEM_PAGES.has(slug) || slug.startsWith("tags/") || slug.endsWith("/index")) return false
  return (fd as Record<string, unknown>).unlisted !== true
}

// `선수:` 는 Obsidian 속성 목록 ("[[소프트맥스]]") 이나 YAML 의 [[소프트맥스]] (중첩 목록) 어느 쪽으로 와도 읽는다.
export function prereqNames(fd: FileData): string[] {
  const v = ((fd.frontmatter ?? {}) as Record<string, unknown>)["선수"]
  const flat: unknown[] = []
  const walk = (x: unknown) => (Array.isArray(x) ? x.forEach(walk) : x != null && flat.push(x))
  walk(v)
  return flat
    .flatMap((x) => String(x).split(","))
    .map((s) =>
      s
        .replace(/^\s*\[\[/, "")
        .replace(/\]\]\s*$/, "")
        .split("|")[0]
        .split("#")[0]
        .trim(),
    )
    .filter(Boolean)
}


// 이름은 점 오른쪽에 쓴다 (위에 쓰면 위에서 내려오는 화살표와 겹친다)
const COL = 130
const ROW = 56
const PAD_L = 24
const LABEL_W = 104
const PAD_TOP = 22
const DEPTH_UP = 2 // 먼저 볼 글은 두 단계까지
const DEPTH_DOWN = 1 // 다음에 볼 글은 한 단계까지 (기초 글은 이어지는 글이 많아서 두 단계면 엉킨다)
const PER_ROW = 3 // 한 줄에 몇 편까지

type Graph = { edges: [string, string][]; title: (s: string) => string }

function buildGraph(allFiles: FileData[]): Graph {
  const posts = allFiles.filter(isPost)
  const bySlug = new Map(posts.map((f) => [String(f.slug), f]))
  const lookup = new Map<string, string>()
  for (const f of posts) {
    const slug = String(f.slug)
    const fm = (f.frontmatter ?? {}) as Record<string, unknown>
    const names = [slug, String(fm.title ?? ""), ...((Array.isArray(fm.aliases) ? fm.aliases : []) as unknown[]).map(String)]
    for (const n of names) if (n) lookup.set(n.trim().toLowerCase(), slug)
  }
  const edges: [string, string][] = []
  for (const f of posts) {
    for (const name of prereqNames(f)) {
      const from = lookup.get(name.toLowerCase())
      const to = String(f.slug)
      if (from && from !== to && !edges.some(([a, b]) => a === from && b === to)) edges.push([from, to])
    }
  }
  return { edges, title: (s: string) => String(bySlug.get(s)?.frontmatter?.title || s) }
}

// 같은 빌드 안에서는 연결이 같으므로 한 번만 계산한다
let cache: { key: FileData[]; graph: Graph } | null = null

// 지금 글에서 한쪽 방향으로 depth 단계 안에 닿는 글과 그 거리 (가장 짧은 거리)
function reach(cur: string, edges: [string, string][], dir: "up" | "down", depth: number): Map<string, number> {
  const dist = new Map<string, number>()
  let front = [cur]
  for (let d = 1; d <= depth && front.length; d++) {
    const next: string[] = []
    for (const s of front)
      for (const [a, b] of edges) {
        const n = dir === "up" ? (b === s ? a : null) : a === s ? b : null
        if (n && n !== cur && !dist.has(n)) {
          dist.set(n, d)
          next.push(n)
        }
      }
    front = next
  }
  return dist
}

export const PrereqMap: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
  if (!isPost(fileData)) return null
  if (!cache || cache.key !== allFiles) cache = { key: allFiles, graph: buildGraph(allFiles) }
  const { edges: allEdges, title } = cache.graph
  const cur = String(fileData.slug)
  const up = reach(cur, allEdges, "up", DEPTH_UP)
  const down = reach(cur, allEdges, "down", DEPTH_DOWN)
  const level = new Map<string, number>([[cur, 0]])
  up.forEach((d, s) => level.set(s, -d))
  down.forEach((d, s) => level.set(s, d))
  const edges = allEdges.filter(([a, b]) => level.has(a) && level.has(b))

  // 층마다 이름순으로 놓고, 이웃한 층의 자리 평균에 가깝게 한 번 고른 뒤, 세 편씩 줄을 나눈다
  const xIndex = new Map<string, number>()
  const rows: string[][] = []
  const levels = [...new Set(level.values())].sort((a, b) => a - b)
  for (const lv of levels) {
    const items = [...level.keys()].filter((s) => level.get(s) === lv).sort((a, b) => title(a).localeCompare(title(b), "ko"))
    const score = (s: string) => {
      const ns = edges.filter(([a, b]) => a === s || b === s).map(([a, b]) => (a === s ? b : a)).filter((n) => xIndex.has(n))
      return ns.length ? ns.reduce((t, n) => t + xIndex.get(n)!, 0) / ns.length : 0
    }
    items.sort((a, b) => score(a) - score(b))
    for (let i = 0; i < items.length; i += PER_ROW) {
      const row = items.slice(i, i + PER_ROW)
      row.forEach((s, j) => xIndex.set(s, j - (row.length - 1) / 2))
      rows.push(row)
    }
  }
  const widest = Math.max(1, ...rows.map((r) => r.length))
  const width = PAD_L + (widest - 1) * COL + LABEL_W
  const height = PAD_TOP * 2 + (rows.length - 1) * ROW
  const at = new Map<string, { x: number; y: number }>()
  rows.forEach((row, r) =>
    row.forEach((s, i) => at.set(s, { x: PAD_L + ((widest - 1) / 2 + i - (row.length - 1) / 2) * COL, y: PAD_TOP + r * ROW })),
  )

  const role = (s: string) => (s === cur ? "cur" : up.has(s) ? "pre" : "next")
  const edgeRole = ([a, b]: [string, string]) =>
    (up.has(a) || a === cur) && (up.has(b) || b === cur) ? "pre" : (a === cur || down.has(a)) && down.has(b) ? "next" : "dim"
  const radius = (s: string) => (s === cur ? 8 : 5)
  const line = ([a, b]: [string, string]) => {
    const p = at.get(a)!
    const q = at.get(b)!
    const dx = q.x - p.x
    const dy = q.y - p.y
    const len = Math.hypot(dx, dy) || 1
    const r = radius(b) + 4
    return { x1: p.x, y1: p.y, x2: q.x - (dx / len) * r, y2: q.y - (dy / len) * r }
  }
  return (
    <div class="bf-map">
      <div class="bf-map-label">MAP · 선수 관계</div>
      <svg class="bf-map-svg" viewBox={`0 0 ${width} ${height}`} style={`max-width:${width}px`} role="img" aria-label="선수 관계 지도">
        <defs>
          {["pre", "next", "dim"].map((k) => (
            <marker id={`bf-arrow-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0,0L10,5L0,10z" class={`bf-map-head ${k}`} />
            </marker>
          ))}
        </defs>
        {edges.map((e) => {
          const r = edgeRole(e)
          return <line {...line(e)} class={`bf-map-edge ${r}`} marker-end={`url(#bf-arrow-${r})`} />
        })}
        {[...at.entries()].map(([s, p]) => (
          <a href={resolveRelative(fileData.slug!, s as never)} class={`bf-map-node ${role(s)}`}>
            <title>{title(s)}</title>
            <circle cx={p.x} cy={p.y} r={radius(s)} />
            <text x={p.x + radius(s) + 6} y={p.y + 4}>
              {title(s)}
            </text>
          </a>
        ))}
      </svg>
    </div>
  )
}
