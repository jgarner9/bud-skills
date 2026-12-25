// Passed as the code of Playwright's run-code tool, after replacing AXE_PATH
// (printed by fetch-axe.sh) and PAGE_URL.
async (page) => {
  // An init script runs even where the page's CSP blocks injected scripts.
  await page.addInitScript({ path: "AXE_PATH" });
  const out = { widths: {} };

  for (const [width, height] of [[390, 844], [1280, 800]]) {
    await page.setViewportSize({ width, height });
    const response = await page.goto("PAGE_URL", { waitUntil: "load" });
    // An error page would otherwise come back as a clean result.
    if (response && !response.ok()) throw new Error(`PAGE_URL returned ${response.status()}`);
    out.widths[width] = await page.evaluate(async () => {
      const result = await axe.run({
        runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
      });
      const slim = (rules) =>
        rules.map((r) => ({
          id: r.id,
          impact: r.impact,
          help: r.help,
          nodes: r.nodes.map((n) => n.target.join(" ")),
        }));
      return {
        violations: slim(result.violations),
        incomplete: slim(result.incomplete), // axe couldn't decide: check by eye
        overflowX: document.documentElement.scrollWidth - innerWidth,
      };
    });
  }

  // Tab through the page. loopedTo is the stop focus returned to: 0 is a normal
  // wrap to the start, anything later means focus is trapped from that stop on.
  out.stops = [];
  out.loopedTo = null;
  for (let i = 0; i < 100; i++) {
    await page.keyboard.press("Tab");
    const stop = await page.evaluate((index) => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      if (el.dataset.uiReviewStop) return { seen: Number(el.dataset.uiReviewStop) };
      const html = el.outerHTML.slice(0, 100);
      el.dataset.uiReviewStop = index;
      const style = getComputedStyle(el);
      return {
        html,
        outline: `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor}`,
        boxShadow: style.boxShadow,
      };
    }, i);
    if (!stop) break;
    if (stop.seen !== undefined) {
      out.loopedTo = stop.seen;
      break;
    }
    out.stops.push(stop);
  }
  return out;
}
