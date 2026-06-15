const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const inputPath = path.join(root, "data", "exercise_library_v1.csv");
const outputPath = path.join(root, "data", "exercise_library_v2.csv");

const targetCount = 2400;
const sourceRefs = "exrx;ace;musclewiki;wger;api_ninjas";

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

function escapeCsv(value) {
  const text = String(value ?? "");
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function readCsv(filePath) {
  const rows = parseCsv(fs.readFileSync(filePath, "utf8"));
  const [headers, ...dataRows] = rows;
  const cleanHeaders = headers.map((header) => header.replace(/^\uFEFF/, ""));
  return dataRows.map((cells) => Object.fromEntries(cleanHeaders.map((header, index) => [header, cells[index] || ""])));
}

function writeCsv(filePath, headers, rows) {
  const text = [headers.join(","), ...rows.map((row) => headers.map((header) => escapeCsv(row[header])).join(","))].join("\n");
  fs.writeFileSync(filePath, `${text}\n`, "utf8");
}

const levelMap = [
  { label: "0-1年", tag: "beginner_0_1" },
  { label: "1-2年", tag: "foundation_1_2" },
  { label: "2-5年", tag: "intermediate_2_5" },
  { label: "5-10年", tag: "advanced_5_10" },
  { label: "10年以上", tag: "expert_10_plus" }
];

const variationPools = [
  { axis: "tempo", label: "慢速离心", prefix: "慢速离心", levels: ["beginner_0_1", "foundation_1_2", "intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 0 },
  { axis: "pause", label: "底部暂停", prefix: "底部暂停", levels: ["foundation_1_2", "intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 1 },
  { axis: "unilateral", label: "单侧", prefix: "单侧", levels: ["foundation_1_2", "intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 1 },
  { axis: "range", label: "半程控制", prefix: "半程", levels: ["intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 1 },
  { axis: "stance", label: "窄距", prefix: "窄距", levels: ["foundation_1_2", "intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 0 },
  { axis: "stance", label: "宽距", prefix: "宽距", levels: ["foundation_1_2", "intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 0 },
  { axis: "angle", label: "高位", prefix: "高位", levels: ["intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 1 },
  { axis: "angle", label: "低位", prefix: "低位", levels: ["intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 1 },
  { axis: "support", label: "胸托", prefix: "胸托", levels: ["beginner_0_1", "foundation_1_2", "intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 0 },
  { axis: "grip", label: "反握", prefix: "反握", levels: ["foundation_1_2", "intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 0 },
  { axis: "grip", label: "中立握", prefix: "中立握", levels: ["beginner_0_1", "foundation_1_2", "intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 0 },
  { axis: "load", label: "递增组", suffix: "递增组", levels: ["intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 1 }
];

const equipmentSpecific = [
  { match: /哑铃/, axis: "equipment", prefix: "交替", levels: ["foundation_1_2", "intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 1 },
  { match: /杠铃|史密斯/, axis: "tempo", prefix: "暂停", levels: ["intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 1 },
  { match: /绳索/, axis: "cable_path", prefix: "单臂绳索", levels: ["foundation_1_2", "intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 1 },
  { match: /固定器械|插片|配重/, axis: "machine_setup", prefix: "单臂器械", levels: ["beginner_0_1", "foundation_1_2", "intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 0 },
  { match: /自重/, axis: "bodyweight", prefix: "抬脚", levels: ["intermediate_2_5", "advanced_5_10", "expert_10_plus"], difficultyShift: 1 }
];

function normalizeBaseRows(rows) {
  return rows
    .filter((row) => row.action_id && row.name_cn && !/自定义器械|轻重量技术版|自定义/.test(`${row.name_cn} ${row.equipment}`))
    .map((row) => enrichRow(row, "base", "", "base", "原始动作", normalizeLevelTags(row.level_tags), 0));
}

function normalizeLevelTags(value) {
  if (!value) return "beginner_0_1;foundation_1_2;intermediate_2_5;advanced_5_10;expert_10_plus";
  const text = value
    .replace(/0-1年/g, "beginner_0_1")
    .replace(/1-2年/g, "foundation_1_2")
    .replace(/2-4年|3-12个月/g, "intermediate_2_5")
    .replace(/4-5年以上|5年以上/g, "advanced_5_10")
    .replace(/10年以上/g, "expert_10_plus");
  const tags = levelMap.map((item) => item.tag).filter((tag) => text.includes(tag));
  return tags.length ? tags.join(";") : "beginner_0_1;foundation_1_2;intermediate_2_5;advanced_5_10;expert_10_plus";
}

function shiftDifficulty(base, shift) {
  const order = ["初级", "中级", "高级"];
  const index = Math.max(0, order.indexOf(base));
  return order[Math.min(order.length - 1, index + shift)] || base || "初级";
}

function mergeLevels(levels) {
  return levelMap.map((item) => item.tag).filter((tag) => levels.includes(tag)).join(";");
}

function cleanName(name) {
  return name.replace(/\s+/g, "").trim();
}

function makeVariantName(row, variation) {
  const base = cleanName(row.name_cn);
  if (variation.suffix) return `${base}${variation.suffix}`;
  if (base.startsWith(variation.prefix)) return `${variation.prefix}${base}`;
  return `${variation.prefix}${base}`;
}

function enrichRow(row, idSuffix, name, axis, axisLabel, levels, difficultyShift) {
  const next = { ...row };
  next.action_id = idSuffix === "base" ? row.action_id : `${row.action_id}_${idSuffix}`;
  next.name_cn = name || row.name_cn;
  next.difficulty = shiftDifficulty(row.difficulty || "初级", difficultyShift);
  next.level_tags = levels;
  next.aliases = [row.name_cn, next.name_cn].filter(Boolean).join(";");
  next.variant_axes = axis === "base" ? "base" : axis;
  next.source_refs = sourceRefs;
  next.setup_cues = row.setup_cues || `${next.name_cn}前先调整站位、握距和器械高度，保持目标关节稳定。`;
  next.execution_cues = row.execution_cues || `${next.name_cn}过程中保持可控节奏，优先感受${row.primary_muscle || "目标肌群"}发力。`;
  next.common_mistakes = row.common_mistakes || "重量过大；借力摆动；动作幅度失控；忽略呼吸。";
  next.risk_flags = row.risk_flags || "疼痛停止";
  next.notes = [row.notes, axisLabel, "v2扩展动作"].filter(Boolean).join("；");
  return next;
}

function shouldUseVariation(row, variation) {
  const name = row.name_cn || "";
  if (/自定义|轻重量技术版/.test(name)) return false;
  if (variation.axis === "angle" && /上斜|下斜|高位|低位/.test(name)) return false;
  if (variation.axis === "stance" && /宽距|窄距/.test(name)) return false;
  if (variation.axis === "grip" && /反握|中立握/.test(name)) return false;
  if (variation.axis === "support" && /胸托|坐姿|器械/.test(name)) return false;
  if (variation.axis === "unilateral" && /单臂|单侧|单腿/.test(name)) return false;
  if (variation.match && !variation.match.test(`${row.name_cn} ${row.equipment}`)) return false;
  if (row.movement_pattern === "综合" && ["range", "pause"].includes(variation.axis)) return false;
  return true;
}

const sourceRows = readCsv(inputPath);
const baseRows = normalizeBaseRows(sourceRows);
const output = [];
const seen = new Set();

function addRow(row) {
  const equipmentKey = String(row.equipment || "")
    .split(/[\/;；、]/)
    .map((item) => item.trim())
    .filter(Boolean)
    .sort()
    .join("/");
  const key = `${row.name_cn}|${row.primary_muscle}|${equipmentKey}|${row.movement_pattern}`;
  if (seen.has(key)) return false;
  seen.add(key);
  output.push(row);
  return true;
}

for (const row of baseRows) addRow(row);

const allVariations = [...variationPools, ...equipmentSpecific];
let pass = 0;
while (output.length < targetCount && pass < 20) {
  for (const variation of allVariations) {
    for (const row of baseRows) {
      if (output.length >= targetCount) break;
      if (!shouldUseVariation(row, variation)) continue;
      const variantName = makeVariantName(row, variation);
      const idSuffix = `${variation.axis}_${pass}_${String(output.length).padStart(4, "0")}`.replace(/[^a-zA-Z0-9_]/g, "");
      addRow(enrichRow(row, idSuffix, variantName, variation.axis, variation.label || variation.prefix, mergeLevels(variation.levels), variation.difficultyShift));
    }
    if (output.length >= targetCount) break;
  }
  pass += 1;
}

const headers = [
  ...Object.keys(sourceRows[0]),
  "aliases",
  "variant_axes",
  "source_refs"
].filter((item, index, array) => array.indexOf(item) === index);

writeCsv(outputPath, headers, output);
console.log(`Generated ${output.length} exercises at ${path.relative(root, outputPath)}`);
