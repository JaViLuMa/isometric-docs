const STABLE_CONTENT =
  "main :is(h1, h2, h3, p, li, tr):not([data-framework-content] *)";

export function keepReadingPosition(update: () => void) {
  const anchor = Array.from(document.querySelectorAll(STABLE_CONTENT)).find(
    (element) => element.getBoundingClientRect().top >= 0,
  );
  const topBefore = anchor?.getBoundingClientRect().top;

  update();

  if (!anchor || topBefore === undefined) {
    return;
  }

  window.scrollBy({
    top: anchor.getBoundingClientRect().top - topBefore,
    behavior: "instant",
  });
}
