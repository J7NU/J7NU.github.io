import { i18n } from "../i18n"
import { FullSlug, getFileExtension, joinSegments, pathToRoot, simplifySlug } from "../util/path"
import { CSSResourceToStyleElement, JSResourceToScriptElement } from "../util/resources"
import { googleFontHref, googleFontSubsetHref } from "../util/theme"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { unescapeHTML } from "../util/escape"
import { realDate } from "../util/dates"

export default (() => {
  const Head: QuartzComponent = ({
    cfg,
    fileData,
    externalResources,
    ctx,
  }: QuartzComponentProps) => {
    const titleSuffix = cfg.pageTitleSuffix ?? ""
    const title =
      (fileData.frontmatter?.title ?? i18n(cfg.locale).propertyDefaults.title) + titleSuffix
    const description =
      fileData.frontmatter?.socialDescription ??
      fileData.frontmatter?.description ??
      unescapeHTML(fileData.description?.trim() ?? i18n(cfg.locale).propertyDefaults.description)

    const { css, js, additionalHead } = externalResources

    const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
    const path = url.pathname as FullSlug
    const baseDir = fileData.slug === "404" ? path : pathToRoot(fileData.slug!)
    // 개념 블로그: 대괄호 얼굴 아이콘으로 바꾼 뒤 브라우저에 남은 옛 아이콘을 쓰지 않도록 주소에 판 번호를 붙인다 (2026-12-15)
    const iconPath = joinSegments(baseDir, "static/icon.png") + "?v=2"

    // The page's public URL, as the sitemap lists it: `folder/` for `folder/index`,
    // no `index` for the home page, encoded.
    const isNotFound = fileData.slug === "404"
    const pageUrl = isNotFound
      ? url.toString()
      : joinSegments(url.toString(), encodeURI(simplifySlug(fileData.slug!)))
    // Notes (not the home page, folder or tag pages) are articles.
    const isArticle =
      !isNotFound &&
      fileData.relativePath !== undefined &&
      fileData.slug !== "index" &&
      !fileData.slug!.endsWith("/index") &&
      !fileData.slug!.startsWith("tags/")
    // Real dates only: a date no source gave is the build time (see util/dates), and an
    // invalid `published:` gives none.
    const published = isArticle ? realDate(fileData, "published")?.toISOString() : undefined
    const modified = isArticle ? realDate(fileData, "modified")?.toISOString() : undefined

    const usesCustomOgImage = ctx.cfg.plugins.emitters.some((e) => e.name === "CustomOgImages")
    // the Fonts plugin (configuration.fonts, on by default) loads the fonts itself
    const fontsPluginOn = ctx.cfg.plugins.emitters.some((e) => e.name === "Fonts")
    const ogImageDefaultPath = `https://${cfg.baseUrl}/static/og-image.png`

    const coreStylesheet = css[0]?.content
    const coreScript = js.find(
      (r) => r.loadTime === "beforeDOMReady" && r.contentType === "external",
    )

    return (
      <head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        {coreStylesheet && <link rel="preload" href={coreStylesheet} as="style" />}
        {coreScript && coreScript.contentType === "external" && (
          <link rel="preload" href={coreScript.src} as="script" />
        )}
        {cfg.theme.cdnCaching && cfg.theme.fontOrigin === "googleFonts" && !fontsPluginOn && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            {/* Font files are fetched with CORS, so only a CORS connection is reused. */}
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link rel="stylesheet" href={googleFontHref(cfg.theme)} />
            {cfg.theme.typography.title && (
              <link rel="stylesheet" href={googleFontSubsetHref(cfg.theme, cfg.pageTitle)} />
            )}
          </>
        )}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <meta property="og:site_name" content={cfg.pageTitle} />
        <meta property="og:title" content={title} />
        <meta property="og:type" content={isArticle ? "article" : "website"} />
        {published && <meta property="article:published_time" content={published} />}
        {modified && <meta property="article:modified_time" content={modified} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta property="og:description" content={description} />
        <meta property="og:image:alt" content={description} />

        {!usesCustomOgImage && (
          <>
            <meta property="og:image" content={ogImageDefaultPath} />
            <meta property="og:image:url" content={ogImageDefaultPath} />
            <meta name="twitter:image" content={ogImageDefaultPath} />
            <meta
              property="og:image:type"
              content={`image/${getFileExtension(ogImageDefaultPath) ?? "png"}`}
            />
          </>
        )}

        {cfg.baseUrl && (
          <>
            <meta property="twitter:domain" content={cfg.baseUrl}></meta>
            <meta property="og:url" content={pageUrl}></meta>
            <meta property="twitter:url" content={pageUrl}></meta>
            {!isNotFound && <link rel="canonical" href={pageUrl} />}
          </>
        )}

        <link rel="icon" href={iconPath} />
        {/* 개념 블로그: 글꼴이 다 올 때까지 페이지를 숨겼다가 한 번에 보인다 (2026-12-15 진우님: 글자 변화가 아예 없도록).
            스크립트가 꺼져 있으면 숨기지 않는다. 글꼴이 늦어도 3초가 지나면 보인다. */}
        <style dangerouslySetInnerHTML={{ __html: "html.bf-wait body{opacity:0}html.bf-show body{opacity:1;transition:opacity .15s ease-out}" }} />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var h=document.documentElement,F=document.fonts,CAP=1500,tok=0;h.classList.add('bf-wait');function text(){return((document.body&&document.body.innerText)||'').slice(0,20000)}function need(){if(!F||!F.load)return Promise.resolve();var t=text();return Promise.all([F.load('700 1em Paperlogy'),F.load('1em \"Pretendard Variable\"',t),F.load('1em \"D2 coding\"')]).then(function(){return F.ready})}function ready(){try{return F.check('700 1em Paperlogy')&&F.check('1em \"Pretendard Variable\"',text())}catch(e){return true}}function reveal(my){if(my!==tok)return;h.classList.remove('bf-wait');h.classList.add('bf-show')}function run(){var my=++tok;setTimeout(function(){reveal(my)},CAP);need().then(function(){reveal(my)},function(){reveal(my)})}setTimeout(function(){if(tok===0){tok=1;reveal(1)}},CAP);document.addEventListener('nav',function(){if(tok===0){run();return}if(ready())return;h.classList.remove('bf-show');h.classList.add('bf-wait');run()})})()",
          }}
        />
        {/* 개념 블로그: 제목 · 꼬리표 글꼴을 CSS 를 읽기 전부터 받기 시작해 글꼴이 바뀌며 흔들리는 시간을 줄인다 (2026-12-15) */}
        <link rel="preload" href={joinSegments(baseDir, "static/fonts/Paperlogy-7Bold.woff2")} as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href={joinSegments(baseDir, "static/fonts/D2Coding-latin.woff2")} as="font" type="font/woff2" crossOrigin="anonymous" />
        <meta name="description" content={description} />
        <meta name="generator" content="Quartz" />

        {css.map((resource) => CSSResourceToStyleElement(resource, true))}
        {js
          .filter((resource) => resource.loadTime === "beforeDOMReady")
          .map((res) => JSResourceToScriptElement(res, true))}
        {additionalHead.map((resource) => {
          if (typeof resource === "function") {
            return resource(fileData)
          } else {
            return resource
          }
        })}
      </head>
    )
  }

  return Head
}) satisfies QuartzComponentConstructor
