// Shared helper for images sourced from the existing evoratraders.com asset
// host. Cross-origin hot-linked images can fail to load in some hosting
// environments (referrer-based hotlink protection, transient CORS issues,
// or an asset briefly unavailable) even when the URL itself is correct.
// This gives every such <img> two protections:
//   1. referrerPolicy="no-referrer" — strips the Referer header, which is
//      what most hotlink-protection rules key off; sending no referrer is
//      normally treated the same as a direct/typed visit and is allowed.
//   2. onError fallback — if the image still fails for any reason, we swap
//      in a lightweight inline placeholder instead of leaving a broken
//      image icon, so the layout never breaks.

const FALLBACK_SRC =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#eef3f6"/>
      <g fill="none" stroke="#c3ced6" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
        <rect x="60" y="90" width="280" height="220" rx="14" stroke-width="8"/>
        <circle cx="140" cy="160" r="20"/>
        <path d="M90 280 L170 200 L220 245 L270 190 L330 260"/>
      </g>
    </svg>
  `);

/** Spread onto any <img> that loads from the external image host. */
export const remoteImageProps = {
  referrerPolicy: "no-referrer",
  loading: "lazy",
  onError: (e) => {
    if (e.currentTarget.src === FALLBACK_SRC) return; // already showing fallback
    e.currentTarget.onerror = null;
    e.currentTarget.src = FALLBACK_SRC;
    e.currentTarget.classList.add("img-fallback");
  },
};