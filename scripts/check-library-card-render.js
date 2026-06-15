const fs = require("fs");
const http = require("http");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const PORT = Number(process.env.PROTOTYPE_PORT || 5188);
const DEBUG_PORT = Number(process.env.CDP_PORT || 9231);
const URL = `http://127.0.0.1:${PORT}/prototype/`;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function requestJson(url) {
  return new Promise((resolve, reject) => {
    const req = http.get(url, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try {
          resolve(JSON.parse(data));
        } catch (error) {
          reject(error);
        }
      });
    });
    req.on("error", reject);
    req.setTimeout(1000, () => req.destroy(new Error(`Timeout requesting ${url}`)));
  });
}

function canReach(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      res.resume();
      resolve(res.statusCode && res.statusCode < 500);
    });
    req.on("error", () => resolve(false));
    req.setTimeout(800, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function ensureServer() {
  if (await canReach(URL)) return null;
  const server = spawn("python", ["-m", "http.server", String(PORT)], {
    cwd: path.join(__dirname, ".."),
    stdio: "ignore",
    windowsHide: true
  });

  for (let i = 0; i < 25; i += 1) {
    await wait(200);
    if (await canReach(URL)) return server;
  }

  server.kill();
  throw new Error(`Prototype server did not start at ${URL}`);
}

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
  ].filter(Boolean);
  return candidates.find((candidate) => fs.existsSync(candidate));
}

async function launchBrowser() {
  const browserPath = findBrowser();
  if (!browserPath) throw new Error("No Chrome or Edge executable found for render check.");

  const userDataDir = path.join(os.tmpdir(), `lixun-card-render-${Date.now()}`);
  const browser = spawn(
    browserPath,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      `--remote-debugging-port=${DEBUG_PORT}`,
      `--user-data-dir=${userDataDir}`,
      "--window-size=390,844",
      URL
    ],
    { stdio: "ignore", windowsHide: true }
  );

  for (let i = 0; i < 40; i += 1) {
    await wait(250);
    if (await canReach(`http://127.0.0.1:${DEBUG_PORT}/json/version`)) {
      return { browser, userDataDir };
    }
  }

  browser.kill();
  throw new Error("Browser did not expose the Chrome DevTools Protocol.");
}

function connectWebSocket(wsUrl) {
  const WebSocket = global.WebSocket || require("node:ws");
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();

  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (!pending.has(message.id)) return;
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
  };

  const opened = new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  const send = async (method, params = {}) => {
    await opened;
    return new Promise((resolve, reject) => {
      const callId = ++id;
      pending.set(callId, { resolve, reject });
      ws.send(JSON.stringify({ id: callId, method, params }));
    });
  };

  return { ws, send };
}

function isTransientContextError(error) {
  const message = String(error?.message || error || "");
  return /Execution context was destroyed|Cannot find context|Target closed|Inspected target navigated/i.test(message);
}

async function evaluateWithRetry(send, expression, options = {}) {
  const attempts = options.attempts || 12;
  const delay = options.delay || 250;
  let lastError;

  for (let i = 0; i < attempts; i += 1) {
    try {
      const evaluated = await send("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true
      });
      if (evaluated.exceptionDetails) {
        throw new Error(evaluated.exceptionDetails.text || "Runtime evaluation failed.");
      }
      return evaluated.result.value;
    } catch (error) {
      lastError = error;
      if (!isTransientContextError(error)) throw error;
      await wait(delay);
    }
  }

  throw lastError;
}

async function waitForDocumentReady(send) {
  await evaluateWithRetry(
    send,
    `
      (async () => {
        for (let i = 0; i < 40; i += 1) {
          if (document.readyState === "complete" && document.querySelector("[data-jump='library']")) return true;
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
        throw new Error("Prototype document did not become ready.");
      })()
    `,
    { attempts: 16, delay: 200 }
  );
}

async function main() {
  const server = await ensureServer();
  const { browser, userDataDir } = await launchBrowser();
  let ws;

  try {
    const pages = await requestJson(`http://127.0.0.1:${DEBUG_PORT}/json`);
    const page = pages.find((item) => item.url.includes("/prototype/")) || pages[0];
    const connection = connectWebSocket(page.webSocketDebuggerUrl);
    ws = connection.ws;
    const { send } = connection;

    await send("Page.enable");
    await send("Runtime.enable");
    await send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true
    });
    await waitForDocumentReady(send);

    const expression = `
      (async () => {
        const click = (selector) => {
          const element = document.querySelector(selector);
          if (!element) throw new Error("missing " + selector);
          element.click();
        };
        click('[data-jump="library"]');
        for (let i = 0; i < 30; i += 1) {
          if (document.querySelector("#library-list .exercise-card")) break;
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
        const list = document.querySelector("#library-list");
        const first = document.querySelector(".exercise-card");
        const second = document.querySelectorAll(".exercise-card")[1];
        const media = first?.querySelector(".exercise-media");
        const body = first?.querySelector(".exercise-card-body");
        const footer = first?.querySelector(".exercise-card-footer");
        if (!list || !first || !media || !body || !footer) throw new Error("Library card did not render.");
        const rect = (element) => {
          const r = element.getBoundingClientRect();
          return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, width: r.width, height: r.height };
        };
        const cardRect = rect(first);
        const secondCardRect = second ? rect(second) : null;
        const mediaRect = rect(media);
        const bodyRect = rect(body);
        const footerRect = rect(footer);
        const cardStyle = getComputedStyle(first);
        const mediaStyle = getComputedStyle(media);
        return {
          cardCount: document.querySelectorAll(".exercise-card").length,
          listColumns: getComputedStyle(list).gridTemplateColumns,
          cardRows: cardStyle.gridTemplateRows,
          cardHeight: cardRect.height,
          sameRowAligned: secondCardRect ? Math.abs(secondCardRect.top - cardRect.top) < 1 && Math.abs(secondCardRect.height - cardRect.height) < 1 : true,
          mediaHeight: mediaRect.height,
          bodyHeight: bodyRect.height,
          footerHeight: footerRect.height,
          mediaWithinCard: mediaRect.top >= cardRect.top && mediaRect.bottom <= cardRect.bottom,
          bodyBelowMedia: bodyRect.top >= mediaRect.bottom - 1,
          footerBelowBody: footerRect.top >= bodyRect.bottom - 1,
          overflowHidden: cardStyle.overflow === "hidden",
          mediaCssHeight: mediaStyle.height
        };
      })()
    `;

    const result = await evaluateWithRetry(send, expression, { attempts: 12, delay: 250 });

    const failures = [];
    if (result.cardCount > 40) failures.push(`expected at most 40 cards, got ${result.cardCount}`);
    if (result.cardHeight < 240) failures.push(`card height collapsed to ${result.cardHeight}`);
    if (!result.sameRowAligned) failures.push("first row library cards are not vertically aligned");
    if (result.mediaHeight < 96) failures.push(`media height collapsed to ${result.mediaHeight}`);
    if (!result.mediaWithinCard) failures.push("media is overflowing outside card");
    if (!result.bodyBelowMedia) failures.push("body overlaps media");
    if (!result.footerBelowBody) failures.push("footer overlaps body");
    if (!result.overflowHidden) failures.push("card overflow is not hidden");

    if (failures.length) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error(`Library card render check failed: ${failures.join("; ")}`);
    }

    console.log(JSON.stringify(result, null, 2));
  } finally {
    if (ws) ws.close();
    browser.kill();
    if (server) server.kill();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (_) {
      // Windows can keep the browser profile locked briefly after process exit.
    }
  }
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
