import { readFile } from "fs/promises";
import { join } from "path";
import { buildJsonLd, buildShareMetaTags, siteMeta } from "../lib/site-meta.js";

// Escape a string for use inside the JSON-encoded __bundler/template island:
// JSON string escaping, plus "</" written as "</" so nothing in it can
// close the surrounding <script> element.
function toTemplateJson(value) {
  return JSON.stringify(value).slice(1, -1).replace(/<\//g, "<\\u002F");
}

export async function GET(request) {
  let html = await readFile(join(process.cwd(), "public", "index.html"), "utf8");

  // Always point canonical / og:url / JSON-LD at the production host, never the
  // request host, so preview and *.vercel.app deployments don't claim to be canonical.
  const origin = (process.env.NEXT_PUBLIC_SITE_URL || siteMeta.fallbackOrigin).replace(/\/$/, "");

  const meta = buildShareMetaTags(origin);
  const jsonLd = buildJsonLd(origin);
  const titleTag = `<title>${siteMeta.title}</title>`;

  if (html.includes("</title>")) {
    html = html.replace(/<title>[\s\S]*?<\/title>/, titleTag);
  } else {
    html = html.replace(/<head>/i, `<head>\n  ${titleTag}`);
  }

  // Outer document: viewport for non-rendering crawlers (the template has its own).
  if (!/<meta name="viewport"/.test(html.slice(0, html.indexOf("</head>")))) {
    html = html.replace(
      /<meta charset="utf-8">/i,
      '<meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">'
    );
  }

  // Insert share + icon meta + JSON-LD once, right after <title>
  if (!html.includes('property="og:title"')) {
    html = html.replace(titleTag, () => `${titleTag}\n  ${meta}\n  ${jsonLd}`);
  }

  // The bundle swaps in the template document after JS runs, which drops the
  // outer <head>. Put the same title, meta and JSON-LD into the template head
  // so the rendered DOM carries them too.
  html = html.replace(
    /<title>[^<]*?<\\u002Ftitle>/,
    () => toTemplateJson(`${titleTag}\n${meta}\n${jsonLd}`)
  );

  const headers = { "Content-Type": "text/html; charset=utf-8" };
  const host = request.headers.get("host") || "";
  if (/\.vercel\.app$/i.test(host.split(":")[0])) {
    headers["X-Robots-Tag"] = "noindex";
  }

  return new Response(html, { headers });
}
