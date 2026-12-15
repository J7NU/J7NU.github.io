// 선수 지도 (docs/spec.md 4-3, 2026-12-15 진우님: 글 옆 = (라) 선수 관계 지도).
// 글 머리의 `선수:` 로 "먼저 알아야 할 글 → 이 글" 화살표를 긋는다. 글 옆 칸에는 블로그 전체 지도를 두고,
// 지금 글 · 먼저 볼 글 (거슬러 올라가는 사슬) · 다음에 볼 글 (이어지는 사슬) 만 밝힌다. 나머지는 흐리게.
// 빌드 때 한 번 자리를 정해 SVG 로 낸다: 위 = 먼저, 아래 = 다음 (층 배치).
import type { QuartzComponent, QuartzComponentProps } from "../quartz/components/types"
import { resolveRelative } from "@quartz-community/utils"

type FileData = QuartzComponentProps["fileData"]

const SYSTEM_PAGES = new Set(["index", "about", "404"])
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

type Node = { slug: string; title: string; x: number; y: number }
type Map = { nodes: Node[]; edges: [string, string][]; width: number; height: number }

// 이름은 점 오른쪽에 쓴다 (위에 쓰면 위에서 내려오는 화살표와 겹친다)
const COL = 130
const ROW = 56
const PAD_L = 24
const LABEL_W = 104
const PAD_TOP = 22

function buildMap(allFiles: FileData[]): Map {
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
  // 층: 가장 긴 "먼저" 사슬의 길이. 고리가 있어도 멈추도록 방문 중인 글은 건너뛴다.
  const parents = new Map<string, string[]>()
  edges.forEach(([a, b]) => parents.set(b, [...(parents.get(b) ?? []), a]))
  const rank = new Map<string, number>()
  const visiting = new Set<string>()
  const rankOf = (s: string): number => {
    if (rank.has(s)) return rank.get(s)!
    if (visiting.has(s)) return 0
    visiting.add(s)
    const r = Math.max(-1, ...(parents.get(s) ?? []).map(rankOf)) + 1
    visiting.delete(s)
    rank.set(s, r)
    return r
  }
  const linked = new Set(edges.flat())
  const title = (s: string) => String(bySlug.get(s)?.frontmatter?.title || s)
  const rows: string[][] = []
  for (const s of [...linked].sort((a, b) => title(a).localeCompare(title(b), "ko"))) {
    const r = rankOf(s)
    ;(rows[r] ??= []).push(s)
  }
  // 선수 관계가 없는 글은 맨 아래 줄들에 세 편씩
  const alone = posts.map((f) => String(f.slug)).filter((s) => !linked.has(s))
  alone.sort((a, b) => title(a).localeCompare(title(b), "ko"))
  const loneRows: string[][] = []
  for (let i = 0; i < alone.length; i += 3) loneRows.push(alone.slice(i, i + 3))

  // 줄 안 순서: 부모 자리의 평균에 가깝게 (한 번)
  const xIndex = new Map<string, number>()
  rows.forEach((row, r) => {
    if (r > 0) {
      const score = (s: string) => {
        const ps = (parents.get(s) ?? []).map((p) => xIndex.get(p) ?? 0)
        return ps.length ? ps.reduce((a, b) => a + b, 0) / ps.length : 0
      }
      row.sort((a, b) => score(a) - score(b))
    }
    row.forEach((s, i) => xIndex.set(s, i - (row.length - 1) / 2))
  })
  const allRows = [...rows.filter(Boolean), ...loneRows]
  const widest = Math.max(1, ...allRows.map((r) => r.length))
  const width = PAD_L + (widest - 1) * COL + LABEL_W
  const nodes: Node[] = []
  allRows.forEach((row, r) =>
    row.forEach((s, i) => {
      const x = PAD_L + ((widest - 1) / 2 + i - (row.length - 1) / 2) * COL
      nodes.push({ slug: s, title: title(s), x, y: PAD_TOP + r * ROW })
    }),
  )
  const height = PAD_TOP * 2 + (allRows.length - 1) * ROW
  return { nodes, edges, width, height }
}

// 같은 빌드 안에서는 지도가 같으므로 한 번만 계산한다
let cache: { key: FileData[]; map: Map } | null = null

export const PrereqMap: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
  if (!isPost(fileData)) return null
  if (!cache || cache.key !== allFiles) cache = { key: allFiles, map: buildMap(allFiles) }
  const { nodes, edges, width, height } = cache.map
  const cur = String(fileData.slug)
  const up = new Set<string>()
  const down = new Set<string>()
  const walk = (s: string, dir: "up" | "down", seen: Set<string>) =>
    edges.forEach(([a, b]) => {
      const next = dir === "up" ? (b === s ? a : null) : a === s ? b : null
      if (next && !seen.has(next) && next !== cur) {
        seen.add(next)
        walk(next, dir, seen)
      }
    })
  walk(cur, "up", up)
  walk(cur, "down", down)
  const role = (s: string) => (s === cur ? "cur" : up.has(s) ? "pre" : down.has(s) ? "next" : "dim")
  const edgeRole = ([a, b]: [string, string]) =>
    (up.has(a) || a === cur) && (up.has(b) || b === cur) ? "pre" : (a === cur || down.has(a)) && down.has(b) ? "next" : "dim"
  const at = new Map(nodes.map((n) => [n.slug, n]))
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
        {nodes.map((n) => (
          <a href={resolveRelative(fileData.slug!, n.slug as never)} class={`bf-map-node ${role(n.slug)}`}>
            <title>{n.title}</title>
            <circle cx={n.x} cy={n.y} r={radius(n.slug)} />
            <text x={n.x + radius(n.slug) + 6} y={n.y + 4}>
              {n.title}
            </text>
          </a>
        ))}
      </svg>
    </div>
  )
}
