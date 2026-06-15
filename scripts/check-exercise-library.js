const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const dataPath = path.join(root, "data", "exercise_library_v2.csv");

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];
    if (char === '"' && quoted && next === '"') {
      value += '"';
      i += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(value);
      if (row.some((cell) => cell !== "")) rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }
  if (value || row.length) {
    row.push(value);
    rows.push(row);
  }
  return rows;
}

function readCsv(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error("data/exercise_library_v2.csv is missing.");
  }
  const rows = parseCsv(fs.readFileSync(filePath, "utf8"));
  const [headers, ...dataRows] = rows;
  const cleanHeaders = headers.map((header) => header.replace(/^\uFEFF/, ""));
  return dataRows.map((cells) => Object.fromEntries(cleanHeaders.map((header, index) => [header, cells[index] || ""])));
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const rows = readCsv(dataPath);
assert(rows.length >= 2000 && rows.length <= 3000, `expected 2000-3000 exercises, found ${rows.length}`);

const requiredFields = [
  "action_id",
  "name_cn",
  "primary_muscle",
  "primary_region",
  "equipment",
  "movement_pattern",
  "difficulty",
  "level_tags",
  "default_sets",
  "default_reps",
  "setup_cues",
  "execution_cues",
  "common_mistakes",
  "risk_flags"
];

const ids = new Set();
const dedupeKeys = new Set();
const muscleCounts = new Map();
const equipmentCounts = new Map();
const equipmentChecks = [
  { name: "pin", pattern: /插片|配重|固定器械|高位下拉/ },
  { name: "plate", pattern: /挂片|杠片|杠铃|史密斯/ },
  { name: "machine", pattern: /固定器械|器械|史密斯|高位下拉/ },
  { name: "barbell", pattern: /杠铃|EZ杠|陷阱杠/ },
  { name: "dumbbell", pattern: /哑铃/ },
  { name: "cable", pattern: /绳索|高位下拉/ },
  { name: "bodyweight", pattern: /自重|徒手/ }
];

for (const row of rows) {
  for (const field of requiredFields) {
    assert(String(row[field] || "").trim(), `missing ${field} at action_id=${row.action_id}`);
  }
  assert(!ids.has(row.action_id), `duplicate action_id found: ${row.action_id}`);
  ids.add(row.action_id);
  assert(!/自定义器械|轻重量技术版|自定义/.test(`${row.name_cn} ${row.equipment} ${row.notes}`), `placeholder exercise found: ${row.action_id}`);

  const equipmentKey = row.equipment
    .split(/[\/;；、]/)
    .map((item) => item.trim())
    .filter(Boolean)
    .sort()
    .join("/");
  const dedupeKey = `${row.name_cn}|${row.primary_muscle}|${equipmentKey}|${row.movement_pattern}`;
  assert(!dedupeKeys.has(dedupeKey), `duplicate dedupe key found: ${dedupeKey}`);
  dedupeKeys.add(dedupeKey);

  muscleCounts.set(row.primary_muscle, (muscleCounts.get(row.primary_muscle) || 0) + 1);
  for (const check of equipmentChecks) {
    if (check.pattern.test(row.equipment)) equipmentCounts.set(check.name, (equipmentCounts.get(check.name) || 0) + 1);
  }
}

for (const [muscle, count] of muscleCounts) {
  assert(count >= 80, `muscle group ${muscle} has only ${count} exercises`);
}
for (const check of equipmentChecks) {
  const count = equipmentCounts.get(check.name) || 0;
  assert(count >= 120, `equipment ${check.name} has only ${count} exercises`);
}

console.log(`Exercise library check passed: ${rows.length} exercises.`);
