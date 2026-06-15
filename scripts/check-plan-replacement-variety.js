const fs = require("fs");
const http = require("http");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const PORT = Number(process.env.PROTOTYPE_PORT || 5188);
const DEBUG_PORT = Number(process.env.CDP_PORT || 9232);
const URL = `http://127.0.0.1:${PORT}/prototype/`;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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
  return [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
  ]
    .filter(Boolean)
    .find((candidate) => fs.existsSync(candidate));
}

async function launchBrowser() {
  const browserPath = findBrowser();
  if (!browserPath) throw new Error("No Chrome or Edge executable found for replacement check.");
  const userDataDir = path.join(os.tmpdir(), `lixun-replacement-check-${Date.now()}`);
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
    if (await canReach(`http://127.0.0.1:${DEBUG_PORT}/json/version`)) return { browser, userDataDir };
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

async function evaluate(send, expression) {
  let lastError;
  for (let i = 0; i < 12; i += 1) {
    try {
      const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.text || "Runtime evaluation failed.");
      return result.result.value;
    } catch (error) {
      lastError = error;
      if (!/Execution context was destroyed|Cannot find context|Target closed|Inspected target navigated/i.test(String(error?.message || error))) {
        throw error;
      }
      await wait(250);
    }
  }
  throw lastError;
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

    const result = await evaluate(
      send,
      `
        (async () => {
          const click = (selector) => {
            const element = document.querySelector(selector);
            if (!element) throw new Error("missing " + selector);
            element.click();
          };
          const firstPlanName = () => document.querySelectorAll("#plan-summary .plan-card h3")[1]?.textContent?.trim() || "";
          const movementKey = (item) => {
            const normalize = (value) => String(value || "").toLowerCase().replace(/\\s+/g, "");
            const rawName = normalize(item?.name || item?.exercise || "");
            const familyName = rawName
              .replace(/慢速离心|控制离心|离心|助力|弹力带/g, "")
              .replace(/宽握|窄握|中立握|反握|正握|对握|常规/g, "")
              .replace(/单臂|双臂|单侧|双侧|交替/g, "")
              .replace(/坐姿|站姿|跪姿|仰卧|俯身/g, "")
              .replace(/哑铃|杠铃|史密斯|绳索|器械|插片|挂片|固定/g, "") || rawName;
            return [item?.muscle || "", item?.region || "", item?.pattern || "", familyName].join("|");
          };
          const planKeys = () => state.generatedPlan.map(movementKey);
          for (let i = 0; i < 40; i += 1) {
            const button = document.querySelector("#plan-form .primary-button");
            if (document.readyState === "complete" && button && !button.disabled) break;
            await new Promise((resolve) => setTimeout(resolve, 100));
          }
          click("#plan-form .primary-button");
          for (let i = 0; i < 30; i += 1) {
            if (firstPlanName()) break;
            await new Promise((resolve) => setTimeout(resolve, 100));
          }
          const normalPlanCardCount = document.querySelectorAll("#plan-summary .plan-card").length;
          const normalConfirmButton = document.querySelector("#confirm-plan");
          const normalConfirmAvailable = Boolean(normalConfirmButton && !normalConfirmButton.hidden && !normalConfirmButton.disabled);
          const normalActionCount = state.generatedPlan.length;
          const initialPlanKeys = planKeys();
          const names = [firstPlanName()];
          for (let i = 0; i < 5; i += 1) {
            click("[data-replace-plan][data-plan-index='0']");
            await new Promise((resolve) => setTimeout(resolve, 80));
            names.push(firstPlanName());
          }
          const replacedPlanKeys = planKeys();
          const beforeAddCount = state.generatedPlan.length;
          if (!document.querySelector("#review-panel [data-jump='library']")) throw new Error("Add action entry should sit beside confirm in review panel.");
          if (!document.querySelector("#plan-edit-panel")?.hidden) throw new Error("Separate plan edit panel should stay hidden.");
          click("#review-panel [data-jump='library']");
          for (let i = 0; i < 30; i += 1) {
            if (document.querySelector(".screen[data-screen='library'].active #library-list .exercise-card")) break;
            await new Promise((resolve) => setTimeout(resolve, 100));
          }
          const libraryMuscleAfterPlanJump = state.libraryMuscle;
          const libraryTitleAfterPlanJump = document.querySelector("#library-muscle-title")?.textContent || "";
          let addButton = null;
          for (const button of document.querySelectorAll("[data-add-plan]:not([disabled])")) {
            const candidate = exercises.find((item) => item.id === button.dataset.addPlan);
            if (candidate && !state.generatedPlan.some((item) => movementKey(item) === movementKey(candidate))) {
              addButton = button;
              break;
            }
          }
          if (!addButton) throw new Error("No non-duplicate add button found in visible library page.");
          const addButtonClass = addButton.className;
          addButton.click();
          await new Promise((resolve) => setTimeout(resolve, 100));
          const afterAddCount = state.generatedPlan.length;
          const screenAfterAdd = document.querySelector(".screen[data-screen='plan']")?.classList.contains("active") ? "plan" : "other";
          click("#confirm-plan");
          await new Promise((resolve) => setTimeout(resolve, 100));
          const screenAfterConfirm = document.querySelector(".screen[data-screen='log']")?.classList.contains("active") ? "log" : "other";
          const executionText = document.querySelector("#execution-list")?.textContent || "";
          const executionActionCount = document.querySelectorAll("#execution-list .execution-action").length;
          const setInputCount = document.querySelectorAll("#execution-list [data-set-field]").length;
          const setStatusCount = document.querySelectorAll("#execution-list .set-status").length;
          const firstActionButton = document.querySelector("[data-toggle-action]");
          if (firstActionButton) firstActionButton.click();
          await new Promise((resolve) => setTimeout(resolve, 80));
          const actionDoneText = document.querySelector("#execution-list .execution-action")?.textContent || "";
          for (let i = 0; i < 20; i += 1) {
            const nextButton = [...document.querySelectorAll("[data-toggle-action]:not([disabled])")].find((button) => button.textContent.includes("完成动作"));
            if (!nextButton) break;
            nextButton.click();
            await new Promise((resolve) => setTimeout(resolve, 80));
          }
          const autoCompletedText = document.querySelector("#execution-list")?.textContent || "";
          const autoCompletedStatus = getPlans().find((item) => item.date === getTodayKey())?.status || "";
          showScreen("library");
          await new Promise((resolve) => setTimeout(resolve, 100));
          let extraAfterCompleteButton = null;
          for (const button of document.querySelectorAll("[data-add-plan]:not([disabled])")) {
            const candidate = exercises.find((item) => item.id === button.dataset.addPlan);
            if (candidate && !state.generatedPlan.some((item) => movementKey(item) === movementKey(candidate))) {
              extraAfterCompleteButton = button;
              break;
            }
          }
          if (extraAfterCompleteButton) extraAfterCompleteButton.click();
          await new Promise((resolve) => setTimeout(resolve, 120));
          const planAfterExtra = getPlans().find((item) => item.date === getTodayKey());
          showScreen("plan");
          saveMembershipState({ tier: "free", freeLimit: 1, usedGenerations: 1 });
          resetPlan();
          click("#plan-form .primary-button");
          await new Promise((resolve) => setTimeout(resolve, 100));
          const quotaConfirmButton = document.querySelector("#confirm-plan");
          const quotaSummaryText = document.querySelector("#plan-summary")?.textContent || "";
          state.generatedPlan = [null];
          renderPlanReview("测试", "45");
          await new Promise((resolve) => setTimeout(resolve, 50));
          const corruptConfirmButton = document.querySelector("#confirm-plan");
          const corruptSummaryText = document.querySelector("#plan-summary")?.textContent || "";
          return {
            names,
            uniqueCount: new Set(names).size,
            planCount: normalActionCount,
            normalPlanCardCount,
            normalConfirmAvailable,
            initialPlanKeyCount: initialPlanKeys.length,
            initialUniquePlanKeyCount: new Set(initialPlanKeys).size,
            replacedPlanKeyCount: replacedPlanKeys.length,
            replacedUniquePlanKeyCount: new Set(replacedPlanKeys).size,
            beforeAddCount,
            afterAddCount,
            addButtonClass,
            libraryMuscleAfterPlanJump,
            libraryTitleAfterPlanJump,
            screenAfterAdd,
            screenAfterConfirm,
            executionActionCount,
            setInputCount,
            setStatusCount,
            executionText,
            actionDoneText,
            autoCompletedText,
            autoCompletedStatus,
            afterExtraStatus: planAfterExtra?.status || "",
            afterExtraActionCount: planAfterExtra?.actions?.length || 0,
            quotaConfirmDisabled: Boolean(quotaConfirmButton?.hidden || quotaConfirmButton?.disabled),
            quotaSummaryText,
            corruptConfirmDisabled: Boolean(corruptConfirmButton?.hidden || corruptConfirmButton?.disabled),
            corruptSummaryText
          };
        })()
      `
    );

    if (result.normalPlanCardCount < 2 || !result.normalConfirmAvailable) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error("Replacement variety check failed: generate button did not render a usable review plan.");
    }
    if (result.planCount < 6) throw new Error(`Expected a 60-minute default plan with at least 6 actions, got ${result.planCount}.`);
    if (result.initialPlanKeyCount !== result.initialUniquePlanKeyCount) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error("Replacement variety check failed: generated plan contains duplicate movement families.");
    }
    if (result.replacedPlanKeyCount !== result.replacedUniquePlanKeyCount) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error("Replacement variety check failed: replacement introduced duplicate movement families.");
    }
    if (result.afterAddCount !== result.beforeAddCount + 1) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error("Replacement variety check failed: library add flow did not add one exercise.");
    }
    if (result.libraryMuscleAfterPlanJump !== "背" || result.libraryTitleAfterPlanJump !== "背") {
      console.error(JSON.stringify(result, null, 2));
      throw new Error("Replacement variety check failed: plan add flow should open the library on today's muscle group.");
    }
    if (result.screenAfterAdd !== "plan" || !String(result.addButtonClass || "").includes("ghost-button")) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error("Replacement variety check failed: library add should be lightweight and return to plan.");
    }
    if (result.screenAfterConfirm !== "log" || result.executionActionCount !== result.afterAddCount || !result.executionText.includes("完成今日计划")) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error("Replacement variety check failed: confirming a plan should open today's execution page.");
    }
    if (!String(result.actionDoneText || "").includes("已完成")) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error("Replacement variety check failed: action-level completion should be visible.");
    }
    if (result.setInputCount !== 0 || result.setStatusCount <= 0) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error("Replacement variety check failed: set logging should only ask for completed set count, not per-set weight/reps/RPE.");
    }
    if (result.autoCompletedStatus !== "completed" || !result.autoCompletedText.includes("已完成今日训练")) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error("Replacement variety check failed: checking all sets should automatically complete today's plan.");
    }
    if (result.afterExtraStatus !== "confirmed" || result.afterExtraActionCount !== result.afterAddCount + 1) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error("Replacement variety check failed: adding an exercise after auto-completion should reopen the plan.");
    }
    if (!result.quotaConfirmDisabled || !result.quotaSummaryText.includes("订阅后继续生成")) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error("Replacement variety check failed: quota exhausted state should not show an empty confirmable plan.");
    }
    if (!result.corruptConfirmDisabled || !result.corruptSummaryText.includes("当前条件没有生成可执行计划")) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error("Replacement variety check failed: render errors should not leave an empty confirmable plan.");
    }
    if (result.uniqueCount < 4) {
      console.error(JSON.stringify(result, null, 2));
      throw new Error(`Replacement variety check failed: expected at least 4 unique names, got ${result.uniqueCount}.`);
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
