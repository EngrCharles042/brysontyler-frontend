import { useEffect } from "react";

const SITE_NAME = "Bryson Tyler";
const DEFAULT_IMAGE =
  "https://res.cloudinary.com/zy7u4nqi/image/upload/v1783268228/favicon2_tzcc8h.jpg";

const upsertMeta = (selector, attrs) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    for (const [k, v] of Object.entries(attrs)) {
      if (k !== "content") el.setAttribute(k, v);
    }
    document.head.appendChild(el);
  }
  if (attrs.content != null) el.setAttribute("content", attrs.content);
  return el;
};

const upsertLink = (rel, href) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
  return el;
};

export default function SeoHead({
  title,
  description,
  image,
  url,
  type = "website",
  noIndex = false,
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} — ${SITE_NAME}`
      : `${SITE_NAME} — Exclusive Creator Experiences`;
    const desc =
      description ||
      "Premium creator experiences — exclusive videos, livestreams and members-only content.";
    const img = image || DEFAULT_IMAGE;
    const canonical = url || window.location.href;

    document.title = fullTitle;

    upsertMeta('meta[name="description"]', {
      name: "description",
      content: desc,
    });
    upsertMeta('meta[name="robots"]', {
      name: "robots",
      content: noIndex ? "noindex,nofollow" : "index,follow",
    });

    upsertMeta('meta[property="og:title"]', {
      property: "og:title",
      content: fullTitle,
    });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: desc,
    });
    upsertMeta('meta[property="og:image"]', {
      property: "og:image",
      content: img,
    });
    upsertMeta('meta[property="og:type"]', {
      property: "og:type",
      content: type,
    });
    upsertMeta('meta[property="og:url"]', {
      property: "og:url",
      content: canonical,
    });
    upsertMeta('meta[property="og:site_name"]', {
      property: "og:site_name",
      content: SITE_NAME,
    });

    upsertMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: fullTitle,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: desc,
    });
    upsertMeta('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: img,
    });

    upsertLink("canonical", canonical);
  }, [title, description, image, url, type, noIndex]);

  return null;
}
