import {
  isConversionEvent,
  linkTypes,
  trackConversion,
} from "@/lib/client-analytics";

let lastViewedPath: string | null = null;

function trackContentView(pathname: string) {
  if (lastViewedPath === pathname) return;
  lastViewedPath = pathname;

  const portfolioMatch = pathname.match(/^\/portfolio\/([a-z0-9-]+)$/i);
  const serviceMatch = pathname.match(/^\/services\/([a-z0-9-]+)$/i);

  if (portfolioMatch) {
    trackConversion("portfolio_view", {
      content_slug: portfolioMatch[1],
      content_type: "portfolio",
      page_path: pathname,
    });
  } else if (serviceMatch) {
    trackConversion("service_view", {
      content_slug: serviceMatch[1],
      content_type: "service",
      page_path: pathname,
    });
  }
}

try {
  trackContentView(window.location.pathname);

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const target = event.target.closest<HTMLElement>("[data-conversion-event]");
    const conversionEvent = target?.dataset.conversionEvent;

    if (!conversionEvent || !isConversionEvent(conversionEvent)) return;

    trackConversion(conversionEvent, {
      link_type: linkTypes[conversionEvent],
      page_path: window.location.pathname,
    });
  });
} catch {
  // Analytics must never prevent the application from becoming interactive.
}

export function onRouterTransitionStart(url: string) {
  try {
    trackContentView(new URL(url, window.location.origin).pathname);
  } catch {
    // Ignore malformed or unsupported navigation URLs.
  }
}
