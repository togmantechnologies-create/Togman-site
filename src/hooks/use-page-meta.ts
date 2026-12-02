import { useEffect } from "react";

// Client-side SPA: update title and description per route for browsers and crawlers that run JS.
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    if (!description) return;
    for (const selector of [
      'meta[name="description"]',
      'meta[property="og:description"]',
    ]) {
      document.querySelector(selector)?.setAttribute("content", description);
    }
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", title);
  }, [title, description]);
}
