const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 1 });
  await page.goto("http://localhost:5173/prototype/", { waitUntil: "networkidle" });
  await page.click('[data-jump="library"]');
  await page.waitForSelector(".exercise-card");

  const result = await page.evaluate(() => {
    const frame = document.querySelector(".phone-frame");
    const screen = document.querySelector('[data-screen="library"]');
    const dock = document.querySelector(".equipment-filter-panel");
    const firstCard = document.querySelector(".exercise-card");
    const frameRect = frame.getBoundingClientRect();
    const screenRect = screen.getBoundingClientRect();
    const dockRect = dock.getBoundingClientRect();
    const cardRect = firstCard.getBoundingClientRect();
    return {
      bodyOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      screenOverflow: screen.scrollWidth > screen.clientWidth,
      dockOverlapsCard: dockRect.bottom > cardRect.top && dockRect.top < cardRect.bottom,
      cardInsideFrame: cardRect.left >= frameRect.left && cardRect.right <= frameRect.right,
      cardVisible: cardRect.top >= screenRect.top && cardRect.top < screenRect.bottom,
      dockPosition: getComputedStyle(dock).position
    };
  });

  await browser.close();

  if (result.bodyOverflow || result.screenOverflow || !result.cardInsideFrame || !result.cardVisible) {
    console.error(JSON.stringify(result, null, 2));
    process.exit(1);
  }

  console.log(JSON.stringify(result, null, 2));
})();
