# Product Flow Evolution Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rework the prototype so equipment availability is a long-term user environment profile, while the plan page focuses on today’s training decision and records remain plan-level.

**Architecture:** Keep the prototype framework-free, but separate the product model into user profile, gym equipment profile, today plan state, recommendation rules, and rendering. Preserve localStorage for prototype persistence and keep field names close to the future mini-program data model.

**Tech Stack:** HTML, CSS, vanilla JavaScript, localStorage, CSV-loaded exercise library, PowerShell validation scripts.

---

## File Structure

- Modify: `prototype/index.html` for profile and plan page structure.
- Modify: `prototype/app.js` for state model, gym equipment profile, recommendation filtering, today date helpers, and event handling.
- Modify: `prototype/styles.css` for simplified plan page, equipment profile selectors, folded manual log, and action library visual cleanup.
- Modify: `docs/01_需求文档.md` after implementation details are confirmed.
- Modify: `docs/03_开发文档.md` to document new data fields and state machine.
- Modify: `docs/04_原型说明.md` to document the validated prototype flow.
- Modify: `docs/05_移动端适配检查.md` with new acceptance checks.
- Modify: `scripts/check-prototype-flow.ps1` to check no action-level completion, no hardcoded today date in production flow, and action library CSV count.

## Task 1: Add Today Date Helper

**Files:**
- Modify: `prototype/app.js`
- Modify: `scripts/check-prototype-flow.ps1`

- [ ] **Step 1: Add failing validation for hardcoded production today**

Add this check to `scripts/check-prototype-flow.ps1`:

```powershell
if ($app -match "toDateKey\(new Date\(2026,\s*4,\s*13\)\)") {
  throw "Prototype flow check failed: production today must use getTodayKey(), not the demo date."
}
```

- [ ] **Step 2: Run validation and confirm failure**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/check-prototype-flow.ps1
```

Expected: failure mentioning `getTodayKey()`.

- [ ] **Step 3: Add date helpers in `prototype/app.js`**

Add near `toDateKey`:

```javascript
function getToday() {
  return new Date();
}

function getTodayKey() {
  return toDateKey(getToday());
}
```

- [ ] **Step 4: Replace production today usages**

Replace today plan, delete, execution, completion, initial calendar selection, and log date initialization with `getToday()` or `getTodayKey()`. Keep seeded history data as fixed demo dates.

- [ ] **Step 5: Verify**

Run:

```powershell
node --check prototype/app.js
powershell -ExecutionPolicy Bypass -File scripts/check-prototype-flow.ps1
```

Expected: both pass.

## Task 2: Add “我的健身房” Equipment Profile

**Files:**
- Modify: `prototype/index.html`
- Modify: `prototype/app.js`
- Modify: `prototype/styles.css`
- Modify: `docs/03_开发文档.md`

- [ ] **Step 1: Add data model helpers**

Add localStorage helpers in `prototype/app.js`:

```javascript
function getGymProfile() {
  try {
    return JSON.parse(localStorage.getItem("lixun_gym_profile") || "null");
  } catch {
    return null;
  }
}

function saveGymProfile(profile) {
  localStorage.setItem("lixun_gym_profile", JSON.stringify(profile));
  state.gymProfile = profile;
}
```

- [ ] **Step 2: Extend state**

Add:

```javascript
gymProfile: null,
todayEquipmentPreference: "any",
```

- [ ] **Step 3: Add profile UI**

In the profile screen, add a section after body profile:

```html
<section class="gym-panel">
  <div class="section-head">
    <div>
      <p class="label">我的健身房</p>
      <h2>可用器械</h2>
    </div>
  </div>
  <p class="plan-note">这里记录你健身房长期有的器械，后续推荐和动作库默认按这些器械过滤。</p>
  <div class="equipment-list" id="gym-equipment-choices"></div>
  <button class="primary-button" type="button" id="save-gym-profile">保存可用器械</button>
</section>
```

- [ ] **Step 4: Render multi-select equipment choices**

Create `renderGymProfile()` that renders `equipmentTypes` into `#gym-equipment-choices`, defaulting to `["pin", "machine", "dumbbell", "cable"]` when no profile exists.

- [ ] **Step 5: Wire clicks and save**

Handle `[data-gym-equipment]` clicks to toggle `state.gymProfile.availableEquipmentIds`, and `#save-gym-profile` to persist.

- [ ] **Step 6: Verify manually**

Open `http://localhost:5173/prototype/`, go to “我的”, select several equipment categories, save, refresh, confirm selections persist.

## Task 3: Move Equipment Selection Out Of Plan Page

**Files:**
- Modify: `prototype/index.html`
- Modify: `prototype/app.js`
- Modify: `prototype/styles.css`

- [ ] **Step 1: Replace plan equipment long list with today preference**

In `prototype/index.html`, replace the plan page equipment fieldset with:

```html
<fieldset>
  <legend>今日器械偏好</legend>
  <div class="preference-row" id="today-equipment-preferences">
    <button type="button" class="preference-chip active" data-equipment-preference="any">不限</button>
    <button type="button" class="preference-chip" data-equipment-preference="stable">固定/插片优先</button>
    <button type="button" class="preference-chip" data-equipment-preference="no-free-weight">避开自由重量</button>
    <button type="button" class="preference-chip" data-equipment-preference="bodyweight">只用自重</button>
  </div>
</fieldset>
```

- [ ] **Step 2: Derive candidate equipment IDs**

Add:

```javascript
function getAvailableEquipmentIds() {
  return state.gymProfile?.availableEquipmentIds?.length
    ? state.gymProfile.availableEquipmentIds
    : ["pin", "machine", "dumbbell", "cable"];
}

function getTodayEquipmentIds() {
  const available = getAvailableEquipmentIds();
  if (state.todayEquipmentPreference === "stable") return available.filter((id) => ["pin", "machine", "plate", "smith"].includes(id));
  if (state.todayEquipmentPreference === "no-free-weight") return available.filter((id) => !["barbell", "dumbbell", "kettlebell"].includes(id));
  if (state.todayEquipmentPreference === "bodyweight") return available.includes("bodyweight") ? ["bodyweight"] : available;
  return available;
}
```

- [ ] **Step 3: Update recommendation filtering**

Use `new Set(getTodayEquipmentIds())` in `getPlanCandidates`, `scoreExerciseForPlan`, replacement logic, and recommendation explanation.

- [ ] **Step 4: Remove plan equipment event dependency**

Keep old `renderChoices()` muscle rendering, but stop rendering plan page equipment cards into a removed element. Ensure no code assumes `#equipment-choices` exists.

- [ ] **Step 5: Verify**

Run:

```powershell
node --check prototype/app.js
```

Then manually confirm plan generation still works.

## Task 4: Fold Manual Log Behind Secondary Entry

**Files:**
- Modify: `prototype/index.html`
- Modify: `prototype/app.js`
- Modify: `prototype/styles.css`

- [ ] **Step 1: Wrap manual log form**

Place the existing `#log-form` inside:

```html
<details class="manual-log">
  <summary>补录一条训练</summary>
  <!-- existing form -->
</details>
```

- [ ] **Step 2: Add source field on manual logs**

In log form submit handler:

```javascript
const log = { ...Object.fromEntries(new FormData(event.currentTarget).entries()), source: "manual" };
```

- [ ] **Step 3: Add source field on planned logs**

In `completeTodayPlan`, add:

```javascript
source: "planned",
```

- [ ] **Step 4: Update selected day rendering**

Show labels “计划完成” for `source === "planned"` and “手动补录” for `source === "manual"`.

- [ ] **Step 5: Verify**

Complete a plan and confirm the records page does not visually ask the user to hand-fill each action first.

## Task 5: Extend Prototype Flow Checks

**Files:**
- Modify: `scripts/check-prototype-flow.ps1`

- [ ] **Step 1: Check action library count**

Add:

```powershell
$csvPath = Join-Path $PSScriptRoot "..\data\exercise_library_v1.csv"
$count = (Import-Csv -Path $csvPath -Encoding UTF8 | Measure-Object).Count
if ($count -lt 400) {
  throw "Prototype flow check failed: expected at least 400 exercises, found $count."
}
```

- [ ] **Step 2: Check plan-level completion remains**

Keep existing checks for `data-complete-action` absence and `data-complete-plan` presence.

- [ ] **Step 3: Run validation**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/check-prototype-flow.ps1
```

Expected: pass.

## Task 6: Documentation Sync

**Files:**
- Modify: `docs/01_需求文档.md`
- Modify: `docs/03_开发文档.md`
- Modify: `docs/04_原型说明.md`
- Modify: `docs/05_移动端适配检查.md`
- Run: `scripts/sync-agent-docs.ps1`

- [ ] **Step 1: Update docs to match implementation**

Ensure docs mention:

- “我的健身房” is the long-term equipment source.
- Plan page only has today equipment preference.
- Records page is plan-level completion.
- Manual logs are secondary.

- [ ] **Step 2: Sync agent docs**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/sync-agent-docs.ps1
```

- [ ] **Step 3: Final verification**

Run:

```powershell
node --check prototype/app.js
powershell -ExecutionPolicy Bypass -File scripts/check-prototype-flow.ps1
Invoke-WebRequest -Uri "http://localhost:5173/prototype/" -UseBasicParsing | Select-Object -ExpandProperty StatusCode
```

Expected:

- JavaScript syntax check exits 0.
- Prototype flow check passes.
- Preview URL returns `200`.
