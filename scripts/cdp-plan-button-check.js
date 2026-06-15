const http = require("http");

function requestJson(options, body) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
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
    if (body) req.write(body);
    req.end();
  });
}

async function main() {
  const pages = await requestJson({ hostname: "127.0.0.1", port: 9223, path: "/json" });
  const page = pages.find((item) => item.url === "http://localhost:5188/prototype/");
  if (!page) throw new Error("Prototype page is not open in CDP browser.");

  const WebSocket = global.WebSocket || require("node:ws");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
    }
  };
  await new Promise((resolve) => (ws.onopen = resolve));
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const callId = ++id;
      pending.set(callId, { resolve, reject });
      ws.send(JSON.stringify({ id: callId, method, params }));
    });

  await send("Runtime.enable");
  const expression = `
    (async () => {
      const click = (selector) => {
        const element = document.querySelector(selector);
        if (!element) throw new Error("missing " + selector);
        element.click();
      };
      const text = (selector) => document.querySelector(selector)?.textContent || "";
      for (let i = 0; i < 40; i += 1) {
        const button = document.querySelector('#plan-form .primary-button');
        if (button && !button.disabled) break;
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      click('#plan-form .primary-button');
      await new Promise((resolve) => setTimeout(resolve, 100));
      const before = text('#plan-summary .plan-card:nth-child(2) h3');
      click('[data-replace-plan]');
      await new Promise((resolve) => setTimeout(resolve, 100));
      const afterReplace = text('#plan-summary .plan-card:nth-child(2) h3');
      const countBefore = document.querySelectorAll('#plan-summary .plan-card').length;
      click('[data-remove-plan]');
      await new Promise((resolve) => setTimeout(resolve, 100));
      const countAfter = document.querySelectorAll('#plan-summary .plan-card').length;
      click('#edit-plan');
      await new Promise((resolve) => setTimeout(resolve, 100));
      return {
        before,
        afterReplace,
        countBefore,
        countAfter,
        reviewHidden: document.querySelector('#review-panel').hidden
      };
    })()
  `;
  const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  console.log(JSON.stringify(result.result.value, null, 2));
  ws.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
