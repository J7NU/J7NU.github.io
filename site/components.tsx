// 개념 블로그 화면 부품 (docs/spec.md 4~6절)
import type { QuartzComponent, QuartzComponentProps } from "../quartz/components/types"
import { pathToRoot, resolveRelative } from "@quartz-community/utils"
import { extractDefinitions } from "./definitions"
import { abbrFor, logoSvg, pixelIconSvg } from "./pixel"

type FileData = QuartzComponentProps["fileData"]

const isHome = (fd: FileData) => fd.slug === "index"
const SYSTEM_PAGES = new Set(["index", "about", "404"])

// 분야는 하나 또는 여럿 (`분야: [딥러닝, 자연어처리]`). 첫째가 대표 분야다 (2026-12-15 진우님 (나)).
function fields(fd: FileData): string[] {
  const fm = (fd.frontmatter ?? {}) as Record<string, unknown>
  const v = fm["분야"]
  const list = Array.isArray(v) ? v : typeof v === "string" ? v.split(",") : []
  return list.map((x) => String(x).trim()).filter(Boolean)
}

function field(fd: FileData): string {
  return fields(fd)[0] ?? ""
}

function icon(fd: FileData, cls: string) {
  const fm = (fd.frontmatter ?? {}) as Record<string, unknown>
  return <span class={cls} dangerouslySetInnerHTML={{ __html: pixelIconSvg(abbrFor(field(fd), fm["약어"])) }} />
}

function fmtDate(d: unknown): string {
  if (!d) return ""
  const date = d instanceof Date ? d : new Date(String(d))
  if (isNaN(date.getTime())) return ""
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${day}`
}

function dates(fd: FileData): { created: string; modified: string } {
  const ds = ((fd as Record<string, unknown>).dates ?? {}) as Record<string, unknown>
  return { created: fmtDate(ds.created), modified: fmtDate(ds.modified) }
}

// 같은 날 쓴 글끼리도 순서를 가르기 위한 시각 (밀리초)
function stamp(d: unknown): number {
  if (!d) return 0
  const t = (d instanceof Date ? d : new Date(String(d))).getTime()
  return isNaN(t) ? 0 : t
}
function createdAt(fd: FileData): number {
  return stamp((((fd as Record<string, unknown>).dates ?? {}) as Record<string, unknown>).created)
}

// 한국어 글 기준 대략 1분에 500자
function readMinutes(fd: FileData): number {
  const text = String((fd as Record<string, unknown>).text ?? "")
  return Math.max(1, Math.round(text.replace(/\s+/g, "").length / 500))
}

// 글 첫머리의 정의 문장 (첫 문장) 을 글자 그대로. 길이에 맞춰 최신 글 칸이 늘고 준다 (2026-12-15).
function leadSentence(fd: FileData): string {
  const text = String((fd as Record<string, unknown>).text ?? "").replace(/\s+/g, " ").trim()
  if (!text) return ""
  const first = text.split(/\.\s/)[0]
  return first.endsWith(".") ? first : first + "."
}

function sub(fd: FileData): string {
  const v = ((fd.frontmatter ?? {}) as Record<string, unknown>)["부제"]
  return typeof v === "string" ? v : ""
}

function isConceptPage(fd: FileData): boolean {
  const slug = String(fd.slug ?? "")
  return !SYSTEM_PAGES.has(slug) && !slug.startsWith("tags/") && !slug.endsWith("/index")
}

// ─── 맨 위 메뉴 (4-1) ────────────────────────────────────────────
export const SiteNav: QuartzComponent = ({ fileData, cfg }: QuartzComponentProps) => {
  const root = pathToRoot(fileData.slug!)
  return (
    <nav class="bf-nav-links">
      <a class="bf-brand" href={root} aria-label={cfg.pageTitle} dangerouslySetInnerHTML={{ __html: logoSvg() }} />
      <a href={root} data-bf-key="h" class={isHome(fileData) ? "cur" : ""}>
        <span class="bf-key">[H]</span> Home
      </a>
      <button type="button" data-bf-key="g" data-bf-action="graph">
        <span class="bf-key">[G]</span> Graph
      </button>
      <a href={resolveRelative(fileData.slug!, "about" as never)} data-bf-key="a" class={fileData.slug === "about" ? "cur" : ""}>
        <span class="bf-key">[A]</span> About
      </a>
      <button type="button" data-bf-key="s" data-bf-action="search">
        <span class="bf-key">[S]</span> Search
      </button>
    </nav>
  )
}
SiteNav.afterDOMLoaded = `
// 키보드 단축키: H · G · A · S 를 누르면 메뉴의 그 항목을 누른 것과 같다 (2026-12-15).
// 글자를 치는 중 (검색 칸 등) 이거나 Ctrl · Cmd · Alt 와 함께 누르면 쓰지 않는다.
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return
  const t = e.target
  if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
  const key = (e.key || "").toLowerCase()
  if (!["h", "g", "a", "s"].includes(key)) return
  const el = document.querySelector('.bf-nav-links [data-bf-key="' + key + '"]')
  if (!el) return
  e.preventDefault()
  el.click()
})
document.addEventListener("nav", () => {
  document.querySelectorAll("[data-bf-action]").forEach((el) => {
    const handler = (e) => {
      e.preventDefault()
      // 검색 · 그래프 창은 바깥을 누르면 닫히므로, 이 클릭이 문서까지 올라가지 않게 막는다.
      e.stopPropagation()
      const action = el.getAttribute("data-bf-action")
      if (action === "search") {
        const btn = document.querySelector(".search-button")
        if (btn) btn.click()
      } else if (action === "graph") {
        const icon = document.querySelector(".global-graph-icon")
        if (icon) icon.click()
      }
    }
    el.addEventListener("click", handler)
    window.addCleanup(() => el.removeEventListener("click", handler))
  })
})
`

// ─── 글 머리 (4-3) ───────────────────────────────────────────────
export const PostHeader: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  if (isHome(fileData)) return null
  const fm = (fileData.frontmatter ?? {}) as Record<string, unknown>
  const sub = typeof fm["부제"] === "string" ? (fm["부제"] as string) : ""
  const f = fields(fileData).join(" · ")
  const concept = isConceptPage(fileData)
  return (
    <div class="bf-post-head">
      {concept && icon(fileData, "bf-icon")}
      <h1 class="bf-title">{fm.title as string}</h1>
      {sub && <p class="bf-sub">{sub}</p>}
      {concept && (
        <dl class="bf-meta">
          <div>
            <dt>분야</dt>
            <dd>{f || "—"}</dd>
          </div>
        </dl>
      )}
    </div>
  )
}

// ─── 읽은 만큼 막대 (6) ──────────────────────────────────────────
export const ReadingProgress: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  if (!isConceptPage(fileData)) return null
  return (
    <div class="bf-progress">
      <div class="bf-progress-row">
        <span class="bf-progress-bar">
          <span class="bf-progress-fill"></span>
        </span>
        <span class="bf-progress-pct">00%</span>
      </div>
      <div class="bf-readtime">{readMinutes(fileData)}분 읽기</div>
    </div>
  )
}
ReadingProgress.afterDOMLoaded = `
// 연결 그래프를 한 단계 확대해서 점 이름이 보이게 한다 (2026-12-15 진우님).
// 그래프 부품은 사용자가 확대해야 이름을 보여 주므로, 캔버스가 새로 그려질 때마다 휠 확대를 한 번 보낸다.
// 바탕 바꾸기 (themechange) 때도 그래프가 다시 그려지므로 MutationObserver 로 새 캔버스를 기다린다.
document.addEventListener("nav", () => {
  const box = document.querySelector(".bf-right .graph-container")
  if (!box) return
  const zoomed = new WeakSet()
  const zoomIn = () => {
    const c = box.querySelector("canvas")
    if (!c || zoomed.has(c)) return
    zoomed.add(c)
    // 그래프가 캔버스에 확대 동작을 붙인 뒤에 보내도록 조금 기다린다
    setTimeout(() => {
      const r = c.getBoundingClientRect()
      c.dispatchEvent(new WheelEvent("wheel", { deltaY: -250, deltaMode: 0, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, bubbles: true, cancelable: true }))
    }, 250)
  }
  const mo = new MutationObserver(zoomIn)
  mo.observe(box, { childList: true, subtree: true })
  zoomIn()
  window.addCleanup(() => mo.disconnect())
})
document.addEventListener("nav", () => {
  const fill = document.querySelector(".bf-progress-fill")
  const pct = document.querySelector(".bf-progress-pct")
  const article = document.querySelector(".bf-main article")
  if (!fill || !pct || !article) return
  const update = () => {
    const r = article.getBoundingClientRect()
    const total = r.height - window.innerHeight
    const done = total <= 0 ? 1 : Math.min(1, Math.max(0, -r.top / total))
    fill.style.width = (done * 100).toFixed(1) + "%"
    pct.textContent = String(Math.round(done * 100)).padStart(2, "0") + "%"
  }
  update()
  window.addEventListener("scroll", update, { passive: true })
  window.addCleanup(() => window.removeEventListener("scroll", update))
})
`

// ─── 정의 문장 자료 (요약 창이 읽는다) ───────────────────────────
export const DefinitionData: QuartzComponent = ({ fileData, tree }: QuartzComponentProps) => {
  if (!isConceptPage(fileData)) return null
  const defs = extractDefinitions(tree as never)
  const payload = { title: (fileData.frontmatter?.title as string) ?? "", field: field(fileData), ...defs }
  return (
    <script
      type="application/json"
      class="bf-defs"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }}
    />
  )
}

// ─── 요약 창 (6) ─────────────────────────────────────────────────
export const DefinitionPopover: QuartzComponent = () => null
DefinitionPopover.afterDOMLoaded = `
(() => {
  const cache = new Map()
  const parser = new DOMParser()
  let box = null
  let active = null

  function ensureBox() {
    if (box) return box
    box = document.createElement("div")
    box.className = "bf-pop"
    document.body.appendChild(box)
    return box
  }

  async function load(url) {
    const key = url.pathname
    if (cache.has(key)) return cache.get(key)
    const p = fetch(url.toString())
      .then((r) => r.text())
      .then((html) => {
        const doc = parser.parseFromString(html, "text/html")
        const el = doc.querySelector("script.bf-defs")
        return el ? JSON.parse(el.textContent || "{}") : null
      })
      .catch(() => null)
    cache.set(key, p)
    return p
  }

  function place(link) {
    const r = link.getBoundingClientRect()
    const b = ensureBox()
    const w = 320
    let left = Math.min(window.innerWidth - w - 16, Math.max(16, r.left))
    let top = r.bottom + 8
    b.style.left = left + "px"
    b.style.top = top + "px"
    const bh = b.getBoundingClientRect().height
    if (top + bh > window.innerHeight - 8) b.style.top = r.top - bh - 8 + "px"
  }

  async function enter(e) {
    const link = e.currentTarget
    if (link.classList.contains("broken")) return
    active = link
    const url = new URL(link.href)
    const hash = decodeURIComponent(url.hash.slice(1))
    url.hash = ""
    const data = await load(url)
    if (active !== link || !data) return
    const sec = hash && data.sections ? data.sections[hash] : null
    const name = sec ? sec.title : data.title
    const def = sec ? sec.def : data.page
    if (!def) return
    const where = sec ? "「" + data.title + "」 의 절" : "개념 글"
    const b = ensureBox()
    b.innerHTML = ""
    const k = document.createElement("div")
    k.className = "bf-pop-k"
    k.textContent = (data.field ? data.field + " · " : "") + where
    const n = document.createElement("div")
    n.className = "bf-pop-n"
    n.textContent = name
    const d = document.createElement("div")
    d.className = "bf-pop-d"
    // 정의 문장은 빌드 때 만든 HTML (글자는 이스케이프, 수식은 KaTeX)
    d.innerHTML = def
    const go = document.createElement("div")
    go.className = "bf-pop-go"
    go.textContent = "누르면 자세히 →"
    b.append(k, n, d, go)
    b.classList.add("on")
    place(link)
  }

  function leave() {
    active = null
    if (box) box.classList.remove("on")
  }

  document.addEventListener("nav", () => {
    leave()
    const links = document.querySelectorAll(".bf-main article a.internal:not([role=anchor]):not([data-no-popover])")
    links.forEach((link) => {
      link.addEventListener("mouseenter", enter)
      link.addEventListener("mouseleave", leave)
      window.addCleanup(() => {
        link.removeEventListener("mouseenter", enter)
        link.removeEventListener("mouseleave", leave)
      })
    })
  })
})()
`

// ─── 첫 화면 글 목록 + 분야 필터 (4-2) ───────────────────────────
export const HomeList: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
  if (!isHome(fileData)) return null
  const posts = allFiles
    .filter((f) => isConceptPage(f))
    .map((f) => ({ f, d: dates(f) }))
    .sort((a, b) => (b.d.modified || "").localeCompare(a.d.modified || ""))
  const allFields = [...new Set(posts.flatMap((p) => fields(p.f)))].sort()
  // 가장 최근에 쓴 글을 위에 크게 (2026-12-15 진우님)
  const byCreated = [...posts].sort((a, b) => createdAt(b.f) - createdAt(a.f))
  const featured = byCreated[0]
  const rest = posts.filter((p) => p !== featured)
  return (
    <div class="bf-home-list">
      <div class="bf-filters">
        <button class="bf-filter cur" data-field="">
          전체
        </button>
        {allFields.map((name) => (
          <button class="bf-filter" data-field={name}>
            {name}
          </button>
        ))}
      </div>
      {featured && (
        <a class="bf-featured" data-fields={JSON.stringify(fields(featured.f))} href={resolveRelative(fileData.slug!, featured.f.slug!)}>
          {icon(featured.f, "bf-feat-icon")}
          <span class="bf-feat-body">
            <span class="bf-feat-tags">
              <span class="bf-tag on">최신</span>
              {field(featured.f) && <span class="bf-tag">{field(featured.f)}</span>}
            </span>
            <span class="bf-feat-title">{featured.f.frontmatter?.title as string}</span>
            {sub(featured.f) && <span class="bf-feat-sub">{sub(featured.f)}</span>}
            {leadSentence(featured.f) && <span class="bf-feat-desc">{leadSentence(featured.f)}</span>}
            {/* 수식이 든 정의 문장은 글자만으로는 깨지므로, 화면에서 그 글의 정의 문장 HTML 로 바꿔 끼운다 */}
          </span>
          <span class="bf-feat-time">{readMinutes(featured.f)}분</span>
        </a>
      )}
      <ul class="bf-rows">
        {rest.map(({ f, d }) => (
          <li class="bf-row" data-fields={JSON.stringify(fields(f))}>
            <a href={resolveRelative(fileData.slug!, f.slug!)}>
              {icon(f, "bf-row-icon")}
              <span class="bf-row-date">{d.modified}</span>
              <span class="bf-row-title">{f.frontmatter?.title as string}</span>
              <span class="bf-row-time">{readMinutes(f)}분</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
HomeList.afterDOMLoaded = `
document.addEventListener("nav", () => {
  // 최신 글 요약: 글에 저장된 정의 문장 HTML (수식 포함) 로 바꿔 끼운다
  const feat = document.querySelector(".bf-featured")
  const desc = feat && feat.querySelector(".bf-feat-desc")
  if (feat && desc) {
    fetch(feat.href).then((r) => r.text()).then((html) => {
      const doc = new DOMParser().parseFromString(html, "text/html")
      const el = doc.querySelector("script.bf-defs")
      if (!el) return
      const data = JSON.parse(el.textContent || "{}")
      if (data.page) desc.innerHTML = data.page
    }).catch(() => {})
  }

  const buttons = document.querySelectorAll(".bf-filter")
  const rows = document.querySelectorAll(".bf-row, .bf-featured")
  buttons.forEach((btn) => {
    const handler = () => {
      const f = btn.getAttribute("data-field")
      buttons.forEach((b) => b.classList.toggle("cur", b === btn))
      rows.forEach((r) => {
        let list = []
        try { list = JSON.parse(r.getAttribute("data-fields") || "[]") } catch (e) {}
        r.hidden = !!f && !list.includes(f)
      })
    }
    btn.addEventListener("click", handler)
    window.addCleanup(() => btn.removeEventListener("click", handler))
  })
})
`
