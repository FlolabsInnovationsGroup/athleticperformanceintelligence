export const siteMeta = {
  title: "Athletic Performance Intelligence | Hardware Agnostic",
  description:
    "Turn athlete data into better performance decisions. Training, recovery, readiness and performance insights for athletes, coaches and teams, with or without wearables.",
  siteName: "Athletic Performance Intelligence",
  imageAlt:
    "Athletic Performance Intelligence: turn athlete data into better performance decisions",
  fallbackOrigin: "https://www.athleticperformanceintelligence.com",
};

/** Build <head> tags for canonical, favicon + Open Graph / Twitter share previews. */
export function buildShareMetaTags(origin) {
  const base = origin.replace(/\/$/, "");
  const { title, description, siteName, imageAlt } = siteMeta;
  const image = `${base}/og-image.png`;
  const url = `${base}/`;

  return `
  <meta name="description" content="${escapeAttr(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${escapeAttr(url)}">
  <link rel="icon" href="/logo.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_US">
  <meta property="og:site_name" content="${escapeAttr(siteName)}">
  <meta property="og:title" content="${escapeAttr(title)}">
  <meta property="og:description" content="${escapeAttr(description)}">
  <meta property="og:url" content="${escapeAttr(url)}">
  <meta property="og:image" content="${escapeAttr(image)}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeAttr(imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttr(title)}">
  <meta name="twitter:description" content="${escapeAttr(description)}">
  <meta name="twitter:image" content="${escapeAttr(image)}">
  <meta name="twitter:image:alt" content="${escapeAttr(imageAlt)}">
`.trim();
}

/**
 * JSON-LD for the site. Only facts shown on the page itself: the publisher
 * named in the footer, its contact email and footer social profiles, and the
 * related FloBrain / MoodChanger products the page links to.
 */
export function buildJsonLd(origin) {
  const base = origin.replace(/\/$/, "");
  const url = `${base}/`;
  const { title, description, siteName } = siteMeta;
  const orgId = `${url}#org`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: "FloLabs Innovations Group",
        url: "https://www.flolabsinnovations.com/",
        email: "hello@flolabs.com",
        sameAs: [
          "https://www.youtube.com/@flolabsinnovation",
          "https://www.linkedin.com/company/flolabs-innovation/",
          "https://www.facebook.com/people/FloLabs-Innovations-Group/61595066793503/",
          "https://www.instagram.com/flolabsinnovations/",
          "https://www.tiktok.com/@flolabsinnovations",
          "https://www.reddit.com/user/FloLabs_Innovations/",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        url,
        name: siteName,
        description,
        inLanguage: "en",
        publisher: { "@id": orgId },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en",
        isPartOf: { "@id": `${url}#website` },
        about: { "@id": `${url}#service` },
        primaryImageOfPage: { "@type": "ImageObject", url: `${base}/og-image.png` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: siteName,
        url,
        // icon-512.png is the Athletic Performance Intelligence hand mark (same as
        // logo.svg), not the FloLabs Innovations Group logo, so it belongs here.
        logo: `${base}/icon-512.png`,
        description:
          "A hardware-agnostic system that integrates multi-source athlete data into actionable insights, powered by FloBrain.",
        serviceType: "Athletic performance data analysis",
        provider: { "@id": orgId },
        audience: {
          "@type": "Audience",
          audienceType: "Athletes, coaches, performance teams and sports organizations",
        },
        isRelatedTo: [
          { "@type": "Organization", name: "FloBrain", url: "https://www.flobrain.ai/" },
          { "@type": "Organization", name: "MoodChanger", url: "https://www.moodchanger.ai/" },
        ],
      },
    ],
  };

  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}
