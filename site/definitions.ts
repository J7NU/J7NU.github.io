// 정의 문장 뽑기 (GLOSSARY: 정의 문장, ADR 0003)
import { toHtml } from "hast-util-to-html"
// 글의 첫 문단 첫 문장 = 글의 정의 문장, 각 절 제목 바로 뒤 첫 문단 첫 문장 = 그 절의 정의 문장.

type HastNode = {
  type: string
  tagName?: string
  value?: string
  properties?: Record<string, unknown>
  children?: HastNode[]
}

export type Definitions = {
  page: string
  sections: Record<string, { title: string; def: string }>
}

function textOf(node: HastNode): string {
  if (node.type === "text") return node.value ?? ""
  return (node.children ?? []).map(textOf).join("")
}

const escapeHtml = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

function isMath(node: HastNode): boolean {
  const cls = node.properties?.className
  return Array.isArray(cls) && cls.includes("katex")
}

// 문단을 HTML 로 바꾸되, 수식 (KaTeX) 은 통째로 두고 나머지 글자만 문장 나누기에 쓴다.
function paragraphParts(node: HastNode, math: string[]): string {
  if (node.type === "text") return escapeHtml(node.value ?? "")
  if (node.type === "element" && isMath(node)) {
    math.push(toHtml(node as never))
    return `\u0000${math.length - 1}\u0000`
  }
  return (node.children ?? []).map((c) => paragraphParts(c, math)).join("")
}

export function firstSentence(text: string): string {
  const t = text.replace(/\s+/g, " ").trim()
  const m = t.match(/^(.+?[.!?。])(\s|$)/)
  return m ? m[1] : t
}

// 정의 문장을 HTML 로 돌려준다. 글자는 이스케이프되어 있고 수식은 KaTeX 그대로다.
function firstSentenceHtml(p: HastNode): string {
  const math: string[] = []
  const sentence = firstSentence(paragraphParts(p, math))
  return sentence.replace(/\u0000(\d+)\u0000/g, (_, i) => math[Number(i)] ?? "")
}

const HEADING = /^h[1-6]$/

export function extractDefinitions(tree: HastNode | undefined): Definitions {
  const out: Definitions = { page: "", sections: {} }
  if (!tree) return out
  // 문서 순서대로 제목 (h1~h6) 과 문단 (p) 만 모은다. Obsidian 문법 플러그인이 div.el-p 등으로 감싸므로 안으로 들어간다.
  const nodes: HastNode[] = []
  const walk = (n: HastNode) => {
    if (n.type !== "element" && n.type !== "root") return
    if (n.tagName === "p" || (n.tagName && HEADING.test(n.tagName))) {
      nodes.push(n)
      return
    }
    for (const c of n.children ?? []) walk(c)
  }
  walk(tree)
  let current: { id: string; title: string } | null = null
  for (const n of nodes) {
    if (n.tagName && HEADING.test(n.tagName)) {
      const id = n.properties?.id
      current = typeof id === "string" ? { id, title: textOf(n).trim() } : null
      continue
    }
    if (n.tagName !== "p") continue
    const sentence = firstSentenceHtml(n)
    if (!sentence) continue
    if (current === null) {
      if (!out.page) out.page = sentence
    } else if (!out.sections[current.id]) {
      out.sections[current.id] = { title: current.title, def: sentence }
    }
  }
  return out
}
