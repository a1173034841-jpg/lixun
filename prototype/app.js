const muscles = ["胸", "背", "肩", "腿", "臀", "手臂", "核心", "全身"];
const APP_BUILD = "20260614-ia-bodytype";

const muscleIcons = {
  全部: "全",
  胸: "胸",
  背: "背",
  肩: "肩",
  腿: "腿",
  臀: "臀",
  手臂: "臂",
  核心: "核",
  全身: "身"
};

const equipmentTypes = [
  { id: "pin", name: "插片器械", note: "配重片选择重量，新手最稳" },
  { id: "plate", name: "挂片器械", note: "手动挂杠铃片，轨迹固定但负重更重" },
  { id: "machine", name: "固定轨迹器械", note: "轨迹固定，适合学习发力" },
  { id: "smith", name: "史密斯机", note: "杠铃轨迹固定，适合学习推蹲类动作" },
  { id: "barbell", name: "杠铃", note: "自由重量，适合复合动作" },
  { id: "dumbbell", name: "哑铃", note: "自由重量，活动范围更大" },
  { id: "cable", name: "绳索", note: "阻力连续，适合孤立和控制" },
  { id: "bodyweight", name: "自重", note: "不依赖器械，适合入门和补充" },
  { id: "kettlebell", name: "壶铃", note: "适合摆动、提拉和体能训练" },
  { id: "band", name: "弹力带", note: "适合激活、小肌群和居家训练" },
  { id: "medicine_ball", name: "药球", note: "适合核心、爆发和协调训练" },
  { id: "bench", name: "训练凳", note: "常配合哑铃、杠铃和自重动作" },
  { id: "cardio", name: "有氧器械", note: "跑步机、椭圆机、单车等热身设备" },
  { id: "small", name: "小器械", note: "瑜伽垫、泡沫轴、TRX 等辅助工具" }
];

let exercises = [
  {
    id: "pin_chest_press",
    name: "插片坐姿推胸",
    muscle: "胸",
    region: "胸整体",
    equipmentId: "pin",
    equipment: "插片器械",
    difficulty: "初级",
    goal: "新手入门",
    sets: 3,
    reps: "10-12",
    rest: 75,
    rpe: "7",
    setup: "调整座椅高度，让把手与胸中部齐平，肩胛轻微后收。",
    execution: "向前推至手臂接近伸直，慢速回到起点，保持胸部主动发力。",
    mistakes: "耸肩、手腕后折、重量过大导致回程失控。",
    risk: "肩不适慎用"
  },
  {
    id: "plate_chest_press",
    name: "挂片推胸机",
    muscle: "胸",
    region: "胸整体",
    equipmentId: "plate",
    equipment: "挂片器械",
    difficulty: "中级",
    goal: "增肌",
    sets: 4,
    reps: "8-10",
    rest: 90,
    rpe: "8",
    setup: "两侧挂片重量一致，背部贴紧靠垫，脚掌踩实。",
    execution: "稳定推起，顶端不要锁死肘关节，下放时控制离心。",
    mistakes: "左右重量不一致、下放过深、肘部外展过大。",
    risk: "肩肘不适慎用"
  },
  {
    id: "barbell_incline_press",
    name: "上斜杠铃卧推",
    muscle: "胸",
    region: "上胸",
    equipmentId: "barbell",
    equipment: "杠铃",
    difficulty: "中级",
    goal: "增肌",
    sets: 4,
    reps: "6-10",
    rest: 120,
    rpe: "8",
    setup: "凳子上斜 20-35 度，肩胛稳定，杠铃位于上胸正上方。",
    execution: "控制下放到上胸附近，推起时保持杠铃路径稳定。",
    mistakes: "腰部过度反弓、肩前侧疼痛仍继续、下放失控。",
    risk: "肩不适慎用"
  },
  {
    id: "pin_lat_pulldown",
    name: "插片高位下拉",
    muscle: "背",
    region: "背阔肌",
    equipmentId: "pin",
    equipment: "插片器械",
    difficulty: "初级",
    goal: "新手入门",
    sets: 3,
    reps: "10-12",
    rest: 75,
    rpe: "7",
    setup: "大腿固定，胸口微微上提，握距略宽于肩。",
    execution: "先下沉肩胛，再把把手拉向锁骨上方，慢速还原。",
    mistakes: "身体后仰过多、只用手臂硬拉、耸肩。",
    risk: "肩不适慎用"
  },
  {
    id: "plate_row",
    name: "挂片划船机",
    muscle: "背",
    region: "中背",
    equipmentId: "plate",
    equipment: "挂片器械",
    difficulty: "中级",
    goal: "增肌",
    sets: 4,
    reps: "8-12",
    rest: 90,
    rpe: "8",
    setup: "胸垫高度合适，胸部贴住垫面，手臂自然伸展。",
    execution: "肩胛向后收，再把把手拉向身体两侧。",
    mistakes: "身体离开胸垫、耸肩、回程过快。",
    risk: "腰背不适慎用"
  },
  {
    id: "cable_row",
    name: "坐姿绳索划船",
    muscle: "背",
    region: "中背",
    equipmentId: "cable",
    equipment: "绳索",
    difficulty: "初级",
    goal: "增肌",
    sets: 3,
    reps: "10-12",
    rest: 75,
    rpe: "7",
    setup: "脊柱中立，膝盖微屈，手臂向前自然伸展。",
    execution: "把手拉向腹部，感受肩胛后收，再慢速还原。",
    mistakes: "腰部大幅摆动、用惯性拉、肩膀耸起。",
    risk: "腰不适慎用"
  },
  {
    id: "dumbbell_lateral_raise",
    name: "哑铃侧平举",
    muscle: "肩",
    region: "中束",
    equipmentId: "dumbbell",
    equipment: "哑铃",
    difficulty: "初级",
    goal: "塑形",
    sets: 4,
    reps: "12-15",
    rest: 60,
    rpe: "7-8",
    setup: "身体直立，手肘微屈，哑铃位于身体两侧。",
    execution: "向两侧抬到肩高附近，慢速下放。",
    mistakes: "借力摆动、耸肩、重量过大。",
    risk: "肩峰撞击风险"
  },
  {
    id: "pin_leg_press",
    name: "插片腿举",
    muscle: "腿",
    region: "股四头肌",
    equipmentId: "pin",
    equipment: "插片器械",
    difficulty: "初级",
    goal: "增肌",
    sets: 4,
    reps: "10-12",
    rest: 90,
    rpe: "7-8",
    setup: "背部贴紧靠垫，脚掌放在踏板中部。",
    execution: "屈膝下放到可控范围，再用腿部推回。",
    mistakes: "膝盖内扣、臀部离垫、顶端锁死膝盖。",
    risk: "膝不适慎用"
  },
  {
    id: "barbell_hip_thrust",
    name: "杠铃臀推",
    muscle: "臀",
    region: "臀大肌",
    equipmentId: "barbell",
    equipment: "杠铃",
    difficulty: "中级",
    goal: "塑形",
    sets: 4,
    reps: "8-12",
    rest: 90,
    rpe: "8",
    setup: "上背靠凳，杠铃置于髋部，双脚踩稳。",
    execution: "收紧核心，髋部向上推到躯干接近水平。",
    mistakes: "腰椎代偿、脚距不稳、顶端没有控制。",
    risk: "腰不适慎用"
  },
  {
    id: "cable_pushdown",
    name: "绳索下压",
    muscle: "手臂",
    region: "三头",
    equipmentId: "cable",
    equipment: "绳索",
    difficulty: "初级",
    goal: "增肌",
    sets: 3,
    reps: "12-15",
    rest: 60,
    rpe: "7",
    setup: "肘部夹紧身体两侧，身体微微前倾。",
    execution: "向下伸肘到手臂接近伸直，慢速回到起点。",
    mistakes: "肘部前后晃动、身体借力、手腕过度弯曲。",
    risk: "肘不适慎用"
  },
  {
    id: "bodyweight_plank",
    name: "平板支撑",
    muscle: "核心",
    region: "核心稳定",
    equipmentId: "bodyweight",
    equipment: "自重",
    difficulty: "初级",
    goal: "新手入门",
    sets: 3,
    reps: "30-45 秒",
    rest: 45,
    rpe: "6-7",
    setup: "肘部在肩下方，脚尖踩地，身体成直线。",
    execution: "保持呼吸和骨盆稳定，不塌腰不撅臀。",
    mistakes: "屏气、腰部下塌、肩部耸起。",
    risk: "腰不适慎用"
  }
];

const state = {
  selectedMuscle: "背",
  libraryMuscle: "全部",
  libraryEquipment: "全部",
  librarySearchQuery: "",
  libraryPage: 1,
  libraryPageSize: 40,
  libraryCacheKey: "",
  libraryCacheItems: [],
  exerciseIndexes: null,
  generatedPlan: [],
  replacementHistory: {},
  planConfirmed: false,
  detailFrom: "plan",
  selectedExercise: null,
  calendarDate: getToday(),
  selectedDate: getTodayKey(),
  userSession: null,
  onboardingState: null,
  membershipState: null,
  bodyProfile: null,
  bodyReports: [],
  editingBodyReportId: null,
  gymProfile: null,
  dietLogs: [],
  editingDietLogId: null,
  pendingConfirm: null,
  activePortal: null,
  todayEquipmentPreference: "any",
  exerciseLibraryReady: false,
  demo3d: null,
  aiOrbit: null
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function normalizeSearchText(value) {
  return String(value || "").toLowerCase().replace(/\s+/g, "");
}

function debounce(fn, delay = 200) {
  let timer = null;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), delay);
  };
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function closeInlineConfirm() {
  state.pendingConfirm = null;
  const layer = $("#inline-confirm-layer");
  if (layer) layer.remove();
}

function showInlineConfirm(options = {}) {
  state.pendingConfirm = {
    title: options.title || "确认操作",
    message: options.message || "这个操作完成后无法直接恢复。",
    confirmText: options.confirmText || "确认",
    cancelText: options.cancelText || "取消",
    action: options.action
  };
  let layer = $("#inline-confirm-layer");
  if (!layer) {
    layer = document.createElement("section");
    layer.id = "inline-confirm-layer";
    layer.className = "inline-confirm-layer";
    document.body.append(layer);
  }
  layer.innerHTML = `
    <div class="inline-confirm-scrim" data-close-confirm></div>
    <article class="inline-confirm-card" role="dialog" aria-modal="true" aria-labelledby="inline-confirm-title">
      <p class="label">需要确认</p>
      <h3 id="inline-confirm-title">${escapeHtml(state.pendingConfirm.title)}</h3>
      <p>${escapeHtml(state.pendingConfirm.message)}</p>
      <div class="inline-confirm-actions">
        <button class="ghost-button" type="button" data-close-confirm>${escapeHtml(state.pendingConfirm.cancelText)}</button>
        <button class="ghost-button danger" type="button" data-confirm-action>${escapeHtml(state.pendingConfirm.confirmText)}</button>
      </div>
    </article>
  `;
  window.setTimeout(() => layer.classList.add("active"), 0);
}

function runInlineConfirmAction() {
  const action = state.pendingConfirm?.action;
  closeInlineConfirm();
  if (typeof action === "function") action();
}

function getDefaultUserSession(options = {}) {
  const now = new Date().toISOString();
  return {
    provider: "wechat_mock",
    nickname: "微信用户",
    avatarUrl: "",
    openid: options.openid || `mock_openid_${Date.now()}`,
    phoneBound: Boolean(options.phoneBound),
    cloudSynced: true,
    loggedInAt: now,
    updatedAt: now
  };
}

function getGuestUserSession() {
  return {
    provider: "guest",
    nickname: "微信登录",
    phoneBound: false,
    cloudSynced: false
  };
}

function getUserSession() {
  try {
    const saved = JSON.parse(localStorage.getItem("lixun_user_session") || "null");
    if (saved?.provider) return saved;
  } catch {
    // Fall through to local prototype session.
  }
  return getGuestUserSession();
}

function saveUserSession(session) {
  state.userSession = session;
  localStorage.setItem("lixun_user_session", JSON.stringify(session));
}

function isWechatLoggedIn(session = state.userSession) {
  return Boolean(session && session.provider !== "guest");
}

function getOnboardingState() {
  try {
    return JSON.parse(localStorage.getItem("lixun_onboarding_state") || "{}");
  } catch {
    return {};
  }
}

function saveOnboardingState(nextState) {
  const stateValue = { ...getOnboardingState(), ...nextState };
  localStorage.setItem("lixun_onboarding_state", JSON.stringify(stateValue));
  state.onboardingState = stateValue;
  return stateValue;
}

function getMembershipState() {
  try {
    const saved = JSON.parse(localStorage.getItem("lixun_membership_state") || "null");
    if (saved?.tier) return saved;
  } catch {
    // Fall through to default free state.
  }
  const membership = {
    tier: "free",
    freeLimit: 5,
    usedGenerations: 0,
    monthlyPrice: "9.9",
    startedAt: new Date().toISOString()
  };
  localStorage.setItem("lixun_membership_state", JSON.stringify(membership));
  return membership;
}

function saveMembershipState(nextState) {
  const membership = { ...getMembershipState(), ...nextState };
  localStorage.setItem("lixun_membership_state", JSON.stringify(membership));
  state.membershipState = membership;
  return membership;
}

function remainingGenerations(membership = state.membershipState || getMembershipState()) {
  if (membership.tier === "member") return Infinity;
  return Math.max(0, Number(membership.freeLimit || 5) - Number(membership.usedGenerations || 0));
}

function canGeneratePlan(membership = state.membershipState || getMembershipState()) {
  return membership.tier === "member" || remainingGenerations(membership) > 0;
}

function consumePlanGeneration() {
  const membership = state.membershipState || getMembershipState();
  if (membership.tier === "member") return true;
  if (remainingGenerations(membership) <= 0) return false;
  saveMembershipState({ usedGenerations: Number(membership.usedGenerations || 0) + 1 });
  return true;
}

function recordPrototypeIssue(scope, error, context = {}) {
  const entry = {
    at: new Date().toISOString(),
    build: APP_BUILD,
    scope,
    message: error?.message || String(error || "Unknown error"),
    context
  };
  try {
    const logs = JSON.parse(localStorage.getItem("lixun_debug_logs") || "[]");
    localStorage.setItem("lixun_debug_logs", JSON.stringify([entry, ...logs].slice(0, 20)));
  } catch {
    localStorage.setItem("lixun_debug_logs", JSON.stringify([entry]));
  }
  if (window.console?.error) console.error("[力训]", scope, entry);
}

function skipProfileOnboarding() {
  saveOnboardingState({ profileSkipped: true, skippedAt: new Date().toISOString() });
  renderAccountPanel();
  renderDailyRecommendation();
}

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getToday() {
  return new Date();
}

function getTodayKey() {
  return toDateKey(getToday());
}

function dateFromKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatMonthKey(key) {
  const [year, month] = key.split("-");
  return `${year} 年 ${Number(month)} 月`;
}

function formatDateShort(date) {
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

function seedLogsIfNeeded() {
  if (localStorage.getItem("lixun_logs")) return;
  saveLogs([
    { date: "2026-05-13", planId: "seed_plan_2026-05-13", source: "planned", muscle: "背", exercise: "插片高位下拉", weight: "35", sets: "3", reps: "10-12", rpe: "7" },
    { date: "2026-05-13", planId: "seed_plan_2026-05-13", source: "planned", muscle: "背", exercise: "坐姿绳索划船", weight: "30", sets: "3", reps: "10-12", rpe: "7" },
    { date: "2026-05-11", planId: "seed_plan_2026-05-11", source: "planned", muscle: "腿", exercise: "插片腿举", weight: "80", sets: "4", reps: "10", rpe: "8" },
    { date: "2026-05-09", planId: "seed_plan_2026-05-09", source: "planned", muscle: "胸", exercise: "插片坐姿推胸", weight: "40", sets: "3", reps: "12", rpe: "7" },
    { date: "2026-05-06", planId: "seed_plan_2026-05-06", source: "planned", muscle: "肩", exercise: "哑铃侧平举", weight: "8", sets: "4", reps: "15", rpe: "8" },
    { date: "2026-04-29", planId: "seed_plan_2026-04-29", source: "planned", muscle: "核心", exercise: "平板支撑", weight: "0", sets: "3", reps: "45 秒", rpe: "7" }
  ]);
}

function seedPlansIfNeeded() {
  if (localStorage.getItem("lixun_plans")) return;
  savePlans(getSeedPlans());
}

function getSeedPlans() {
  return [
    createSeedPlan("2026-05-13", "背", "增肌", "45", [
      { id: "pin_lat_pulldown", name: "插片高位下拉", muscle: "背", weight: "35kg", sets: "3", reps: "10-12", rpe: "7" },
      { id: "cable_row", name: "坐姿绳索划船", muscle: "背", weight: "30kg", sets: "3", reps: "10-12", rpe: "7" }
    ]),
    createSeedPlan("2026-05-11", "腿", "增肌", "45", [
      { id: "pin_leg_press", name: "插片腿举", muscle: "腿", weight: "80kg", sets: "4", reps: "10", rpe: "8" }
    ]),
    createSeedPlan("2026-05-09", "胸", "增肌", "30", [
      { id: "pin_chest_press", name: "插片坐姿推胸", muscle: "胸", weight: "40kg", sets: "3", reps: "12", rpe: "7" }
    ]),
    createSeedPlan("2026-05-06", "肩", "塑形", "30", [
      { id: "dumbbell_lateral_raise", name: "哑铃侧平举", muscle: "肩", weight: "8kg", sets: "4", reps: "15", rpe: "8" }
    ]),
    createSeedPlan("2026-04-29", "核心", "新手入门", "30", [
      { id: "bodyweight_plank", name: "平板支撑", muscle: "核心", weight: "自重", sets: "3", reps: "45 秒", rpe: "7" }
    ])
  ];
}

function createSeedPlan(date, muscle, goal, duration, actions) {
  return {
    id: `seed_plan_${date}`,
    date,
    muscle,
    equipment: "历史计划",
    equipmentIds: [],
    goal,
    duration,
    status: "completed",
    createdAt: `${date}T10:00:00.000Z`,
    completedAt: `${date}T11:00:00.000Z`,
    actions: actions.map((action, index) => ({
      order: index + 1,
      region: action.muscle,
      equipment: "历史记录",
      rest: 90,
      ...action
    }))
  };
}

function getBodyProfile() {
  try {
    return JSON.parse(localStorage.getItem("lixun_body_profile") || "null");
  } catch {
    return null;
  }
}

function saveBodyProfile(profile) {
  const normalized = { ...profile, nickname: profile.nickname || "力训用户", experience: getTrainingLevel(profile) };
  localStorage.setItem("lixun_body_profile", JSON.stringify(normalized));
  state.bodyProfile = normalized;
  saveOnboardingState({ profileSkipped: false, completedAt: new Date().toISOString() });
}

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

function getAvailableEquipmentIds() {
  return state.gymProfile?.availableEquipmentIds?.length
    ? state.gymProfile.availableEquipmentIds
    : ["pin", "machine", "dumbbell", "cable"];
}

function getEquipmentName(id) {
  return equipmentTypes.find((item) => item.id === id)?.name || id || "未记录器械";
}

function getExerciseEquipmentNames(action) {
  const libraryItem = exercises.find((item) => item.id === action.id || item.name === action.name || item.name === action.exercise);
  const ids = action.equipmentIds || libraryItem?.equipmentIds || (libraryItem?.equipmentId ? [libraryItem.equipmentId] : []);
  if (ids.length) return ids.map(getEquipmentName).filter(Boolean);
  const label = action.equipment || libraryItem?.equipment || "";
  return label && !["历史记录", "补充动作"].includes(label) ? [label] : [];
}

function getDietLogs() {
  try {
    return JSON.parse(localStorage.getItem("lixun_diet_logs") || "[]").map((log, index) => ({
      ...log,
      id: log.id || `diet_${log.date || "unknown"}_${log.meal || "meal"}_${log.createdAt || index}`
    }));
  } catch {
    return [];
  }
}

function saveDietLogs(logs) {
  const normalized = logs
    .filter((log) => log.date && log.meal && log.content)
    .map((log) => ({
      ...log,
      calories: log.calories || "0",
      protein: log.protein || "0",
      carbs: log.carbs || "0",
      fat: log.fat || "0",
      water: log.water || "0",
      note: log.note || ""
    }))
    .slice(0, 120);
  localStorage.setItem("lixun_diet_logs", JSON.stringify(normalized));
  state.dietLogs = normalized;
}

function getDietLogById(id) {
  return getDietLogs().find((log) => log.id === id) || null;
}

function resetDietLogForm() {
  const form = $("#diet-log-form");
  if (!form) return;
  state.editingDietLogId = null;
  form.reset();
  const date = form.querySelector('[name="date"]');
  if (date) date.value = getTodayKey();
  const button = form.querySelector('button[type="submit"]');
  if (button) button.textContent = "保存饮食记录";
}

function fillDietLogForm(id) {
  const log = getDietLogById(id);
  const form = $("#diet-log-form");
  if (!log || !form) return;
  state.editingDietLogId = id;
  ["date", "meal", "content", "calories", "protein", "carbs", "fat", "water", "note"].forEach((name) => {
    const field = form.querySelector(`[name="${name}"]`);
    if (field) field.value = log[name] || "";
  });
  const button = form.querySelector('button[type="submit"]');
  if (button) button.textContent = "保存修改";
  const panel = $("#diet-log-panel");
  if (panel) panel.open = true;
  form.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function deleteDietLog(id) {
  const log = getDietLogById(id);
  if (!log) return;
  showInlineConfirm({
    title: "删除饮食记录",
    message: `${log.date} · ${log.meal} · ${log.content}`,
    confirmText: "删除",
    action: () => {
      saveDietLogs(getDietLogs().filter((item) => item.id !== id));
      if (state.editingDietLogId === id) resetDietLogForm();
      renderProfile();
    }
  });
}

function getBodyReports() {
  try {
    return JSON.parse(localStorage.getItem("lixun_body_reports") || "[]").map((report, index) => ({
      ...report,
      id: report.id || `body_report_${report.date || "unknown"}_${report.createdAt || index}`
    }));
  } catch {
    return [];
  }
}

function saveBodyReports(reports) {
  const normalized = reports
    .filter((report) => report.date)
    .map((report) => ({
      ...report,
      weight: report.weight || "",
      waist: report.waist || "",
      bodyFatRate: report.bodyFatRate || "",
      muscleMass: report.muscleMass || "",
      visceralFat: report.visceralFat || "",
      bodyScore: report.bodyScore || "",
      note: report.note || ""
    }))
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, 80);
  localStorage.setItem("lixun_body_reports", JSON.stringify(normalized));
  state.bodyReports = normalized;
}

function getBodyReportById(id) {
  return getBodyReports().find((report) => report.id === id) || null;
}

function resetBodyReportForm() {
  const form = $("#body-report-form");
  if (!form) return;
  state.editingBodyReportId = null;
  form.reset();
  const date = form.querySelector('[name="date"]');
  if (date) date.value = getTodayKey();
  const button = form.querySelector('button[type="submit"]');
  if (button) button.textContent = "保存体测报告";
}

function fillBodyReportForm(id) {
  const report = getBodyReportById(id);
  const form = $("#body-report-form");
  if (!report || !form) return;
  state.editingBodyReportId = id;
  ["date", "weight", "waist", "bodyFatRate", "muscleMass", "visceralFat", "bodyScore", "note"].forEach((name) => {
    const field = form.querySelector(`[name="${name}"]`);
    if (field) field.value = report[name] || "";
  });
  const button = form.querySelector('button[type="submit"]');
  if (button) button.textContent = "保存修改";
  const panel = $("#body-records-panel");
  if (panel) panel.open = true;
  form.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function deleteBodyReport(id) {
  const report = getBodyReportById(id);
  if (!report) return;
  showInlineConfirm({
    title: "删除体测报告",
    message: `${report.date} · ${report.bodyScore || "--"} 分 · ${report.weight || "--"}kg`,
    confirmText: "删除",
    action: () => {
      saveBodyReports(getBodyReports().filter((item) => item.id !== id));
      if (state.editingBodyReportId === id) resetBodyReportForm();
      renderProfile();
      renderDailyRecommendation();
    }
  });
}

function getExecutionDraft(planId) {
  try {
    const drafts = JSON.parse(localStorage.getItem("lixun_execution_drafts") || "{}");
    return drafts[planId] || {};
  } catch {
    return {};
  }
}

function saveExecutionDraft(planId, draft) {
  let drafts = {};
  try {
    drafts = JSON.parse(localStorage.getItem("lixun_execution_drafts") || "{}");
  } catch {
    drafts = {};
  }
  drafts[planId] = draft;
  localStorage.setItem("lixun_execution_drafts", JSON.stringify(drafts));
}

function deleteExecutionDraft(planId) {
  if (!planId) return;
  let drafts = {};
  try {
    drafts = JSON.parse(localStorage.getItem("lixun_execution_drafts") || "{}");
  } catch {
    drafts = {};
  }
  delete drafts[planId];
  localStorage.setItem("lixun_execution_drafts", JSON.stringify(drafts));
}

function getTodayEquipmentIds() {
  const available = getAvailableEquipmentIds();
  if (state.todayEquipmentPreference === "stable") {
    const stable = available.filter((id) => ["pin", "machine", "plate", "smith"].includes(id));
    return stable.length ? stable : available;
  }
  if (state.todayEquipmentPreference === "no-free-weight") {
    const filtered = available.filter((id) => !["barbell", "dumbbell", "kettlebell"].includes(id));
    return filtered.length ? filtered : available;
  }
  if (state.todayEquipmentPreference === "bodyweight") {
    return available.includes("bodyweight") ? ["bodyweight"] : available;
  }
  return available;
}

function exerciseSupportsEquipment(item, equipmentId) {
  return (item.equipmentIds || [item.equipmentId]).includes(equipmentId);
}

function exerciseSupportsAnyEquipment(item, equipmentIds) {
  return equipmentIds.some((id) => exerciseSupportsEquipment(item, id));
}

function getTrainingLevel(profile = state.bodyProfile) {
  const value = profile?.experience || "beginner_0_1";
  const legacyMap = {
    "刚开始": "beginner_0_1",
    "1-3个月": "beginner_0_1",
    "3-12个月": "beginner_0_1",
    "0-1年": "beginner_0_1",
    "1-2年": "foundation_1_2",
    "2-5年": "intermediate_2_5",
    "5-10年": "advanced_5_10",
    "10年以上": "expert_10_plus"
  };
  return legacyMap[value] || value;
}

function getTrainingLevelLabel(level = getTrainingLevel()) {
  const labels = {
    beginner_0_1: "0-1 年",
    foundation_1_2: "1-2 年",
    intermediate_2_5: "2-5 年",
    advanced_5_10: "5-10 年",
    expert_10_plus: "10 年以上"
  };
  return labels[level] || "0-1 年";
}

function roundMetric(value, digits = 1) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return null;
  return Number(numeric.toFixed(digits));
}

function getBodyFatRange(sex = "不填写") {
  if (sex === "女") return { low: 18, fit: 25, high: 32 };
  return { low: 10, fit: 18, high: 25 };
}

function getBodyTypeModel(profile = state.bodyProfile, report = getLatestBodyReport()) {
  const base = { ...(profile || {}), ...(report || {}) };
  const height = Number(base.height || profile?.height || 0);
  const weight = Number(base.weight || 0);
  const waist = Number(base.waist || profile?.waist || 0);
  const bodyFatRate = Number(base.bodyFatRate || 0);
  const muscleMass = Number(base.muscleMass || 0);
  const sex = base.sex || profile?.sex || "不填写";
  const bmi = height && weight ? weight / ((height / 100) ** 2) : null;
  const waistHeightRatio = height && waist ? waist / height : null;
  const fatRange = getBodyFatRange(sex);
  const bodyFatHigh = bodyFatRate && bodyFatRate >= fatRange.high;
  const bodyFatLow = bodyFatRate && bodyFatRate < fatRange.low;
  const bodyFatFit = bodyFatRate && bodyFatRate >= fatRange.low && bodyFatRate < fatRange.high;
  const muscleRatio = weight && muscleMass ? muscleMass / weight : null;

  let type = "资料不足";
  let tone = "neutral";
  let summary = "补充身高、体重、腰围、体脂率后可生成更准确的体型判断。";
  let trainingFocus = "先完善身体档案，再生成今日计划。";

  if (bmi) {
    if (bmi < 18.5) {
      type = bodyFatLow ? "偏瘦肌肉型" : "偏瘦型";
      tone = "warning";
      summary = "BMI 低于常用成人参考范围，训练上更适合稳步增肌。";
      trainingFocus = "优先安排基础复合动作、稳定热量摄入和渐进加重。";
    } else if (bmi < 25) {
      if (bodyFatHigh || (waistHeightRatio && waistHeightRatio >= 0.5)) {
        type = "隐性肥胖型";
        tone = "warning";
        summary = "BMI 在常用参考范围内，但体脂或腰高比偏高。";
        trainingFocus = "以力量训练保肌为主，搭配适量有氧和饮食记录。";
      } else if (bodyFatLow || (muscleRatio && muscleRatio >= 0.46)) {
        type = "偏瘦肌肉型";
        tone = "success";
        summary = "体重正常且体脂较低，适合继续提升肌肉量。";
        trainingFocus = "维持复合动作训练，逐步增加训练容量。";
      } else {
        type = "标准型";
        tone = "success";
        summary = "BMI 与体脂处在较稳定区间，适合按目标细化训练。";
        trainingFocus = "根据增肌、塑形或力量目标调整训练分化。";
      }
    } else if (bmi < 30) {
      if (bodyFatFit && muscleRatio && muscleRatio >= 0.45) {
        type = "肌肉型";
        tone = "success";
        summary = "BMI 偏高但肌肉量占比较好，更像训练型体重。";
        trainingFocus = "继续力量训练，关注腰围和体脂趋势。";
      } else {
        type = "偏胖型";
        tone = "warning";
      summary = "BMI 进入超重区间，需同时观察腰围和体脂。";
        trainingFocus = "保留力量训练，控制总热量，避免只做有氧。";
      }
    } else {
      type = bodyFatHigh || !bodyFatRate ? "肥胖型" : "高体重训练型";
      tone = "danger";
      summary = "BMI 进入肥胖区间，建议以低冲击、可持续训练为起点。";
      trainingFocus = "优先稳定器械、关节友好动作和饮食记录。";
    }
  }

  return {
    type,
    tone,
    summary,
    trainingFocus,
    metrics: {
      bmi: bmi ? roundMetric(bmi, 1) : null,
      waistHeightRatio: waistHeightRatio ? roundMetric(waistHeightRatio, 2) : null,
      bodyFatRate: bodyFatRate ? roundMetric(bodyFatRate, 1) : null,
      muscleMass: muscleMass ? roundMetric(muscleMass, 1) : null
    },
    references: [
      "BMI：成人体重筛查常用指标",
      "腰高比：0.5 常作为腹型脂肪提醒线",
      "体脂率：按性别区间辅助判断训练画像"
    ]
  };
}

function exerciseMatchesLevel(item, level = getTrainingLevel()) {
  const tags = String(item.levelTags || item.level_tags || "").split(";").filter(Boolean);
  return !tags.length || tags.includes(level);
}

function getBeginnerRecommendation(profile = state.bodyProfile) {
  const fallbackProfile = {
    weight: 70,
    height: 175,
    frequency: "3",
    duration: "60",
    goal: "新手入门",
    experience: "beginner_0_1",
    preferredEquipment: getAvailableEquipmentIds()[0] || "pin",
    splitPreference: "split_3"
  };
  const effectiveProfile = profile || fallbackProfile;
  const conservative = !profile;
  const bmi = effectiveProfile.height && effectiveProfile.weight ? Number(effectiveProfile.weight) / ((Number(effectiveProfile.height) / 100) ** 2) : null;
  const recentLogs = getLogs().slice(0, 6);
  const recentMuscles = recentLogs.map((log) => log.muscle);
  const beginnerMuscles = ["背", "腿", "胸", "核心"];
  const recommendedMuscle = beginnerMuscles.find((muscle) => !recentMuscles.includes(muscle)) || "背";
  const preferred = equipmentTypes.find((item) => item.id === effectiveProfile.preferredEquipment) || equipmentTypes[0];
  const defaultEquipmentIds = [...new Set([preferred.id, ...getAvailableEquipmentIds()])].slice(0, 4);
  const equipments = defaultEquipmentIds.map((id) => equipmentTypes.find((item) => item.id === id)).filter(Boolean);
  const duration = effectiveProfile.duration || "60";
  const frequency = effectiveProfile.frequency || "3";
  const goal = effectiveProfile.goal === "减脂塑形" ? "塑形" : effectiveProfile.goal === "提升体能" ? "新手入门" : effectiveProfile.goal;
  const bmiText = bmi ? bmi.toFixed(1) : "未计算";
  const reason = conservative
    ? `今日建议练${recommendedMuscle}，预计 ${duration} 分钟。`
    : `${getTrainingLevelLabel(getTrainingLevel(effectiveProfile))} · 每周 ${frequency} 天 · ${duration} 分钟 · 今日练${recommendedMuscle}。`;
  return { bmi, bmiText, muscle: recommendedMuscle, equipments, duration, goal, reason, conservative };
}

function estimateWeight(item) {
  const profile = state.bodyProfile;
  const bodyWeight = Number(profile?.weight || 70);
  if (item.equipmentId === "bodyweight") return "自重";
  const factorByEquipment = {
    pin: 0.45,
    plate: 0.5,
    machine: 0.42,
    barbell: 0.38,
    dumbbell: 0.16,
    cable: 0.28,
    small: 0.12
  };
  const muscleFactor = item.muscle === "腿" || item.muscle === "臀" ? 1.25 : item.muscle === "肩" || item.muscle === "手臂" ? 0.65 : 1;
  const experienceFactors = {
    beginner_0_1: 0.75,
    foundation_1_2: 0.9,
    intermediate_2_5: 1,
    advanced_5_10: 1.05,
    expert_10_plus: 1.08
  };
  const experienceFactor = experienceFactors[getTrainingLevel(profile)] || 0.75;
  const raw = bodyWeight * (factorByEquipment[item.equipmentId] || 0.3) * muscleFactor * experienceFactor;
  const rounded = Math.max(2.5, Math.round(raw / 2.5) * 2.5);
  return `${rounded}kg`;
}

function withPrescription(item, goal) {
  const level = getTrainingLevel();
  const beginner = level === "beginner_0_1";
  const foundation = level === "foundation_1_2";
  const sets = Math.max(4, Number(item.sets || 4));
  return {
    ...item,
    planGoal: goal,
    prescribedSets: sets,
    prescribedReps: item.reps,
    prescribedRest: item.rest,
    prescribedRpe: beginner ? "6-7" : foundation ? "7" : item.rpe,
    prescribedWeight: estimateWeight(item)
  };
}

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
      if (row.some((cell) => cell.length)) rows.push(row);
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

function normalizeEquipmentIds(row) {
  const name = row.name_cn || "";
  const text = `${name} ${row.equipment || ""} ${row.equipment_category || ""} ${row.weight_type || ""}`;
  const ids = [];
  if (text.includes("插片") || text.includes("配重")) ids.push("pin");
  if (text.includes("挂片") || text.includes("杠片")) ids.push("plate");
  if (text.includes("固定")) ids.push("machine");
  if (text.includes("史密斯")) ids.push("smith");
  if (text.includes("杠铃") || text.includes("EZ杠") || text.includes("陷阱杠")) ids.push("barbell");
  if (text.includes("哑铃")) ids.push("dumbbell");
  if (text.includes("绳索") || text.includes("高位下拉")) ids.push("cable");
  if (text.includes("自重") || text.includes("徒手")) ids.push("bodyweight");
  if (text.includes("壶铃")) ids.push("kettlebell");
  if (text.includes("弹力带")) ids.push("band");
  if (text.includes("药球")) ids.push("medicine_ball");
  if (text.includes("训练凳") || text.includes("罗马椅")) ids.push("bench");
  if (text.includes("有氧") || text.includes("跑步") || text.includes("单车") || text.includes("雪橇") || text.includes("战绳")) ids.push("cardio");
  if (text.includes("TRX") || text.includes("健腹轮") || text.includes("泡沫轴") || text.includes("握力器") || text.includes("小器械")) ids.push("small");
  if (!ids.length) ids.push("machine");
  const priority = [];
  if (name.includes("插片")) priority.push("pin");
  if (name.includes("挂片") || name.includes("杠片")) priority.push("plate");
  if (name.includes("器械")) priority.push("machine", "pin");
  if (name.includes("史密斯")) priority.push("smith");
  if (name.includes("杠铃") || name.includes("EZ杠")) priority.push("barbell");
  if (name.includes("哑铃")) priority.push("dumbbell");
  if (name.includes("绳索") || name.includes("下拉")) priority.push("cable");
  if (name.includes("自重") || name.includes("平板支撑")) priority.push("bodyweight");
  const unique = [...new Set(ids)];
  return [...priority.filter((id) => unique.includes(id)), ...unique.filter((id) => !priority.includes(id))];
}

function normalizeEquipmentId(row) {
  return normalizeEquipmentIds(row)[0];
}

function normalizeLevelTags(value) {
  const text = String(value || "")
    .replace(/0-1年/g, "beginner_0_1")
    .replace(/1-2年/g, "foundation_1_2")
    .replace(/2-4年|3-12个月/g, "intermediate_2_5")
    .replace(/4-5年以上|5年以上/g, "advanced_5_10")
    .replace(/10年以上/g, "expert_10_plus");
  const tags = ["beginner_0_1", "foundation_1_2", "intermediate_2_5", "advanced_5_10", "expert_10_plus"].filter((tag) => text.includes(tag));
  return tags.length ? tags.join(";") : "beginner_0_1;foundation_1_2;intermediate_2_5;advanced_5_10;expert_10_plus";
}

function mapCsvExercise(row) {
  const equipmentIds = normalizeEquipmentIds(row);
  const equipmentId = equipmentIds[0];
  const equipmentNames = equipmentIds.map((id) => equipmentTypes.find((item) => item.id === id)?.name).filter(Boolean);
  const equipment = equipmentNames[0] || row.equipment_category || "器械";
  return {
    id: row.action_id,
    name: row.name_cn,
    muscle: row.primary_muscle,
    region: row.primary_region,
    equipmentId,
    equipmentIds,
    equipment,
    equipmentLabel: equipmentNames.slice(0, 3).join(" / "),
    difficulty: row.difficulty || "初级",
    goal: (row.goal_tags || "增肌").split(";")[0],
    movementPattern: row.movement_pattern || "综合",
    actionType: row.action_type || "辅助",
    levelTags: normalizeLevelTags(row.level_tags),
    aliases: row.aliases || row.name_cn,
    variantAxes: row.variant_axes || "base",
    sourceRefs: row.source_refs || "",
    sets: Number(row.default_sets || 3),
    reps: row.default_reps || "8-12",
    rest: Number(row.default_rest_seconds || 90),
    rpe: row.default_rpe || "7",
    setup: row.setup_cues || "保持稳定起始姿势。",
    execution: row.execution_cues || "控制动作过程，目标肌群主动发力。",
    mistakes: row.common_mistakes || "借力过多；动作幅度失控。",
    risk: row.risk_flags || "注意动作安全"
  };
}

function isPlaceholderExercise(item) {
  return /轻重量技术版|自定义器械|自定义/.test(`${item.name || ""} ${item.equipment || ""} ${item.equipmentId || ""}`);
}

async function loadExerciseLibrary() {
  const sources = [
    `../data/exercise_library_v2.csv?v=${APP_BUILD}`,
    `../data/exercise_library_v1.csv?v=${APP_BUILD}`
  ];
  for (const source of sources) {
    try {
      const response = await fetch(source);
      if (!response.ok) throw new Error("CSV unavailable");
      const rows = parseCsv(await response.text());
      const [headers, ...dataRows] = rows;
      const cleanHeaders = headers.map((header) => header.replace(/^\uFEFF/, ""));
      const mapped = dataRows
        .map((cells) => Object.fromEntries(cleanHeaders.map((header, index) => [header, cells[index] || ""])))
        .map(mapCsvExercise)
        .filter((item) => item.id && item.name && item.muscle && !isPlaceholderExercise(item));
      if (mapped.length) {
        exercises = mapped;
        buildExerciseIndexes();
        return;
      }
    } catch (error) {
      console.warn(`Unable to load ${source}.`, error);
    }
  }
  buildExerciseIndexes();
}

function applyRecommendationToPlan() {
  const recommendation = getBeginnerRecommendation();
  if (!recommendation) return;
  state.selectedMuscle = recommendation.muscle;
  const goalSelect = $('#plan-form select[name="goal"]');
  const durationSelect = $('#plan-form select[name="duration"]');
  if ([...goalSelect.options].some((option) => option.value === recommendation.goal)) {
    goalSelect.value = recommendation.goal;
  }
  durationSelect.value = recommendation.duration;
  renderChoices();
  renderPreferenceChips();
  renderDailyRecommendation();
}

function getMembershipLabel() {
  const membership = state.membershipState || getMembershipState();
  if (membership.tier === "member") return "会员";
  return `剩余 ${remainingGenerations(membership)} 次`;
}

function renderPlanMembershipStrip() {
  const container = $("#plan-membership-strip");
  if (!container) return;
  const membership = state.membershipState || getMembershipState();
  const left = remainingGenerations(membership);
  container.innerHTML = `
    <div>
      <p class="label">会员状态</p>
      <strong>${getMembershipLabel()}</strong>
    </div>
    <button class="ghost-button" type="button" data-jump="profile">${membership.tier === "member" ? "会员" : "开通"}</button>
  `;
}

function renderDailyRecommendation() {
  const panel = $("#daily-recommendation");
  const recommendation = getBeginnerRecommendation();
  panel.innerHTML = `
    <div>
      <p class="label">AI 私教推荐 · ${recommendation.conservative ? "基础方案" : `BMI ${recommendation.bmiText}`}</p>
      <h2>${recommendation.muscle}部训练 · ${recommendation.duration} 分钟</h2>
      <p>${recommendation.reason}</p>
    </div>
    <div class="recommend-actions">
      <button class="ghost-button" type="button" id="use-recommendation">套用</button>
      ${recommendation.conservative ? `<button class="ghost-button" type="button" data-jump="profile">完善档案</button>` : ""}
    </div>
  `;
  renderPlanMembershipStrip();
}

function renderChoices() {
  $("#muscle-choices").innerHTML = muscles
    .map((muscle) => `<button class="choice ${state.selectedMuscle === muscle ? "active" : ""}" type="button" data-muscle="${muscle}">${muscle}</button>`)
    .join("");
  renderPreferenceChips();
}

function renderPreferenceChips() {
  $$("#today-equipment-preferences [data-equipment-preference]").forEach((button) => {
    button.classList.toggle("active", button.dataset.equipmentPreference === state.todayEquipmentPreference);
  });
}

function getExerciseMovementKey(item) {
  const rawName = normalizeSearchText(item?.name || item?.exercise || "");
  const simplifiedName = rawName
    .replace(/慢速离心|控制离心|离心|助力|弹力带/g, "")
    .replace(/宽握|窄握|中立握|反握|正握|对握|常规/g, "")
    .replace(/单臂|双臂|单侧|双侧|交替/g, "")
    .replace(/坐姿|站姿|跪姿|仰卧|俯身/g, "")
    .replace(/哑铃|杠铃|史密斯|绳索|器械|插片|挂片|固定/g, "");
  const familyName = simplifiedName || rawName;
  return [item?.muscle || "", item?.region || "", item?.pattern || "", familyName].join("|");
}

function getUniqueExerciseList(items) {
  const unique = [];
  const seenIds = new Set();
  const seenNames = new Set();
  const seenMovementKeys = new Set();
  items.forEach((item) => {
    const id = item.id;
    const name = normalizeSearchText(item.name);
    const movementKey = getExerciseMovementKey(item);
    if (seenIds.has(id) || seenNames.has(name) || seenMovementKeys.has(movementKey)) return;
    seenIds.add(id);
    seenNames.add(name);
    seenMovementKeys.add(movementKey);
    unique.push(item);
  });
  return unique;
}

function planHasDuplicateExercise(item, plan = state.generatedPlan) {
  const name = normalizeSearchText(item.name);
  const movementKey = getExerciseMovementKey(item);
  return plan.some((planItem) => planItem.id === item.id || normalizeSearchText(planItem.name) === name || getExerciseMovementKey(planItem) === movementKey);
}

function getPlanCandidates(goal, duration) {
  const selectedEquipmentSet = new Set(getTodayEquipmentIds());
  const level = getTrainingLevel();
  const candidates = exercises
    .filter((item) => !isPlaceholderExercise(item))
    .filter((item) => exerciseMatchesLevel(item, level))
    .map((item, index) => ({
      item,
      index,
      score: scoreExerciseForPlan(item, goal, selectedEquipmentSet)
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.item);
  const exact = candidates.filter((item) => {
    const muscleMatch = state.selectedMuscle === "全身" || item.muscle === state.selectedMuscle;
    return muscleMatch && exerciseSupportsAnyEquipment(item, [...selectedEquipmentSet]);
  });
  const muscleFallback = candidates.filter((item) => state.selectedMuscle === "全身" || item.muscle === state.selectedMuscle);
  const equipmentFallback = candidates.filter((item) => exerciseSupportsAnyEquipment(item, [...selectedEquipmentSet]));
  const merged = [...exact, ...muscleFallback, ...equipmentFallback, ...candidates];
  const unique = getUniqueExerciseList(merged);
  const count = duration === "30" ? 4 : duration === "45" ? 5 : 6;
  return unique.slice(0, count).map((item) => withPrescription(item, goal));
}

function scoreExerciseForPlan(item, goal, selectedEquipmentSet) {
  let score = 0;
  const level = getTrainingLevel();
  if (state.selectedMuscle === "全身" || item.muscle === state.selectedMuscle) score += 60;
  if (exerciseSupportsAnyEquipment(item, [...selectedEquipmentSet])) score += 30;
  if (item.goal === goal) score += 10;
  if (exerciseMatchesLevel(item, level)) score += 10;
  if (level === "beginner_0_1" && item.difficulty === "初级") score += 12;
  if (level === "beginner_0_1" && (exerciseSupportsEquipment(item, "pin") || exerciseSupportsEquipment(item, "machine"))) score += 8;
  if (["advanced_5_10", "expert_10_plus"].includes(level) && ["中级", "高级"].includes(item.difficulty)) score += 6;
  if (exerciseSupportsEquipment(item, "pin") || exerciseSupportsEquipment(item, "machine")) score += 4;
  return score;
}

function getRecommendationExplanation(goal, duration) {
  const equipmentNames = getTodayEquipmentIds()
    .map((id) => equipmentTypes.find((item) => item.id === id)?.name)
    .filter(Boolean)
    .join("、");
  const count = duration === "30" ? 4 : duration === "45" ? 5 : 6;
  const readiness = $('#plan-form select[name="readiness"]')?.selectedOptions?.[0]?.textContent || "状态正常";
  const split = $('#plan-form select[name="split"]')?.selectedOptions?.[0]?.textContent || "系统推荐";
  const profileText = state.bodyProfile ? `${getTrainingLevelLabel(getTrainingLevel())}，体重 ${state.bodyProfile.weight}kg` : "未填写档案，使用入门强度";
  return `今日安排：${duration} 分钟，${count} 个动作；参考训练分化（${split}）、今日状态（${readiness}）、可用器械和身体数据（${profileText}）。可用器械：${equipmentNames || "未选择"}。`;
}

function setPlanConfirmAvailable(available) {
  const confirmButton = $("#confirm-plan");
  if (!confirmButton) return;
  confirmButton.hidden = !available;
  confirmButton.disabled = !available;
}

function renderPlanUnavailable(title, message, actionHtml = "") {
  $("#review-panel").hidden = false;
  $("#plan-edit-panel").hidden = true;
  $("#active-plan").hidden = true;
  $("#step-review").classList.add("active");
  $("#step-train").classList.remove("active");
  setPlanConfirmAvailable(false);
  $("#plan-summary").innerHTML = `
    <article class="plan-card">
      <p class="label">无法生成</p>
      <h3>${escapeHtml(title)}</h3>
      <p class="plan-note">${escapeHtml(message)}</p>
      ${actionHtml}
    </article>
  `;
}

function generatePlan(form) {
  const summary = $("#plan-summary");
  if (summary) summary.innerHTML = "";
  setPlanConfirmAvailable(false);
  $("#plan-edit-panel").hidden = true;
  $("#active-plan").hidden = true;
  try {
    if (!state.exerciseLibraryReady) {
      renderPlanUnavailable("动作库准备中", "请稍等几秒，动作库加载完成后再生成今日计划。");
      return;
    }
    const formData = new FormData(form);
    const goal = formData.get("goal");
    const duration = formData.get("duration");
    const membership = state.membershipState || getMembershipState();
    if (!canGeneratePlan(membership)) {
      renderPlanUnavailable(
        "订阅后继续生成 AI 私教计划",
        "开通后可继续生成计划。",
        '<button class="primary-button" type="button" data-jump="profile">去开通</button>'
      );
      renderPlanMembershipStrip();
      return;
    }
    const nextPlan = getPlanCandidates(goal, duration);
    if (!nextPlan.length) {
      throw new Error("当前筛选条件没有可用动作。");
    }
    state.generatedPlan = nextPlan;
    state.planConfirmed = false;
    const rendered = renderPlanReview(goal, duration);
    if (!rendered) return;
    consumePlanGeneration();
    renderPlanMembershipStrip();
  } catch (error) {
    recordPrototypeIssue("generatePlan", error, {
      selectedMuscle: state.selectedMuscle,
      equipmentPreference: state.todayEquipmentPreference,
      generatedPlanCount: state.generatedPlan.length
    });
    renderPlanUnavailable("当前条件没有生成可执行计划", "请切换训练部位、器械偏好，或到“我的”页检查可用器械后再试。");
    setPlanConfirmAvailable(false);
  }
}

function renderPlanReview(goal, duration) {
  try {
    const validPlan = state.generatedPlan.filter((item) => item && item.id && item.name);
    if (!validPlan.length) throw new Error("Plan is empty.");
    if (validPlan.length !== state.generatedPlan.length) {
      recordPrototypeIssue("renderPlanReview:invalid-items", new Error("Generated plan contained invalid items."), {
        before: state.generatedPlan.length,
        after: validPlan.length
      });
      state.generatedPlan = validPlan;
    }
    const equipmentNames = getTodayEquipmentIds()
      .map((id) => equipmentTypes.find((item) => item.id === id)?.name)
      .filter(Boolean)
      .join("、");
    const summaryHtml = `
      <article class="plan-card">
        <h3>AI 私教方案 · ${state.selectedMuscle} · ${goal} · ${duration} 分钟</h3>
        <p class="plan-note">当前清单共 ${state.generatedPlan.length} 个动作。确认后可在“记录”页执行，并进入训练日历。</p>
        <div class="meta-row">
          <span class="tag">顺序：复合优先</span>
          <span class="tag">覆盖：${state.selectedMuscle === "全身" ? "全身基础" : `${state.selectedMuscle}细分部位`}</span>
          <span class="tag">器械：${equipmentNames || "默认可用"}</span>
        </div>
        <p class="logic-note">${getRecommendationExplanation(goal, duration)}</p>
      </article>
      ${validPlan.map(renderPlanCard).join("")}
    `;
    const summary = $("#plan-summary");
    summary.innerHTML = summaryHtml;
    if (!summary.querySelector(".plan-card")) {
      throw new Error("Plan summary rendered no cards.");
    }
    $("#review-panel").hidden = false;
    $("#plan-edit-panel").hidden = true;
    $("#active-plan").hidden = true;
    $("#step-review").classList.add("active");
    $("#step-train").classList.remove("active");
    setPlanConfirmAvailable(true);
    return true;
  } catch (error) {
    recordPrototypeIssue("renderPlanReview", error, {
      selectedMuscle: state.selectedMuscle,
      generatedPlanCount: state.generatedPlan.length
    });
    renderPlanUnavailable("当前条件没有生成可执行计划", "请切换训练部位、器械偏好，或到“我的”页检查可用器械后再试。");
    return false;
  }
}

function renderPlanCard(item, index) {
  return `
    <article class="plan-card">
      <header>
        <div>
          <p class="label">动作 ${index + 1}</p>
          <h3>${item.name}</h3>
        </div>
        <div class="card-actions">
          <button class="ghost-button" type="button" data-detail="${item.id}" data-from="plan">详情</button>
          <button class="ghost-button" type="button" data-replace-plan="${item.id}" data-plan-index="${index}">换一个</button>
          <button class="ghost-button danger" type="button" data-remove-plan="${item.id}">删除</button>
        </div>
      </header>
      <div class="meta-row">
        <span class="tag">${item.equipment}</span>
        <span class="tag">${item.region}</span>
        <span class="tag">${item.prescribedSets || item.sets} 组 x ${item.prescribedReps || item.reps}</span>
        <span class="tag">建议 ${item.prescribedWeight || estimateWeight(item)}</span>
        <span class="tag">RPE ${item.prescribedRpe || item.rpe}</span>
      </div>
      <div class="weight-actions">
        <button type="button" data-weight-adjust="${item.id}" data-adjust="-">太重，降一点</button>
        <button type="button" data-weight-adjust="${item.id}" data-adjust="+">太轻，加一点</button>
      </div>
    </article>
  `;
}

function ensurePlanReviewVisible() {
  const goal = $('#plan-form select[name="goal"]').value;
  const duration = $('#plan-form select[name="duration"]').value;
  renderPlanReview(goal, duration);
}

function addExerciseToPlan(id) {
  const item = exercises.find((exercise) => exercise.id === id);
  if (!item) return;
  if (!planHasDuplicateExercise(item)) {
    const goal = $('#plan-form select[name="goal"]').value;
    state.generatedPlan = [...state.generatedPlan, { ...withPrescription(item, goal), source: "extra" }];
  }
  if (state.planConfirmed) {
    saveConfirmedPlan();
    renderExecutionList();
    showScreen("log");
  } else {
    ensurePlanReviewVisible();
    showScreen("plan");
  }
}

function replaceExerciseInPlan(id) {
  replaceExerciseInPlanAt(id);
}

function getReplacementCandidates(current, currentIndex) {
  const selectedEquipmentSet = new Set(getTodayEquipmentIds());
  const otherPlanItems = state.generatedPlan.filter((_, index) => index !== currentIndex);
  const usedIds = new Set(otherPlanItems.map((item) => item.id));
  const usedNames = new Set(otherPlanItems.map((item) => normalizeSearchText(item.name)));
  const usedMovementKeys = new Set(otherPlanItems.map(getExerciseMovementKey));
  const scored = exercises
    .filter((item) => !isPlaceholderExercise(item))
    .filter((item) => item.id !== current.id && !usedIds.has(item.id))
    .filter((item) => !usedNames.has(normalizeSearchText(item.name)))
    .filter((item) => !usedMovementKeys.has(getExerciseMovementKey(item)))
    .filter((item) => exerciseMatchesLevel(item))
    .map((item, index) => {
      const sameMuscle = item.muscle === current.muscle;
      const sameRegion = item.region === current.region;
      const equipmentMatch = exerciseSupportsAnyEquipment(item, [...selectedEquipmentSet]);
      const samePattern = item.pattern && current.pattern && item.pattern === current.pattern;
      const varietyBonus = Math.abs(index - currentIndex) % 17;
      return {
        item,
        score:
          scoreExerciseForPlan(item, current.planGoal || $('#plan-form select[name="goal"]').value, selectedEquipmentSet) +
          (sameMuscle ? 80 : 0) +
          (sameRegion ? 14 : 0) +
          (equipmentMatch ? 18 : 0) +
          (samePattern ? 8 : 0) +
          varietyBonus
      };
    });
  const sameMuscleScored = scored.filter((entry) => entry.item.muscle === current.muscle);
  return (sameMuscleScored.length ? sameMuscleScored : scored)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}

function replaceExerciseInPlanAt(id, planIndexValue) {
  const planIndex = Number(planIndexValue);
  const currentIndex = Number.isInteger(planIndex) && planIndex >= 0 ? planIndex : state.generatedPlan.findIndex((item) => item.id === id);
  const current = state.generatedPlan[currentIndex];
  if (!current) return;
  const candidates = getReplacementCandidates(current, currentIndex);
  const historyKey = String(currentIndex);
  const history = state.replacementHistory[historyKey] || [];
  const replacement = candidates.find((item) => !history.includes(item.id) && !history.includes(item.name) && !history.includes(getExerciseMovementKey(item))) || candidates[0];
  if (!replacement) return;
  const goal = $('#plan-form select[name="goal"]').value;
  const nextPlan = [...state.generatedPlan];
  nextPlan[currentIndex] = withPrescription(replacement, goal);
  state.generatedPlan = nextPlan;
  state.replacementHistory[historyKey] = [
    current.id,
    current.name,
    getExerciseMovementKey(current),
    replacement.id,
    replacement.name,
    getExerciseMovementKey(replacement),
    ...history.filter((value) => ![current.id, current.name, getExerciseMovementKey(current), replacement.id, replacement.name, getExerciseMovementKey(replacement)].includes(value))
  ].slice(0, 36);
  if (state.planConfirmed) {
    saveConfirmedPlan();
    renderExecutionList();
    showScreen("log");
  } else {
    ensurePlanReviewVisible();
  }
}

function adjustPlanWeight(id, direction) {
  state.generatedPlan = state.generatedPlan.map((item) => {
    if (item.id !== id) return item;
    if (item.prescribedWeight === "自重") return item;
    const current = Number(String(item.prescribedWeight || estimateWeight(item)).replace("kg", ""));
    const next = Math.max(2.5, current + (direction === "+" ? 2.5 : -2.5));
    return { ...item, prescribedWeight: `${next}kg` };
  });
  if (state.planConfirmed) {
    saveConfirmedPlan();
    renderExecutionList();
    showScreen("log");
  } else {
    ensurePlanReviewVisible();
  }
}

function removeExerciseFromPlan(id) {
  state.generatedPlan = state.generatedPlan.filter((item) => item.id !== id);
  if (state.generatedPlan.length) {
    if (state.planConfirmed) {
      saveConfirmedPlan();
      renderExecutionList();
      showScreen("log");
    } else {
      ensurePlanReviewVisible();
    }
  } else {
    resetPlan();
  }
}

function confirmPlan() {
  if (!state.generatedPlan.length) return;
  state.planConfirmed = true;
  saveConfirmedPlan();
  renderHistory();
  renderProfile();
  showScreen("log");
}

function renderActivePlan() {
  $("#review-panel").hidden = true;
  $("#plan-edit-panel").hidden = true;
  $("#active-plan").hidden = false;
  $("#step-train").classList.add("active");
  $("#active-plan-list").innerHTML = state.generatedPlan
    .map(
      (item, index) => `
        <article class="plan-card">
          <header>
            <div>
              <p class="label">第 ${index + 1} 个动作</p>
          <h3>${item.name}${item.source === "extra" ? " · 额外增加" : ""}</h3>
            </div>
            <div class="card-actions">
              <button class="primary-button" type="button" data-detail="${item.id}" data-from="plan">看教学</button>
              <button class="ghost-button" type="button" data-replace-plan="${item.id}" data-plan-index="${index}">换一个</button>
              <button class="ghost-button danger" type="button" data-remove-plan="${item.id}">移除</button>
            </div>
          </header>
          <p class="plan-note">${item.prescribedSets || item.sets} 组 x ${item.prescribedReps || item.reps}，建议重量 ${item.prescribedWeight || estimateWeight(item)}，RPE ${item.prescribedRpe || item.rpe}。完成后回到计划继续下一个动作。</p>
        </article>
      `
    )
    .join("");
  $("#active-plan-list").insertAdjacentHTML(
    "afterbegin",
    `<article class="plan-card active-save-note">
      <p class="label">已保存</p>
      <h3>今日计划</h3>
    </article>`
  );
}

function resetPlan() {
  state.generatedPlan = [];
  state.replacementHistory = {};
  state.planConfirmed = false;
  deletePlanForToday();
  $("#review-panel").hidden = true;
  $("#plan-edit-panel").hidden = true;
  $("#active-plan").hidden = true;
  $("#step-review").classList.remove("active");
  $("#step-train").classList.remove("active");
}

function getLibraryEquipmentOptions() {
  const availableIds = new Set(getAvailableEquipmentIds());
  return [
    { key: "全部", label: "我的健身房", mode: "available", owned: true },
    { key: "查看全部器械", label: "全部器械", mode: "all", owned: false },
    ...equipmentTypes.map((item) => ({
      key: item.id,
      label: item.name,
      mode: "equipment",
      owned: availableIds.has(item.id)
    }))
  ];
}

function renderLibraryFilters() {
  const muscleValues = ["全部", ...muscles.filter((item) => item !== "全身")];
  $("#library-muscle-filter").innerHTML = muscleValues
    .map(
      (item) => `
        <button type="button" class="muscle-rail-item ${state.libraryMuscle === item ? "active" : ""}" data-library-muscle="${item}" title="${item}">
          <span class="muscle-icon">${muscleIcons[item] || item.slice(0, 1)}</span>
          <small>${item}</small>
        </button>
      `
    )
    .join("");

  $("#library-equipment-filter").innerHTML = getLibraryEquipmentOptions()
    .map(
      (item) => `
        <button type="button" class="equipment-dock-item ${state.libraryEquipment === item.key ? "active" : ""} ${item.owned ? "owned" : ""}" data-library-equipment="${item.key}" ${item.mode === "equipment" && item.owned ? 'aria-label="' + item.label + '，我的健身房可用"' : ""}>
          ${item.label}
        </button>
      `
    )
    .join("");
}

function updateLibraryFilterStates() {
  $$("#library-muscle-filter [data-library-muscle]").forEach((button) => {
    button.classList.toggle("active", button.dataset.libraryMuscle === state.libraryMuscle);
  });
  $$("#library-equipment-filter [data-library-equipment]").forEach((button) => {
    button.classList.toggle("active", button.dataset.libraryEquipment === state.libraryEquipment);
  });
}

function resetLibraryPage() {
  state.libraryPage = 1;
}

function buildExerciseIndexes() {
  const byMuscle = new Map();
  const byEquipment = new Map();
  exercises = exercises.map((item) => {
    const equipmentNames = (item.equipmentIds || [item.equipmentId])
      .map((id) => equipmentTypes.find((equipment) => equipment.id === id)?.name || id)
      .join(" ");
    const searchText = normalizeSearchText([
      item.name,
      item.aliases,
      item.muscle,
      item.region,
      item.equipment,
      item.equipmentLabel,
      equipmentNames,
      item.movementPattern,
      item.difficulty
    ].join(" "));
    if (!byMuscle.has(item.muscle)) byMuscle.set(item.muscle, []);
    byMuscle.get(item.muscle).push(item.id);
    (item.equipmentIds || [item.equipmentId]).forEach((equipmentId) => {
      if (!byEquipment.has(equipmentId)) byEquipment.set(equipmentId, []);
      byEquipment.get(equipmentId).push(item.id);
    });
    return { ...item, searchText };
  });
  state.exerciseIndexes = { byMuscle, byEquipment };
  state.libraryCacheKey = "";
  state.libraryCacheItems = [];
}

function getLibraryCacheKey() {
  const availableEquipmentIds = getAvailableEquipmentIds();
  return [
    state.libraryMuscle,
    state.libraryEquipment,
    normalizeSearchText(state.librarySearchQuery),
    availableEquipmentIds.join("|"),
    getTrainingLevel()
  ].join("::");
}

function getFilteredLibraryItems() {
  const cacheKey = getLibraryCacheKey();
  if (state.libraryCacheKey === cacheKey) return state.libraryCacheItems;
  const availableEquipmentIds = getAvailableEquipmentIds();
  const query = normalizeSearchText(state.librarySearchQuery);
  const items = exercises.filter((item) => {
    if (isPlaceholderExercise(item)) return false;
    if (!exerciseMatchesLevel(item)) return false;
    const muscleOk = state.libraryMuscle === "全部" || item.muscle === state.libraryMuscle;
    const equipmentOk =
      state.libraryEquipment === "查看全部器械" ||
      (state.libraryEquipment === "全部" ? exerciseSupportsAnyEquipment(item, availableEquipmentIds) : exerciseSupportsEquipment(item, state.libraryEquipment));
    const searchOk = !query || normalizeSearchText(item.searchText || "").includes(query);
    return muscleOk && equipmentOk && searchOk;
  });
  state.libraryCacheKey = cacheKey;
  state.libraryCacheItems = items;
  return items;
}

function renderLibraryCard(item) {
  const inPlan = planHasDuplicateExercise(item);
  return `
    <article class="exercise-card">
      <button class="exercise-media" type="button" data-detail="${item.id}" data-from="library" aria-label="查看${escapeHtml(item.name)}动作详情">
        <span class="exercise-media-figure" data-muscle-token="${escapeHtml(item.muscle)}">
          <span class="figure-head"></span>
          <span class="figure-torso"></span>
          <span class="figure-arm left"></span>
          <span class="figure-arm right"></span>
          <span class="figure-leg left"></span>
          <span class="figure-leg right"></span>
        </span>
        <span class="exercise-media-label">${escapeHtml(item.equipmentLabel || item.equipment)}</span>
      </button>
      <div class="exercise-card-body">
        <p class="label">${item.muscle} · ${item.region}</p>
        <h3>${item.name}</h3>
        <div class="meta-row">
          <span class="tag">${item.difficulty}</span>
          <span class="tag">${item.movementPattern || "综合"}</span>
          <span class="tag warn">${item.risk}</span>
        </div>
      </div>
      <div class="exercise-card-footer">
        <button class="ghost-button" type="button" data-detail="${item.id}" data-from="library">详情</button>
        <button class="ghost-button quick-add-button" type="button" data-add-plan="${item.id}" ${inPlan ? "disabled" : ""}>${inPlan ? "已加入" : "加入"}</button>
      </div>
    </article>
  `;
}

function getLibraryEmptyText() {
  const selectedEquipmentOption = getLibraryEquipmentOptions().find((item) => item.key === state.libraryEquipment);
  const parts = [];
  if (state.librarySearchQuery.trim()) parts.push(`搜索“${escapeHtml(state.librarySearchQuery.trim())}”`);
  if (state.libraryMuscle !== "全部") parts.push(`肌群：${state.libraryMuscle}`);
  if (state.libraryEquipment !== "全部") parts.push(`器械：${selectedEquipmentOption?.label || state.libraryEquipment}`);
  const conditionText = parts.length ? `当前条件为 ${parts.join("，")}。` : "";
  return `${conditionText}可以清空搜索，或切换肌群/器械后再试。`;
}

function renderLibraryPage() {
  const selectedEquipmentOption = getLibraryEquipmentOptions().find((item) => item.key === state.libraryEquipment);
  const items = getFilteredLibraryItems();
  const visibleCount = Math.min(items.length, state.libraryPage * state.libraryPageSize);
  const visibleItems = items.slice(0, visibleCount);
  $("#library-muscle-title").textContent = state.libraryMuscle;
  $("#library-equipment-title").textContent = selectedEquipmentOption?.label || "我的健身房器械";
  $("#library-count").textContent = `共 ${items.length} 个动作`;
  $("#library-result-title").textContent = state.librarySearchQuery.trim() ? `搜索：${state.librarySearchQuery.trim()}` : "动作";
  $("#library-page-status").textContent = `已展示 ${visibleCount} / 共 ${items.length}`;
  $("#cart-count").textContent = state.generatedPlan.length;
  $("#library-list").innerHTML = visibleItems.length
    ? visibleItems.map(renderLibraryCard).join("")
    : `<article class="empty-state"><h3>当前组合暂无动作</h3><p>${getLibraryEmptyText()}</p></article>`;
  const loadMore = $("#library-load-more");
  if (loadMore) {
    loadMore.hidden = visibleCount >= items.length;
    loadMore.textContent = `加载更多（剩余 ${Math.max(0, items.length - visibleCount)}）`;
  }
}

function renderLibrary() {
  renderLibraryPage();
}

function showScreen(name) {
  if (name !== "detail") cleanupDemo3dViewer();
  closeSubpage();
  closeWechatLoginSheet();
  $$(".screen").forEach((screen) => screen.classList.toggle("active", screen.dataset.screen === name));
  $$(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.jump === name));
  if (name === "library") {
    renderLibraryFilters();
    renderLibrary();
  }
  if (name === "log") renderHistory();
  if (name === "profile") renderProfile();
}

function focusLibraryForCurrentPlan() {
  const targetMuscle = state.selectedMuscle && state.selectedMuscle !== "全身" ? state.selectedMuscle : "全部";
  state.libraryMuscle = targetMuscle;
  state.libraryEquipment = "全部";
  state.librarySearchQuery = "";
  const search = $("#library-search");
  if (search) search.value = "";
  resetLibraryPage();
  state.libraryCacheKey = "";
}

function showDetail(id, from) {
  const item = exercises.find((exercise) => exercise.id === id);
  cleanupDemo3dViewer();
  state.selectedExercise = item;
  state.detailFrom = from;
  $("#detail-back").textContent = from === "library" ? "返回动作库" : "返回计划";
  $("#detail-card").innerHTML = `
    <p class="label">${item.muscle} · ${item.region}</p>
    <h2>${item.name}</h2>
    <div class="meta-row">
      <span class="tag">${item.equipment}</span>
      <span class="tag">${item.difficulty}</span>
      <span class="tag">${item.sets} 组 x ${item.reps}</span>
      <span class="tag">RPE ${item.rpe}</span>
    </div>
    ${renderDetailVisual(item)}
    <section class="detail-section">
      <h3>起始姿势</h3>
      <p>${item.setup}</p>
    </section>
    <section class="detail-section">
      <h3>动作过程</h3>
      <p>${item.execution}</p>
    </section>
    <section class="detail-section">
      <h3>常见错误</h3>
      <p>${item.mistakes}</p>
    </section>
    <section class="detail-section">
      <h3>风险提示</h3>
      <p>${item.risk}。本内容为训练教学参考，不构成医疗建议。</p>
    </section>
    <section class="detail-section">
      <button class="ghost-button quick-add-button" type="button" data-add-plan="${item.id}">${state.generatedPlan.some((planItem) => planItem.id === item.id) ? "已在今日清单" : "加入今日训练清单"}</button>
    </section>
  `;
  showScreen("detail");
  setupDemo3dViewer();
  setupAIOrbitViewer();
}

function renderDetailVisual(item) {
  if (item.id !== "demo_grip_leg_3d") {
    return `<div class="detail-visual">动作演示</div>`;
  }
  return `
    <div class="detail-visual ai-orbit-viewer" id="ai-orbit-viewer" data-frame="2" aria-label="可拖动查看坐姿腿举AI人物360度动作教学">
      <div class="ai-demo-head">
        <span>AI 360 动作教学</span>
        <small>拖动查看动作细节</small>
      </div>
      <div class="ai-orbit-stage">
        <img id="ai-orbit-frame-start" src="assets/media/orbit-frames/leg-press-orbit-start-02.jpg?v=20260603-ai-orbit-motion" alt="AI人物坐姿腿举起始姿势" draggable="false" />
        <img id="ai-orbit-frame-press" src="assets/media/orbit-frames/leg-press-orbit-02.jpg?v=20260603-ai-orbit-motion" alt="AI人物坐姿腿举发力姿势" draggable="false" />
        <span class="ai-marker knee">膝盖跟脚尖</span>
        <span class="ai-marker back">背部贴靠垫</span>
        <span class="ai-marker foot">踏板路径</span>
        <span class="ai-marker tempo">慢推慢回</span>
        <span class="ai-orbit-hint">按住拖动 · 360 查看</span>
      </div>
      <div class="ai-orbit-meter" aria-hidden="true">
        <span class="ai-orbit-meter-track"><b id="ai-orbit-thumb"></b></span>
        <span id="ai-orbit-status">视角 90°</span>
      </div>
    </div>
  `;
}

const aiOrbitFrames = Array.from(
  { length: 8 },
  (_, index) => `assets/media/orbit-frames/leg-press-orbit-${String(index).padStart(2, "0")}.jpg?v=20260603-ai-orbit-motion`
);

const aiOrbitStartFrames = Array.from(
  { length: 8 },
  (_, index) => `assets/media/orbit-frames/leg-press-orbit-start-${String(index).padStart(2, "0")}.jpg?v=20260603-ai-orbit-motion`
);

function setupAIOrbitViewer() {
  const viewer = $("#ai-orbit-viewer");
  const stage = viewer?.querySelector(".ai-orbit-stage");
  const startImage = $("#ai-orbit-frame-start");
  const pressImage = $("#ai-orbit-frame-press");
  if (!viewer || !stage || !startImage || !pressImage) return;

  [...aiOrbitStartFrames, ...aiOrbitFrames].forEach((src) => {
    const preload = new Image();
    preload.src = src;
  });

  let frame = Number(viewer.dataset.frame || 2);
  let dragging = false;
  let startX = 0;
  let startFrame = frame;

  const setFrame = (nextFrame) => {
    frame = ((nextFrame % aiOrbitFrames.length) + aiOrbitFrames.length) % aiOrbitFrames.length;
    viewer.dataset.frame = String(frame);
    startImage.src = aiOrbitStartFrames[frame];
    pressImage.src = aiOrbitFrames[frame];
    const status = $("#ai-orbit-status");
    if (status) status.textContent = `视角 ${Math.round((frame / aiOrbitFrames.length) * 360)}°`;
    const thumb = $("#ai-orbit-thumb");
    if (thumb) thumb.style.left = `${(frame / (aiOrbitFrames.length - 1)) * 100}%`;
  };

  setFrame(frame);

  stage.onpointerdown = (event) => {
    dragging = true;
    startX = event.clientX;
    startFrame = frame;
    stage.setPointerCapture?.(event.pointerId);
  };
  stage.onpointermove = (event) => {
    if (!dragging) return;
    const deltaFrames = Math.round((event.clientX - startX) / 28);
    setFrame(startFrame + deltaFrames);
  };
  stage.onpointerup = () => {
    dragging = false;
  };
  stage.onpointercancel = () => {
    dragging = false;
  };

  stage.addEventListener("wheel", (event) => {
    event.preventDefault();
    setFrame(frame + Math.sign(event.deltaX || event.deltaY));
  }, { passive: false });
}

function cleanupDemo3dViewer() {
  if (!state.demo3d) return;
  state.demo3d.cleanup?.();
  state.demo3d = null;
}

function setupDemo3dViewer() {
  const viewer = $("#demo-3d-viewer");
  const canvas = $("#demo-3d-canvas");
  const THREE = window.THREE;
  if (!viewer || !canvas) return;
  if (!THREE) {
    viewer.classList.add("is-fallback");
    canvas.insertAdjacentHTML("afterend", `<p class="demo-fallback">3D 引擎加载失败，请刷新后重试。</p>`);
    return;
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf3f6f1);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;

  const target = new THREE.Vector3(0, 1.18, -0.35);
  const controls = THREE.OrbitControls ? new THREE.OrbitControls(camera, canvas) : null;
  if (controls) {
    controls.target.copy(target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 2.2;
    controls.maxDistance = 5.4;
    controls.minPolarAngle = 0.58;
    controls.maxPolarAngle = 1.38;
  }

  const material = {
    skin: new THREE.MeshStandardMaterial({ color: 0xc78c67, roughness: 0.72, metalness: 0.02 }),
    muscle: new THREE.MeshStandardMaterial({ color: 0xb24d36, roughness: 0.62, metalness: 0.03 }),
    torso: new THREE.MeshStandardMaterial({ color: 0x28443a, roughness: 0.68, metalness: 0.02 }),
    shorts: new THREE.MeshStandardMaterial({ color: 0x1f2d2a, roughness: 0.7 }),
    equipment: new THREE.MeshStandardMaterial({ color: 0x2b3532, roughness: 0.55, metalness: 0.18 }),
    pad: new THREE.MeshStandardMaterial({ color: 0x41564e, roughness: 0.76 }),
    guide: new THREE.MeshBasicMaterial({ color: 0xd65f3f }),
    plate: new THREE.MeshStandardMaterial({ color: 0xe7ede7, roughness: 0.52, metalness: 0.05 })
  };

  scene.add(new THREE.HemisphereLight(0xffffff, 0xb6c3b9, 1.6));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
  keyLight.position.set(2.8, 4.2, 3);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0xfff0dc, 0.65);
  rimLight.position.set(-3, 2.8, -2.5);
  scene.add(rimLight);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(1.75, 64),
    new THREE.MeshBasicMaterial({ color: 0xdde5dd, transparent: true, opacity: 0.9 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.02;
  floor.position.z = -0.28;
  scene.add(floor);

  const yAxis = new THREE.Vector3(0, 1, 0);
  const tmpDirection = new THREE.Vector3();

  const addBox = (size, position, rotation, boxMaterial) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(size.x, size.y, size.z), boxMaterial);
    mesh.position.copy(position);
    mesh.rotation.set(rotation.x || 0, rotation.y || 0, rotation.z || 0);
    scene.add(mesh);
    return mesh;
  };

  const makeSphere = (radius, sphereMaterial) => new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 16), sphereMaterial);

  const makeCapsule = (radius, capsuleMaterial) => {
    const group = new THREE.Group();
    const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 1, 18), capsuleMaterial);
    const startCap = makeSphere(radius, capsuleMaterial);
    const endCap = makeSphere(radius, capsuleMaterial);
    group.add(cylinder, startCap, endCap);
    group.userData = { cylinder, startCap, endCap };
    scene.add(group);
    return group;
  };

  const setCapsule = (group, start, end) => {
    tmpDirection.subVectors(end, start);
    const length = Math.max(tmpDirection.length(), 0.001);
    group.position.copy(start).add(end).multiplyScalar(0.5);
    group.quaternion.setFromUnitVectors(yAxis, tmpDirection.normalize());
    group.userData.cylinder.scale.set(1, length, 1);
    group.userData.startCap.position.set(0, -length / 2, 0);
    group.userData.endCap.position.set(0, length / 2, 0);
  };

  const makeRail = (start, end, radius = 0.018) => {
    const rail = makeCapsule(radius, material.equipment);
    setCapsule(rail, start, end);
    return rail;
  };

  addBox(
    new THREE.Vector3(0.9, 0.1, 0.9),
    new THREE.Vector3(0, 0.32, 0.3),
    new THREE.Vector3(0, 0, 0),
    material.pad
  );
  addBox(
    new THREE.Vector3(0.86, 0.12, 0.92),
    new THREE.Vector3(0, 0.74, 0.62),
    new THREE.Vector3(-0.72, 0, 0),
    material.pad
  );
  addBox(
    new THREE.Vector3(0.62, 0.12, 0.52),
    new THREE.Vector3(0, 0.62, 0.04),
    new THREE.Vector3(0.18, 0, 0),
    material.pad
  );
  makeRail(new THREE.Vector3(-0.42, 0.3, -0.2), new THREE.Vector3(-0.42, 0.95, -1.32));
  makeRail(new THREE.Vector3(0.42, 0.3, -0.2), new THREE.Vector3(0.42, 0.95, -1.32));
  makeRail(new THREE.Vector3(-0.55, 0.34, 0.42), new THREE.Vector3(0.55, 0.34, 0.42));
  makeRail(new THREE.Vector3(-0.36, 1.02, 0.32), new THREE.Vector3(-0.82, 1.0, 0.05), 0.016);
  makeRail(new THREE.Vector3(0.36, 1.02, 0.32), new THREE.Vector3(0.82, 1.0, 0.05), 0.016);

  const footPlate = addBox(
    new THREE.Vector3(0.86, 0.62, 0.08),
    new THREE.Vector3(0, 0.88, -0.82),
    new THREE.Vector3(-0.16, 0, 0),
    material.plate
  );
  const sled = addBox(
    new THREE.Vector3(0.72, 0.16, 0.24),
    new THREE.Vector3(0, 0.42, -0.8),
    new THREE.Vector3(0, 0, 0),
    material.equipment
  );

  const path = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-0.58, 0.9, -0.58),
      new THREE.Vector3(-0.58, 0.92, -0.86),
      new THREE.Vector3(-0.58, 0.96, -1.18)
    ]),
    new THREE.LineBasicMaterial({ color: 0xd65f3f, transparent: true, opacity: 0.9 })
  );
  scene.add(path);
  const pathStart = makeSphere(0.035, material.guide);
  pathStart.position.set(-0.58, 0.9, -0.58);
  scene.add(pathStart);
  const pathEnd = makeSphere(0.035, material.guide);
  pathEnd.position.set(-0.58, 0.96, -1.18);
  scene.add(pathEnd);

  const torso = makeCapsule(0.16, material.torso);
  setCapsule(torso, new THREE.Vector3(0, 1.05, 0.24), new THREE.Vector3(0, 1.74, 0.02));
  const neck = makeCapsule(0.055, material.skin);
  setCapsule(neck, new THREE.Vector3(0, 1.72, 0.03), new THREE.Vector3(0, 1.86, -0.02));
  const head = makeSphere(0.14, material.skin);
  head.position.set(0, 1.98, -0.05);
  scene.add(head);
  const pelvis = addBox(
    new THREE.Vector3(0.45, 0.22, 0.28),
    new THREE.Vector3(0, 0.98, 0.26),
    new THREE.Vector3(-0.12, 0, 0),
    material.shorts
  );

  const limbs = [-1, 1].map((side) => {
    const x = side * 0.2;
    const shoulder = new THREE.Vector3(side * 0.22, 1.58, 0.04);
    const elbow = new THREE.Vector3(side * 0.46, 1.27, 0.12);
    const hand = new THREE.Vector3(side * 0.68, 1.02, 0.06);
    const upperArm = makeCapsule(0.043, material.skin);
    const forearm = makeCapsule(0.037, material.skin);
    setCapsule(upperArm, shoulder, elbow);
    setCapsule(forearm, elbow, hand);
    const handMesh = makeSphere(0.046, material.skin);
    handMesh.position.copy(hand);
    scene.add(handMesh);

    const thigh = makeCapsule(0.07, material.muscle);
    const shin = makeCapsule(0.052, material.skin);
    const foot = addBox(
      new THREE.Vector3(0.15, 0.08, 0.26),
      new THREE.Vector3(x, 0.85, -0.72),
      new THREE.Vector3(-0.12, 0, 0),
      material.equipment
    );
    const knee = makeSphere(0.074, material.guide);
    const ankle = makeSphere(0.052, material.skin);
    scene.add(knee, ankle);
    return { x, thigh, shin, foot, knee, ankle };
  });

  const phaseLabel = $("#demo-phase-label");
  const setCameraPreset = (preset) => {
    const presets = {
      front: new THREE.Vector3(0, 1.45, 4.0),
      side: new THREE.Vector3(3.65, 1.32, -0.55),
      back: new THREE.Vector3(0, 1.52, -4.0)
    };
    camera.position.copy(presets[preset] || presets.front);
    camera.lookAt(target);
    viewer.dataset.cameraPreset = preset;
    controls?.target.copy(target);
    controls?.update();
  };

  const resize = () => {
    const rect = viewer.querySelector(".demo-3d-stage")?.getBoundingClientRect();
    const width = Math.max(280, Math.floor(rect?.width || viewer.clientWidth || 320));
    const height = Math.max(250, Math.floor(rect?.height || 300));
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(viewer);
  resize();
  setCameraPreset("side");

  let animationFrame = 0;
  const clock = new THREE.Clock();
  const animate = () => {
    const elapsed = clock.getElapsedTime();
    const phase = (Math.sin(elapsed * 1.25) + 1) / 2;
    const press = 0.5 - Math.cos(phase * Math.PI) / 2;
    footPlate.position.z = -0.66 - press * 0.5;
    footPlate.position.y = 0.82 + press * 0.07;
    sled.position.z = footPlate.position.z + 0.05;
    sled.position.y = 0.39 + press * 0.05;
    limbs.forEach((limb) => {
      const hip = new THREE.Vector3(limb.x, 1.02, 0.2);
      const knee = new THREE.Vector3(limb.x, 0.72 + press * 0.2, -0.08 - press * 0.36);
      const ankle = new THREE.Vector3(limb.x, footPlate.position.y - 0.01, footPlate.position.z + 0.16);
      setCapsule(limb.thigh, hip, knee);
      setCapsule(limb.shin, knee, ankle);
      limb.knee.position.copy(knee);
      limb.ankle.position.copy(ankle);
      limb.foot.position.set(limb.x, ankle.y - 0.01, ankle.z - 0.08);
      limb.foot.rotation.x = -0.18 + press * 0.04;
    });
    if (phaseLabel) phaseLabel.textContent = press > 0.56 ? "坐姿腿举 · 发力推开" : "坐姿腿举 · 慢速回收";
    controls?.update();
    renderer.render(scene, camera);
    animationFrame = window.requestAnimationFrame(animate);
  };
  animate();

  state.demo3d = {
    setCameraPreset,
    cleanup() {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      controls?.dispose?.();
      renderer.dispose();
      scene.traverse((object) => {
        object.geometry?.dispose?.();
        if (Array.isArray(object.material)) object.material.forEach((item) => item.dispose?.());
        else object.material?.dispose?.();
      });
    }
  };
}

function getLogs() {
  try {
    return JSON.parse(localStorage.getItem("lixun_logs") || "[]");
  } catch {
    return [];
  }
}

function saveLogs(logs) {
  localStorage.setItem("lixun_logs", JSON.stringify(logs));
}

function normalizeLog(log) {
  return { ...log, source: log.source || (log.planId ? "planned" : "extra") };
}

function getPlans() {
  try {
    return JSON.parse(localStorage.getItem("lixun_plans") || "[]");
  } catch {
    return [];
  }
}

function savePlans(plans) {
  localStorage.setItem("lixun_plans", JSON.stringify(plans));
}

function migrateLogsIntoPlans() {
  const logs = getLogs().map(normalizeLog);
  const plans = getPlans();
  const plansByDateMap = new Map(plans.map((plan) => [plan.date, plan]));
  let changed = false;

  logs.forEach((log) => {
    if (!log.date || plansByDateMap.has(log.date)) return;
    const sameDayLogs = logs.filter((item) => item.date === log.date);
    const muscle = sameDayLogs[0]?.muscle || "全身";
    const plan = createSeedPlan(log.date, muscle, "历史训练", "30", sameDayLogs.map((item, index) => ({
      id: item.id || `migrated_${log.date}_${index}`,
      name: item.exercise,
      muscle: item.muscle || muscle,
      weight: item.weight ? `${String(item.weight).replace("kg", "")}kg` : "0kg",
      sets: item.sets || "3",
      reps: item.reps || "10-12",
      rpe: item.rpe || "7"
    })));
    plan.id = `migrated_plan_${log.date}`;
    plan.equipment = "迁移计划";
    plansByDateMap.set(log.date, plan);
    plans.push(plan);
    changed = true;
  });

  const patchedLogs = logs.map((log) => {
    const plan = plansByDateMap.get(log.date);
    if (!plan || log.planId) return log;
    changed = true;
    return { ...log, planId: plan.id, source: "planned" };
  });

  if (changed) {
    savePlans(plans);
    saveLogs(patchedLogs);
  }
}

function saveConfirmedPlan() {
  const today = getTodayKey();
  const equipmentIds = getTodayEquipmentIds();
  const equipmentNames = equipmentIds
    .map((id) => equipmentTypes.find((item) => item.id === id)?.name)
    .filter(Boolean);
  const goal = $('#plan-form select[name="goal"]').value;
  const duration = $('#plan-form select[name="duration"]').value;
  const remaining = remainingGenerations(state.membershipState || getMembershipState());
  const plan = {
    id: `plan_${today}`,
    date: today,
    muscle: state.selectedMuscle,
    equipment: equipmentNames.join("、"),
    equipmentIds,
    todayEquipmentPreference: state.todayEquipmentPreference,
    goal,
    duration,
    status: "confirmed",
    source: "ai_recommendation",
    logicTags: ["AI 私教推荐", "复合动作优先", state.bodyProfile ? "已参考档案" : "基础方案", state.todayEquipmentPreference],
    remainingGenerationsSnapshot: Number.isFinite(remaining) ? remaining : "member_unlimited",
    createdAt: new Date().toISOString(),
    actions: state.generatedPlan.map((item, index) => ({
      order: index + 1,
      id: item.id,
      name: item.name,
      muscle: item.muscle,
      region: item.region,
      equipment: item.equipment,
      source: item.source || "planned",
      sets: item.prescribedSets || item.sets,
      reps: item.prescribedReps || item.reps,
      rest: item.prescribedRest || item.rest,
      rpe: item.prescribedRpe || item.rpe,
      weight: item.prescribedWeight || estimateWeight(item)
    }))
  };
  const plans = getPlans().filter((item) => item.date !== today);
  savePlans([plan, ...plans].slice(0, 120));
  return plan;
}

function deletePlanForToday() {
  const today = getTodayKey();
  savePlans(getPlans().filter((item) => item.date !== today));
}

function logsByDate() {
  return getLogs().map(normalizeLog).reduce((groups, log) => {
    groups[log.date] = groups[log.date] || [];
    groups[log.date].push(log);
    return groups;
  }, {});
}

function dietLogsByDate() {
  return getDietLogs().reduce((groups, log) => {
    groups[log.date] = groups[log.date] || [];
    groups[log.date].push(log);
    return groups;
  }, {});
}

function bodyReportsByDate() {
  return getBodyReports().reduce((groups, report) => {
    groups[report.date] = groups[report.date] || [];
    groups[report.date].push(report);
    return groups;
  }, {});
}

function plansByDate() {
  return getPlans().reduce((groups, plan) => {
    groups[plan.date] = groups[plan.date] || [];
    groups[plan.date].push(plan);
    return groups;
  }, {});
}

function renderHistory() {
  const logs = getLogs().map(normalizeLog);
  const plans = getPlans();
  const sessions = buildTrainingSessions(logs, plans);
  renderExecutionList();
  $("#history-list").innerHTML = sessions.length
    ? sessions.map(renderTrainingSessionCard).join("")
    : `<article class="history-item"><p>暂无训练记录。</p></article>`;
  return;
  renderExecutionList();
  $("#history-list").innerHTML = logs.length
    ? logs
        .map(
          (log) => `
            <article class="history-item">
              <h3>${log.exercise}</h3>
              <p>${log.date} · ${log.muscle || "未填部位"} · ${log.weight || 0}kg · ${log.sets} 组 · ${log.reps} 次 · RPE ${log.rpe}</p>
            </article>
          `
        )
        .join("")
    : `<article class="history-item"><p>暂无训练记录。</p></article>`;
}

function buildTrainingSessions(logs, plans) {
  const sessions = new Map();
  const ensureSession = (key, date, plan = null) => {
    if (!sessions.has(key)) {
      sessions.set(key, { key, date, plan, logs: [] });
    }
    const session = sessions.get(key);
    if (plan && !session.plan) session.plan = plan;
    return session;
  };

  plans.forEach((plan) => {
    ensureSession(plan.id || `plan_${plan.date}`, plan.date, plan);
  });

  logs.forEach((log, index) => {
    const linkedPlan = plans.find((plan) => plan.id === log.planId) || null;
    const key = log.planId || `loose_${log.date}_${index}`;
    ensureSession(key, log.date, linkedPlan).logs.push(log);
  });

  return [...sessions.values()]
    .filter((session) => session.plan || session.logs.length)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.key).localeCompare(String(a.key)));
}

function deleteTrainingSession(sessionKey) {
  const logs = getLogs().map(normalizeLog);
  const plans = getPlans();
  const session = buildTrainingSessions(logs, plans).find((item) => item.key === sessionKey);
  if (!session) return;
  const title = session.plan
    ? `${session.plan.date} 的${session.plan.muscle}训练计划`
    : `${session.date} 的临时训练记录`;
  showInlineConfirm({
    title: "删除训练记录",
    message: `${title}会从记录页和日历轨迹中移除。`,
    confirmText: "删除",
    action: () => {
      if (session.plan?.id) {
        const planId = session.plan.id;
        savePlans(plans.filter((plan) => plan.id !== planId));
        saveLogs(logs.filter((log) => log.planId !== planId));
        deleteExecutionDraft(planId);
      } else {
        const looseLogIds = new Set(session.logs.map((log) => log.id));
        saveLogs(logs.filter((log) => !looseLogIds.has(log.id)));
      }

      renderHistory();
      renderProfile();
    }
  });
}

function getSessionActionRows(session) {
  const logsByName = new Map(session.logs.map((log) => [log.exercise, log]));
  if (session.plan?.actions?.length) {
    return session.plan.actions.map((action) => {
      const log = logsByName.get(action.name);
      return {
        name: action.name,
        muscle: action.muscle,
        weight: log?.weight || String(action.weight || "").replace("kg", ""),
        sets: log?.sets || action.sets,
        reps: log?.reps || action.reps,
        rpe: log?.rpe || action.rpe,
        done: Boolean(log) || session.plan.status === "completed",
        source: action.source || log?.source || "planned"
      };
    });
  }
  return session.logs.map((log) => ({
    name: log.exercise,
    muscle: log.muscle,
    weight: log.weight,
    sets: log.sets,
    reps: log.reps,
    rpe: log.rpe,
    done: true,
    source: log.source || "extra"
  }));
}

function renderTrainingSessionCard(session) {
  const rows = getSessionActionRows(session);
  const completedRows = rows.filter((row) => row.done).length;
  const completedSets = rows.reduce((sum, row) => sum + (row.done ? Number(row.sets || 0) : 0), 0);
  const muscles = [...new Set(rows.map((row) => row.muscle).filter(Boolean))];
  const duration = session.plan?.duration ? `${session.plan.duration} 分钟` : "临时记录";
  const title = `${session.plan?.muscle || muscles.join("、") || "额外训练"} · ${duration}`;
  const equipment = session.plan?.equipment || "额外动作";
  const statusText = session.plan?.status === "completed" || completedRows ? "已归档" : "已确认";
  const detailsOpen = session.date === getTodayKey() ? " open" : "";
  return `
    <details class="history-session"${detailsOpen}>
      <summary class="history-session-trigger">
        <span>
          <small>${escapeHtml(session.date)} · ${statusText}</small>
          <strong>${escapeHtml(title)}</strong>
          <em>${escapeHtml(session.plan?.goal || "历史训练")}</em>
        </span>
      </summary>
      <div class="history-session-body">
        <p class="plan-note">${rows.length} 个动作 · ${completedSets || "--"} 组 · ${escapeHtml(equipment)} · 完成 ${completedRows}/${rows.length}</p>
        <div class="plan-action-list compact">
          ${rows
            .map(
              (row, index) => `
                <span class="${row.done ? "done" : ""}">
                  ${index + 1}. ${escapeHtml(row.name)} · ${escapeHtml(row.muscle || "未填部位")} · ${escapeHtml(row.weight || "0")}kg · ${escapeHtml(row.sets || "0")} 组 · ${escapeHtml(row.reps || "--")} 次 · RPE ${escapeHtml(row.rpe || "--")}${row.source === "extra" ? " · 额外增加" : ""}
                </span>
              `
            )
            .join("")}
        </div>
        <div class="record-item-actions">
          <button class="ghost-button danger" type="button" data-delete-session="${escapeHtml(session.key)}">删除记录</button>
        </div>
      </div>
    </details>
  `;
}

function renderExecutionList() {
  const today = getTodayKey();
  const plan = getPlans().find((item) => item.date === today);
  if (!plan) {
    $("#execution-list").innerHTML = `
      <article class="plan-card execution-summary">
        <p class="label">尚未生成今日计划</p>
        <h3>先生成今日计划</h3>
        <button class="primary-button" type="button" data-jump="plan">去生成计划</button>
      </article>
    `;
    return;
  }
  const isCompleted = plan.status === "completed";
  const draft = getExecutionDraft(plan.id);
  const totalSets = plan.actions.reduce((sum, action) => sum + Number(action.sets || 0), 0);
  const doneSets = Object.values(draft).flat().filter((set) => set?.done).length;
  const completedActions = plan.actions.filter((action) => isExecutionActionDone(action, draft[action.id] || [], isCompleted)).length;
  $("#execution-list").innerHTML = `
    <article class="plan-card execution-summary ${isCompleted ? "done" : ""}">
      <p class="label">${isCompleted ? "今日已完成" : "今日计划已保存"}</p>
      <h3>${plan.muscle} · ${plan.goal} · ${plan.duration} 分钟</h3>
      <div class="meta-row">
        <span class="tag">动作 ${completedActions} / ${plan.actions.length}</span>
        <span class="tag">组数 ${doneSets} / ${totalSets}</span>
        <span class="tag">${isCompleted ? "已归档" : "训练中"}</span>
      </div>
      <p class="plan-note">${isCompleted ? "已完成。" : "点选完成组数；训练结束后完成今日计划。"}</p>
    </article>
    ${plan.actions.map((action) => renderExecutionAction(action, draft[action.id] || [], isCompleted)).join("")}
    <article class="execution-footer">
      <button class="${isCompleted ? "ghost-button" : "primary-button"}" type="button" data-complete-plan="${plan.id}" ${isCompleted ? "disabled" : ""}>${isCompleted ? "已完成今日训练" : "完成今日计划"}</button>
    </article>
  `;
}

function isExecutionActionDone(action, savedSets = [], isCompleted = false) {
  if (isCompleted) return true;
  const count = Math.max(1, Number(action.sets || 1));
  return savedSets.slice(0, count).filter((set) => set?.done).length >= count;
}

function isPlanDraftComplete(plan, draft = {}) {
  return Boolean(plan?.actions?.length) && plan.actions.every((action) => isExecutionActionDone(action, draft[action.id] || [], false));
}

function refreshExecutionAfterDraftChange(plan) {
  const draft = getExecutionDraft(plan.id);
  if (isPlanDraftComplete(plan, draft)) {
    completeTodayPlan(plan.id);
    return;
  }
  renderExecutionList();
}

function renderExecutionAction(action, savedSets = [], isCompleted = false) {
  const actionDone = isExecutionActionDone(action, savedSets, isCompleted);
  const extraLabel = action.source === "extra" ? "额外增加 · " : "";
  return `
    <article class="history-item execution-action ${actionDone ? "done" : ""}">
      <header>
        <div>
          <p class="label">${actionDone ? "已完成" : "未完成"} · ${extraLabel}${action.muscle} · ${action.equipment || "计划动作"}</p>
          <h3>${action.order}. ${action.name}</h3>
        </div>
        <div class="card-actions">
          <button class="ghost-button" type="button" data-toggle-action="${action.id}" ${isCompleted ? "disabled" : ""}>${actionDone ? "已完成" : "完成动作"}</button>
          <button class="ghost-button" type="button" data-detail="${action.id}" data-from="plan">教学</button>
        </div>
      </header>
      <p class="plan-note">目标 ${action.sets} 组 · 每组 ${action.reps} · 参考 ${action.weight || "待定"}</p>
      <div class="set-list">
        ${renderExecutionSetRows(action, savedSets, isCompleted)}
      </div>
    </article>
  `;
}

function renderExecutionSetRows(action, savedSets = [], isCompleted = false) {
  const count = Math.max(1, Number(action.sets || 1));
  return Array.from({ length: count }, (_, index) => {
    const set = savedSets[index] || {};
    const done = Boolean(set.done || isCompleted);
    return `
      <div class="set-row ${done ? "done" : ""}">
        <button class="set-check" type="button" data-toggle-set="${action.id}" data-set-index="${index}" ${isCompleted ? "disabled" : ""}>${done ? "✓" : index + 1}</button>
        <span class="set-summary">第 ${index + 1} 组</span>
        <span class="set-status">${done ? "已完成" : "未完成"}</span>
      </div>
    `;
  }).join("");
}

function completeTodayPlan(id) {
  const today = getTodayKey();
  const plan = getPlans().find((item) => item.date === today);
  if (!plan || plan.id !== id) return;
  const logs = getLogs();
  const completedAt = new Date().toISOString();
  const draft = getExecutionDraft(plan.id);
  const planLogs = plan.actions.map((action) => {
    const setRecords = draft[action.id] || [];
    const completedSetCount = setRecords.filter((set) => set?.done).length;
    return {
      date: today,
      planId: plan.id,
      planStatus: "completed",
      source: action.source === "extra" ? "extra" : "planned",
      completedAt,
      muscle: action.muscle,
      exercise: action.name,
      weight: String(action.weight || "").replace("kg", ""),
      sets: completedSetCount,
      reps: action.reps,
      rpe: action.rpe,
      setRecords
    };
  });
  const otherLogs = logs.filter((log) => !(log.date === today && log.planId === plan.id));
  saveLogs([...planLogs, ...otherLogs].slice(0, 120));
  savePlans(getPlans().map((item) => (item.id === plan.id ? { ...item, status: "completed", completedAt } : item)));
  renderHistory();
  renderProfile();
}

function renderProfile() {
  renderAccountPanel();
  renderProfileServiceBadges();
  renderBodyFigureCard();
  renderBodyTypeCard();
  renderSegmentAnalysis();
  renderProfileStats();
  renderProfileIdentity();
  renderBodyMetrics();
  placeBodyProfileEditor();
  renderTrainedEquipment();
  renderGymProfile();
  renderBodyProfile();
  renderBodyRecords();
  renderDietLogs();
  renderCalendar();
  renderSelectedDay();
  renderSummaries();
}

function getLatestBodyReport() {
  return (state.bodyReports?.length ? state.bodyReports : getBodyReports())[0] || null;
}

function getBodyRecordBase() {
  const latestReport = getLatestBodyReport();
  const profile = state.bodyProfile || {};
  return {
    date: latestReport?.date || profile.updatedAt?.slice(0, 10) || "未记录",
    weight: latestReport?.weight || profile.weight || "--",
    waist: latestReport?.waist || profile.waist || "--",
    bodyFatRate: latestReport?.bodyFatRate || profile.bodyFatRate || "--",
    muscleMass: latestReport?.muscleMass || profile.muscleMass || "--",
    visceralFat: latestReport?.visceralFat || "--",
    bodyScore: latestReport?.bodyScore || "--",
    note: latestReport?.note || ""
  };
}

function renderBodyFigureCard() {
  const container = $("#body-figure-card");
  if (!container) return;
  const base = getBodyRecordBase();
  const bodyType = getBodyTypeModel();
  container.innerHTML = `
    <div class="body-figure-card-main">
      <div class="body-figure-visual" aria-hidden="true">
        <img class="body-scan-image" src="assets/media/body-scan-athlete.png" alt="" loading="lazy" />
        <div class="segment-label left-arm">左上肢</div>
        <div class="segment-label right-arm">右上肢</div>
        <div class="segment-label trunk">躯干</div>
        <div class="segment-label left-leg">左下肢</div>
        <div class="segment-label right-leg">右下肢</div>
      </div>
      <div class="body-figure-copy">
        <p class="label">个人中心</p>
        <h2>${escapeHtml(bodyType.type)}</h2>
        <p>${escapeHtml(bodyType.summary)}</p>
        <div class="body-score-row">
          <strong>${escapeHtml(base.bodyScore)}</strong>
          <span>体测分数</span>
          <small>最近 ${escapeHtml(base.date)}</small>
        </div>
      </div>
    </div>
    <div class="body-figure-metrics">
      <span><b>${escapeHtml(base.weight)}</b>kg<small>体重</small></span>
      <span><b>${escapeHtml(base.waist)}</b>cm<small>腰围</small></span>
      <span><b>${escapeHtml(base.bodyFatRate)}</b>%<small>体脂</small></span>
      <span><b>${escapeHtml(base.muscleMass)}</b>kg<small>肌肉量</small></span>
    </div>
  `;
}

function renderBodyTypeCard() {
  const container = $("#body-type-card");
  if (!container) return;
  const model = getBodyTypeModel();
  const metricItems = [
    ["BMI", model.metrics.bmi ?? "--", "18.5-24.9 常用参考"],
    ["腰高比", model.metrics.waistHeightRatio ?? "--", "< 0.50 更理想"],
    ["体脂率", model.metrics.bodyFatRate ? `${model.metrics.bodyFatRate}%` : "--", "按性别区间参考"],
    ["肌肉量", model.metrics.muscleMass ? `${model.metrics.muscleMass}kg` : "--", "结合体重观察"]
  ];
  container.innerHTML = `
    <div class="body-type-hero ${model.tone}">
      <p class="label">体型判定</p>
      <h3>${escapeHtml(model.type)}</h3>
      <p>${escapeHtml(model.summary)}</p>
      <strong>${escapeHtml(model.trainingFocus)}</strong>
    </div>
    <div class="body-type-metric-grid">
      ${metricItems
        .map(
          ([label, value, note]) => `
            <article>
              <span>${escapeHtml(label)}</span>
              <strong>${escapeHtml(value)}</strong>
              <small>${escapeHtml(note)}</small>
            </article>
          `
        )
        .join("")}
    </div>
    <div class="body-reference-list">
      ${model.references.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
    </div>
  `;
}

function getSegmentAnalysisModel() {
  const base = getBodyRecordBase();
  const muscle = Number(base.muscleMass || 0);
  const fat = Number(base.bodyFatRate || 0);
  const score = Number(base.bodyScore || 78);
  const muscleBias = Number.isFinite(muscle) && muscle ? Math.max(-8, Math.min(10, (muscle - 32) * 1.6)) : 0;
  const fatBias = Number.isFinite(fat) && fat ? Math.max(-10, Math.min(12, fat - 18)) : 0;
  const scoreBias = Number.isFinite(score) ? (score - 78) / 6 : 0;
  const segments = [
    { key: "left-arm", label: "左上肢", muscle: 3.7 + muscleBias * 0.03, fat: 0.7 + fatBias * 0.02, ratio: 104 + scoreBias },
    { key: "right-arm", label: "右上肢", muscle: 3.8 + muscleBias * 0.03, fat: 0.7 + fatBias * 0.02, ratio: 105 + scoreBias },
    { key: "trunk", label: "躯干", muscle: 28.2 + muscleBias * 0.18, fat: 7.9 + fatBias * 0.12, ratio: 103 + scoreBias },
    { key: "left-leg", label: "左下肢", muscle: 9.9 + muscleBias * 0.07, fat: 2.3 + fatBias * 0.04, ratio: 104 + scoreBias },
    { key: "right-leg", label: "右下肢", muscle: 10 + muscleBias * 0.07, fat: 2.3 + fatBias * 0.04, ratio: 104 + scoreBias }
  ];
  return segments.map((item) => ({
    ...item,
    muscle: roundMetric(Math.max(0.5, item.muscle), 1),
    fat: roundMetric(Math.max(0.1, item.fat), 1),
    ratio: roundMetric(item.ratio, 1)
  }));
}

function renderSegmentAnalysis() {
  const container = $("#segment-analysis-card");
  if (!container) return;
  const segments = getSegmentAnalysisModel();
  container.innerHTML = `
    <div class="section-head">
      <div>
        <p class="label">节段分析</p>
        <h3>身体各部位估算</h3>
      </div>
    </div>
    <div class="segment-analysis-layout">
      <div class="segment-body-map" aria-hidden="true">
        <img class="body-scan-image" src="assets/media/body-scan-athlete.png" alt="" loading="lazy" />
        ${segments.map((item) => `<span class="segment-dot ${item.key}">${escapeHtml(item.label)}</span>`).join("")}
      </div>
      <div class="segment-metric-list">
        ${segments
          .map(
            (item) => `
              <article>
                <strong>${escapeHtml(item.label)}</strong>
                <span>肌肉 ${escapeHtml(item.muscle)}kg</span>
                <span>脂肪 ${escapeHtml(item.fat)}kg</span>
                <small>${escapeHtml(item.ratio)}%</small>
              </article>
            `
          )
          .join("")}
      </div>
    </div>
    <p class="plan-note">节段数据为原型估算值，后续可接入体测报告或智能秤数据。</p>
  `;
}

function renderAccountPanel() {
  const container = $("#account-panel");
  if (!container) return;
  const session = state.userSession || getUserSession();
  const membership = state.membershipState || getMembershipState();
  const skipped = state.onboardingState?.profileSkipped;
  const loggedIn = isWechatLoggedIn(session);
  container.innerHTML = `
    <button class="account-row account-login-entry" type="button" data-session-login>
      <div>
        <p class="label">微信账号</p>
        <h3>${escapeHtml(loggedIn ? session.nickname || "微信用户" : "点击登录")}</h3>
      </div>
      <span class="account-badge ${loggedIn ? "" : "muted"}">${loggedIn ? (session.phoneBound ? "已绑定" : "已登录") : "未登录"}</span>
    </button>
    <div class="account-row">
      <div>
        <p class="label">会员状态</p>
        <h3>${membership.tier === "member" ? "会员已开通" : `剩余 ${remainingGenerations(membership)} 次`}</h3>
      </div>
      <button class="ghost-button" type="button" data-membership-toggle>${membership.tier === "member" ? "管理会员" : "开通会员"}</button>
    </div>
    <div class="account-row">
      <div>
        <p class="label">档案引导</p>
        <h3>${state.bodyProfile ? "已填写档案" : skipped ? "已跳过，使用基础推荐" : "可跳过"}</h3>
      </div>
      <button class="ghost-button" type="button" id="account-skip-profile">${state.bodyProfile ? "查看档案" : "跳过档案"}</button>
    </div>
  `;
  const sessionEntry = $("#session-entry");
  if (sessionEntry) {
    sessionEntry.textContent = loggedIn ? session.nickname || "微信用户" : "微信登录";
    sessionEntry.setAttribute("aria-label", loggedIn ? "查看微信账号" : "微信登录");
  }
  renderPlanMembershipStrip();
}

function renderProfileServiceBadges() {
  const bodyRecordsCount = $("#body-records-nav-count");
  if (bodyRecordsCount) bodyRecordsCount.textContent = `${getBodyReports().length} 份`;
}

function openWechatLoginSheet() {
  closeSubpage();
  const sheet = $("#wechat-login-sheet");
  if (!sheet) return;
  sheet.hidden = false;
  sheet.classList.add("active");
}

function closeWechatLoginSheet() {
  const sheet = $("#wechat-login-sheet");
  if (!sheet) return;
  sheet.classList.remove("active");
  sheet.hidden = true;
}

function completeWechatLogin(options = {}) {
  const current = isWechatLoggedIn(state.userSession) ? state.userSession : getDefaultUserSession();
  saveUserSession({
    ...current,
    phoneBound: Boolean(options.phoneBound ?? current.phoneBound),
    cloudSynced: true,
    updatedAt: new Date().toISOString()
  });
  renderAccountPanel();
  closeWechatLoginSheet();
}

function restoreActivePortal() {
  const portal = state.activePortal;
  if (!portal?.nodeId) return;
  const node = document.getElementById(portal.nodeId);
  const marker = document.querySelector(`[data-portal-home="${portal.nodeId}"]`);
  if (node && marker) marker.replaceWith(node);
  if (node?.tagName === "DETAILS") {
    node.open = false;
    delete node.dataset.profileFocus;
  }
  state.activePortal = null;
}

function closeSubpage() {
  const layer = $("#subpage-layer");
  const content = $("#subpage-content");
  restoreActivePortal();
  if (content) content.innerHTML = "";
  if (layer) {
    layer.classList.remove("active");
    layer.hidden = true;
  }
}

function openSubpage({ node, title = "详情", eyebrow = "力训", focus = "" } = {}) {
  if (!node) return;
  closeWechatLoginSheet();
  closeSubpage();
  const layer = $("#subpage-layer");
  const titleNode = $("#subpage-title");
  const eyebrowNode = $("#subpage-eyebrow");
  const content = $("#subpage-content");
  if (!layer || !content) return;
  const marker = document.createElement("span");
  marker.hidden = true;
  marker.dataset.portalHome = node.id;
  node.before(marker);
  if (node.tagName === "DETAILS") {
    node.open = true;
    if (focus) node.dataset.profileFocus = focus;
  }
  content.append(node);
  state.activePortal = { nodeId: node.id };
  if (titleNode) titleNode.textContent = title;
  if (eyebrowNode) eyebrowNode.textContent = eyebrow;
  layer.hidden = false;
  window.setTimeout(() => layer.classList.add("active"), 0);
}

function openSubpageTarget(selector, title, eyebrow) {
  const node = $(selector);
  if (!node) return;
  openSubpage({ node, title, eyebrow });
}

function renderProfileIdentity() {
  const container = $("#profile-identity-card");
  if (!container) return;
  const profile = state.bodyProfile;
  if (!profile) {
    container.innerHTML = `
      <p class="label">个人信息</p>
      <h3>力训用户</h3>
    `;
    return;
  }
  const preferred = equipmentTypes.find((item) => item.id === profile.preferredEquipment)?.name || "未填";
  const experienceLabel = getTrainingLevelLabel(getTrainingLevel(profile));
  container.innerHTML = `
    <p class="label">个人信息</p>
    <h3>${escapeHtml(profile.nickname || "力训用户")}</h3>
    <div class="profile-tag-row">
      <span>${escapeHtml(profile.sex || "未填性别")}</span>
      <span>${escapeHtml(profile.age || "--")} 岁</span>
      <span>${experienceLabel}</span>
    </div>
    <div class="profile-tag-row">
      <span>${escapeHtml(profile.goal || "新手入门")}</span>
      <span>每周 ${escapeHtml(profile.frequency || "3")} 天</span>
      <span>${escapeHtml(preferred)}</span>
    </div>
  `;
}

function renderBodyMetrics() {
  const container = $("#body-metrics-card");
  if (!container) return;
  const profile = state.bodyProfile;
  const skipped = state.onboardingState?.profileSkipped;
  if (!profile) {
    container.innerHTML = `
      <div class="profile-section-head">
        <div>
          <p class="label">身体档案</p>
          <h3>${skipped ? "已跳过，使用基础推荐" : "待填写身体指标"}</h3>
        </div>
      </div>
      <p class="plan-note">完善后推荐更准。</p>
      <div class="profile-card-actions">
        <button class="primary-button" type="button" data-open-body-settings>编辑身体数据</button>
        <button class="ghost-button" type="button" data-skip-profile-card>${skipped ? "继续基础推荐" : "跳过档案"}</button>
      </div>
    `;
    return;
  }
  const metrics = [
    ["身高", profile.height ? `${profile.height}cm` : "--"],
    ["体重", profile.weight ? `${profile.weight}kg` : "--"],
    ["体脂", profile.bodyFatRate ? `${profile.bodyFatRate}%` : "--"],
    ["肌肉量", profile.muscleMass ? `${profile.muscleMass}kg` : "--"]
  ];
  container.innerHTML = `
    <div class="profile-section-head">
      <div>
        <p class="label">身体档案</p>
        <h3>身体指标</h3>
      </div>
      <button class="ghost-button" type="button" data-open-body-settings>编辑</button>
    </div>
    <div class="metric-grid">
      ${metrics.map(([label, value]) => `<div><span>${label}</span><strong>${escapeHtml(value)}</strong></div>`).join("")}
    </div>
  `;
}

function placeBodyProfileEditor() {
  const basicPanelBody = $("#profile-basic-panel .profile-module-body");
  const assessmentPanelBody = $("#body-assessment-panel .profile-module-body");
  const settings = $("#body-settings");
  const result = $("#body-result");
  if (basicPanelBody && settings && !basicPanelBody.contains(settings)) basicPanelBody.append(settings);
  if (assessmentPanelBody && result && !assessmentPanelBody.contains(result)) assessmentPanelBody.append(result);
}

function openBodySettings() {
  openProfilePanel("body-settings");
}

function closeSiblingProfilePanels(target) {
  const profileScreen = $('.screen[data-screen="profile"]');
  if (!profileScreen || !target) return;
  profileScreen.querySelectorAll("details").forEach((panel) => {
    if (panel !== target && !target.contains(panel) && !panel.contains(target)) panel.open = false;
  });
}

function openProfilePanel(panelName = "body-records") {
  const map = {
    "body-assessment": { selector: "#body-assessment-panel", title: "体型判定", eyebrow: "身体管理" },
    "profile-basic": { selector: "#profile-basic-panel", title: "个人资料", eyebrow: "个人中心" },
    "body-records": { selector: "#body-records-panel", title: "体测报告", eyebrow: "身体管理" },
    "diet-log": { selector: "#diet-log-panel", title: "饮食记录", eyebrow: "个人中心" },
    "training-calendar": { selector: "#training-calendar-panel", title: "训练轨迹", eyebrow: "记录与总结" },
    "body-settings": { selector: "#body-settings", title: "身体档案", eyebrow: "身体管理", focus: "body-settings" },
    "gym-profile": { selector: "#gym-profile-panel", title: "我的健身房", eyebrow: "个人中心", focus: "gym-profile" }
  };
  const meta = map[panelName] || map["body-records"];
  const target = $(meta.selector);
  if (!target) return;
  let topPanel = target.closest("details");
  if (panelName === "body-settings" || panelName === "gym-profile") {
    topPanel = $("#profile-basic-panel");
  }
  if (topPanel) closeSiblingProfilePanels(topPanel);
  $$(".screen[data-screen='profile'] details").forEach((panel) => {
    if (panel !== topPanel) delete panel.dataset.profileFocus;
  });
  if (topPanel && meta.focus) {
    topPanel.dataset.profileFocus = meta.focus;
  } else if (topPanel) {
    delete topPanel.dataset.profileFocus;
  }
  let parentDetails = target.parentElement?.closest?.("details");
  while (parentDetails) {
    parentDetails.open = true;
    parentDetails = parentDetails.parentElement?.closest?.("details");
  }
  if (target.tagName === "DETAILS") target.open = true;
  if (panelName === "body-settings" || panelName === "gym-profile") target.open = true;
  openSubpage({ node: topPanel || target, title: meta.title, eyebrow: meta.eyebrow, focus: meta.focus });
}

function openPageSection(selector) {
  const target = $(selector);
  if (!target) return;
  let scrollTarget = target;
  let parentDetails = target.closest("details");
  while (parentDetails) {
    parentDetails.open = true;
    scrollTarget = parentDetails;
    parentDetails = parentDetails.parentElement?.closest?.("details");
  }
  if (target.hidden) {
    if (selector === "#review-panel" && state.generatedPlan.length) {
      ensurePlanReviewVisible();
    } else if (selector === "#active-plan" && state.planConfirmed) {
      renderActivePlan();
    } else {
      scrollTarget = $("#plan-form") || scrollTarget;
    }
  }
  scrollTarget.scrollIntoView({ block: "start", behavior: "smooth" });
}

function getTrainedEquipmentStats() {
  const stats = new Map();
  getPlans().forEach((plan) => {
    (plan.actions || []).forEach((action) => {
      getExerciseEquipmentNames(action).forEach((name) => {
        if (!name) return;
        const current = stats.get(name) || { name, count: 0, lastDate: plan.date };
        current.count += 1;
        current.lastDate = current.lastDate > plan.date ? current.lastDate : plan.date;
        stats.set(name, current);
      });
    });
  });
  getLogs()
    .map(normalizeLog)
    .forEach((log) => {
      const action = { id: log.exerciseId, name: log.exercise, exercise: log.exercise, equipment: log.equipment };
      getExerciseEquipmentNames(action).forEach((name) => {
        if (!name) return;
        const current = stats.get(name) || { name, count: 0, lastDate: log.date };
        current.count += 1;
        current.lastDate = current.lastDate > log.date ? current.lastDate : log.date;
        stats.set(name, current);
      });
    });
  return [...stats.values()].sort((a, b) => b.count - a.count || b.lastDate.localeCompare(a.lastDate));
}

function renderTrainedEquipment() {
  const container = $("#trained-equipment-card");
  if (!container) return;
  const stats = getTrainedEquipmentStats().slice(0, 5);
  container.innerHTML = `
    <p class="label">训练过的器械</p>
    ${
      stats.length
        ? `<div class="equipment-usage-list">${stats
            .map((item) => `<div><strong>${escapeHtml(item.name)}</strong><span>${item.count} 次 · 最近 ${escapeHtml(item.lastDate)}</span></div>`)
            .join("")}</div>`
        : `<h3>暂无器械记录</h3>`
    }
  `;
}

function renderGymProfile() {
  const container = $("#gym-equipment-choices");
  if (!container) return;
  const selected = state.gymProfile?.availableEquipmentIds?.length ? state.gymProfile.availableEquipmentIds : getAvailableEquipmentIds();
  const saved = Boolean(state.gymProfile?.updatedAt);
  const panel = $("#gym-profile-panel");
  const summary = $("#gym-profile-summary");
  const selectedNames = selected
    .map((id) => equipmentTypes.find((item) => item.id === id)?.name)
    .filter(Boolean);
  if (summary) {
    summary.textContent = saved
      ? `已选 ${selectedNames.length} 类 · ${selectedNames.slice(0, 3).join("、")}${selectedNames.length > 3 ? "等" : ""}`
      : `默认 ${selectedNames.length} 类`;
  }
  if (panel && !panel.dataset.initialized) {
    panel.open = !saved;
    panel.dataset.initialized = "true";
  }
  container.innerHTML = equipmentTypes
    .map(
      (item) => `
        <button class="gym-equipment-chip ${selected.includes(item.id) ? "active" : ""}" type="button" data-gym-equipment="${item.id}">
          <span class="check-mark"></span>
          <strong>${item.name}</strong>
          <small>${item.note}</small>
        </button>
      `
    )
    .join("");
}

function renderProfileStats() {
  const logs = getLogs().map(normalizeLog);
  const plans = getPlans();
  const days = new Set(logs.map((log) => log.date)).size;
  const monthKey = `${state.calendarDate.getFullYear()}-${String(state.calendarDate.getMonth() + 1).padStart(2, "0")}`;
  const monthLogs = logs.filter((log) => log.date.startsWith(monthKey));
  const monthPlans = plans.filter((plan) => plan.date.startsWith(monthKey));
  $("#profile-stats").innerHTML = `
    <article><strong>${days}</strong><span>完成天数</span></article>
    <article><strong>${plans.length}</strong><span>计划数</span></article>
    <article><strong>${logs.length}</strong><span>动作记录</span></article>
    <article><strong>${new Set([...monthLogs.map((log) => log.date), ...monthPlans.map((plan) => plan.date)]).size}</strong><span>${state.calendarDate.getMonth() + 1}月轨迹</span></article>
  `;
}

function renderCalendar() {
  const year = state.calendarDate.getFullYear();
  const month = state.calendarDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const groups = logsByDate();
  const planGroups = plansByDate();
  const dietGroups = dietLogsByDate();
  const reportGroups = bodyReportsByDate();
  $("#calendar-title").textContent = `${year} 年 ${month + 1} 月`;

  const cells = [];
  for (let i = 0; i < startOffset; i += 1) {
    cells.push(`<span class="calendar-empty"></span>`);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    const key = toDateKey(date);
    const count = groups[key]?.length || 0;
    const planCount = planGroups[key]?.length || 0;
    const dietCount = dietGroups[key]?.length || 0;
    const reportCount = reportGroups[key]?.length || 0;
    const marker = planCount ? "训" : dietCount ? "食" : reportCount ? "体" : count;
    cells.push(`
      <button class="calendar-day ${count ? "has-log" : ""} ${planCount ? "has-plan" : ""} ${dietCount ? "has-diet" : ""} ${reportCount ? "has-report" : ""} ${state.selectedDate === key ? "active" : ""}" type="button" data-calendar-date="${key}">
        <span>${day}</span>
        ${count || planCount || dietCount || reportCount ? `<small>${marker}</small>` : ""}
      </button>
    `);
    continue;
    cells.push(`
      <button class="calendar-day ${count ? "has-log" : ""} ${planCount ? "has-plan" : ""} ${state.selectedDate === key ? "active" : ""}" type="button" data-calendar-date="${key}">
        <span>${day}</span>
        ${count || planCount ? `<small>${planCount ? "计" : count}</small>` : ""}
      </button>
    `);
  }
  $("#calendar-grid").innerHTML = cells.join("");
}

function renderSelectedDay() {
  const groups = logsByDate();
  const planGroups = plansByDate();
  const dietGroups = dietLogsByDate();
  const reportGroups = bodyReportsByDate();
  const items = groups[state.selectedDate] || [];
  const plans = planGroups[state.selectedDate] || [];
  const dietItems = dietGroups[state.selectedDate] || [];
  const bodyReports = reportGroups[state.selectedDate] || [];
  $("#selected-day-title").textContent = state.selectedDate;
  const selectedDayHtml = renderSelectedDayTimeline(plans, items, dietItems, bodyReports);
  $("#selected-day-list").innerHTML = selectedDayHtml || `<article class="history-item"><p>这一天还没有训练计划、完成记录或饮食记录。</p></article>`;
  return;
  const planHtml = plans
    .map(
      (plan) => `
        <article class="history-item plan-history">
          <p class="label">已确认计划</p>
          <h3>${plan.muscle} · ${plan.goal} · ${plan.duration} 分钟</h3>
          <p>${plan.equipment}；${plan.actions.length} 个动作。</p>
          <div class="plan-action-list">
            ${plan.actions.map((action) => `<span>${action.order}. ${action.name}</span>`).join("")}
          </div>
        </article>
      `
    )
    .join("");
  const logHtml = items
    .map(
      (log) => {
        const sourceLabel = log.source === "extra" ? "额外增加" : "计划完成";
        return `
        <article class="history-item">
          <p class="label">${sourceLabel}</p>
          <h3>${log.exercise}</h3>
          <p>${log.muscle || "未填部位"} · ${log.weight || 0}kg · ${log.sets} 组 · ${log.reps} 次 · RPE ${log.rpe}</p>
        </article>
      `;
      }
    )
    .join("");
  $("#selected-day-list").innerHTML = planHtml || logHtml ? planHtml + logHtml : `<article class="history-item"><p>这一天还没有训练计划或完成记录。</p></article>`;
}

function renderSelectedDayTimeline(plans = [], logs = [], dietItems = [], bodyReports = []) {
  const planHtml = plans
    .map(
      (plan) => `
        <article class="history-item plan-history">
          <p class="label">训练计划</p>
          <h3>${escapeHtml(plan.muscle)} · ${escapeHtml(plan.goal)} · ${escapeHtml(plan.duration)} 分钟</h3>
          <p>${escapeHtml(plan.equipment || "未指定器械")}；${plan.actions.length} 个动作。</p>
          <div class="plan-action-list">
            ${plan.actions.map((action) => `<span>${escapeHtml(action.order)}. ${escapeHtml(action.name)}</span>`).join("")}
          </div>
        </article>
      `
    )
    .join("");

  const logHtml = logs
    .map(
      (log) => `
        <article class="history-item">
          <p class="label">${log.source === "extra" ? "额外增加" : "训练完成"}</p>
          <h3>${escapeHtml(log.exercise)}</h3>
          <p>${escapeHtml(log.muscle || "未填部位")} · ${escapeHtml(log.weight || 0)}kg · ${escapeHtml(log.sets)} 组 · ${escapeHtml(log.reps)} 次 · RPE ${escapeHtml(log.rpe)}</p>
        </article>
      `
    )
    .join("");

  const dietHtml = dietItems.length
    ? `
      <article class="history-item diet-day-history">
        <p class="label">当天饮食</p>
        <h3>${dietItems.length} 餐记录</h3>
        <div class="diet-day-summary">
          ${renderDietDaySummary(dietItems)}
        </div>
        <div class="diet-day-list">
          ${dietItems.map(renderDietDayItem).join("")}
        </div>
      </article>
    `
    : "";

  const reportHtml = bodyReports.length
    ? `
      <article class="history-item body-report-history">
        <p class="label">体测报告</p>
        <h3>${bodyReports.length} 份身体记录</h3>
        <div class="body-report-list compact">
          ${bodyReports.map(renderBodyReportItem).join("")}
        </div>
      </article>
    `
    : "";

  return planHtml + logHtml + dietHtml + reportHtml;
}

function renderDietDaySummary(items) {
  const sum = (field) => items.reduce((total, item) => total + Number(item[field] || 0), 0);
  return `
    <span>${sum("calories")} kcal</span>
    <span>P ${sum("protein")}g</span>
    <span>C ${sum("carbs")}g</span>
    <span>F ${sum("fat")}g</span>
    <span>水 ${sum("water")}ml</span>
  `;
}

function renderDietDayItem(item) {
  return `
    <div class="diet-day-item">
      <strong>${escapeHtml(item.meal)} · ${escapeHtml(item.content)}</strong>
      <span>${escapeHtml(item.calories || 0)} kcal · P ${escapeHtml(item.protein || 0)}g · C ${escapeHtml(item.carbs || 0)}g · F ${escapeHtml(item.fat || 0)}g · 水 ${escapeHtml(item.water || 0)}ml</span>
      ${item.note ? `<em>${escapeHtml(item.note)}</em>` : ""}
    </div>
  `;
}

function renderSummaries() {
  const logs = getLogs().map(normalizeLog);
  const plans = getPlans();
  const selected = dateFromKey(state.selectedDate);
  const dayOfWeek = (selected.getDay() + 6) % 7;
  const weekStart = new Date(selected);
  weekStart.setDate(selected.getDate() - dayOfWeek);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  const weekLogs = logs.filter((log) => {
    const date = dateFromKey(log.date);
    return date >= weekStart && date <= weekEnd;
  });
  const weekPlans = plans.filter((plan) => {
    const date = dateFromKey(plan.date);
    return date >= weekStart && date <= weekEnd;
  });
  const monthKey = state.selectedDate.slice(0, 7);
  const monthLogs = logs.filter((log) => log.date.startsWith(monthKey));
  const monthPlans = plans.filter((plan) => plan.date.startsWith(monthKey));

  const weekSummary = getSummaryModel(weekLogs, weekPlans);
  const monthSummary = getSummaryModel(monthLogs, monthPlans);
  $("#week-summary-label").textContent = `${formatDateShort(weekStart)}-${formatDateShort(weekEnd)}`;
  $("#month-summary-label").textContent = formatMonthKey(monthKey);
  $("#week-summary-title").textContent = weekSummary.title;
  $("#month-summary-title").textContent = monthSummary.title;
  $("#week-summary").innerHTML = renderSummaryContent(weekLogs, weekPlans, weekSummary);
  $("#month-summary").innerHTML = renderSummaryContent(monthLogs, monthPlans, monthSummary);
}

function getSummaryModel(logs, plans = []) {
  const days = new Set([...logs.map((log) => log.date), ...plans.map((plan) => plan.date)]).size;
  const muscles = [...new Set([...logs.map((log) => log.muscle), ...plans.map((plan) => plan.muscle)].filter(Boolean))];
  const sets = logs.reduce((sum, log) => sum + Number(log.sets || 0), 0);
  const extraLogs = logs.filter((log) => log.source === "extra");
  const planText = `${plans.length} 个计划`;
  const completionText = extraLogs.length ? `${logs.length} 个完成动作（含 ${extraLogs.length} 个补充）` : `${logs.length} 个完成动作`;
  return {
    days,
    muscles,
    sets,
    title: days ? `${days} 天 · ${planText} · ${completionText}` : "暂无训练计划或记录"
  };
}

function renderSummaryContent(logs, plans = [], summary = getSummaryModel(logs, plans)) {
  if (!logs.length && !plans.length) return `<p class="plan-note">暂无训练计划或记录。</p>`;
  return `
    <p class="plan-note">完成组数：${summary.sets}；覆盖肌群：${summary.muscles.join("、") || "待完成记录"}。</p>
    ${renderSummaryDetails(logs, plans)}
  `;
}

function renderSummaryDetails(logs, plans = []) {
  const dates = [...new Set([...plans.map((plan) => plan.date), ...logs.map((log) => log.date)])].sort().reverse();
  if (!dates.length) return "";

  return `
    <div class="summary-detail-list">
      ${dates
        .map((date) => {
          const dayPlans = plans.filter((plan) => plan.date === date);
          const dayLogs = logs.filter((log) => log.date === date);
          return `
            <article class="summary-detail-day">
              <header>
                <strong>${escapeHtml(date)}</strong>
                <span>${dayPlans.length} 个计划 · ${dayLogs.length} 个完成动作</span>
              </header>
              ${dayPlans.map((plan) => renderSummaryPlan(plan, dayLogs)).join("")}
              ${renderSummaryLooseLogs(dayLogs, dayPlans)}
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderSummaryPlan(plan, dayLogs = []) {
  const completedNames = new Set(dayLogs.filter((log) => log.planId === plan.id).map((log) => log.exercise));
  return `
    <section class="summary-plan-block">
      <p class="label">已确认计划</p>
      <h3>${escapeHtml(plan.muscle)} · ${escapeHtml(plan.goal)} · ${escapeHtml(plan.duration)} 分钟</h3>
      <p class="plan-note">${escapeHtml(plan.equipment || "未指定器械")}；${plan.actions.length} 个动作；状态：${plan.status === "completed" ? "已完成" : "已确认"}。</p>
      <div class="plan-action-list compact">
        ${plan.actions
          .map((action, index) => {
            const done = completedNames.has(action.name);
            return `<span class="${done ? "done" : ""}">${escapeHtml(action.order || index + 1)}. ${escapeHtml(action.name)} · ${escapeHtml(action.sets)} 组 · ${escapeHtml(action.reps)} 次 · ${escapeHtml(action.weight || "待定")}${done ? " · 已完成" : ""}</span>`;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderSummaryLooseLogs(dayLogs = [], dayPlans = []) {
  const planIds = new Set(dayPlans.map((plan) => plan.id));
  const looseLogs = dayLogs.filter((log) => !log.planId || !planIds.has(log.planId));
  if (!looseLogs.length) return "";
  return `
    <section class="summary-plan-block legacy">
      <p class="label">补充记录</p>
      <div class="plan-action-list compact">
        ${looseLogs
          .map((log) => `<span>${escapeHtml(log.exercise)} · ${escapeHtml(log.weight || 0)}kg · ${escapeHtml(log.sets)} 组 · ${escapeHtml(log.reps)} 次</span>`)
          .join("")}
      </div>
    </section>
  `;
}

function renderBodyProfile() {
  const profile = state.bodyProfile;
  if (profile) {
    Object.entries(profile).forEach(([key, value]) => {
      const input = $(`#body-form [name="${key}"]`);
      if (input) input.value = key === "experience" ? getTrainingLevel(profile) : value;
    });
  }
  const reportDate = $('#body-report-form [name="date"]');
  if (reportDate && !reportDate.value) reportDate.value = getTodayKey();
  const dietDate = $('#diet-log-form [name="date"]');
  if (dietDate && !dietDate.value) dietDate.value = getTodayKey();
  renderBodyResult();
}

function renderBodyResult() {
  const recommendation = getBeginnerRecommendation();
  $("#body-result").innerHTML = recommendation
    ? `
      <p class="label">推荐结果</p>
      <h3>BMI ${recommendation.bmiText} · 今日建议练${recommendation.muscle}</h3>
      <p>${recommendation.reason}</p>
      <button class="ghost-button" type="button" id="body-use-recommendation">套用到计划页</button>
    `
    : "";
}

function renderDietLogs() {
  const container = $("#diet-log-list");
  if (!container) return;
  const logs = (state.dietLogs?.length ? state.dietLogs : getDietLogs()).slice().sort((a, b) => {
    const dateCompare = String(b.date).localeCompare(String(a.date));
    return dateCompare || String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
  });
  container.innerHTML = logs.length
    ? logs
        .slice(0, 8)
        .map(
          (log) => `
            <article class="diet-log-item">
              <div>
                <p class="label">${escapeHtml(log.date)} · ${escapeHtml(log.meal)}</p>
                <h3>${escapeHtml(log.content)}</h3>
              </div>
              <span>${escapeHtml(log.calories || 0)} kcal</span>
              <div class="diet-macro-row">
                <span>P ${escapeHtml(log.protein || 0)}g</span>
                <span>C ${escapeHtml(log.carbs || 0)}g</span>
                <span>F ${escapeHtml(log.fat || 0)}g</span>
                <span>水 ${escapeHtml(log.water || 0)}ml</span>
              </div>
              ${log.note ? `<p>${escapeHtml(log.note)}</p>` : ""}
              <div class="record-item-actions">
                <button class="ghost-button" type="button" data-edit-diet="${escapeHtml(log.id)}">编辑</button>
                <button class="ghost-button danger" type="button" data-delete-diet="${escapeHtml(log.id)}">删除</button>
              </div>
            </article>
          `
        )
        .join("")
    : `<article class="diet-log-item empty"><p>暂无饮食记录。</p></article>`;
}

function renderBodyRecords() {
  const container = $("#body-report-list");
  if (!container) return;
  const reports = (state.bodyReports?.length ? state.bodyReports : getBodyReports()).slice();
  const summary = $("#body-records-summary-count");
  if (summary) summary.textContent = `${reports.length} 份`;
  container.innerHTML = reports.length
    ? reports.slice(0, 8).map(renderBodyReportItem).join("")
    : `<article class="body-report-item empty"><p>暂无体测报告。</p></article>`;
}

function renderBodyReportItem(report) {
  return `
    <article class="body-report-item">
      <div>
        <p class="label">${escapeHtml(report.date)}</p>
        <h3>${escapeHtml(report.bodyScore || "--")} 分 · ${escapeHtml(report.weight || "--")}kg</h3>
      </div>
      <div class="body-report-metrics">
        <span>体脂 ${escapeHtml(report.bodyFatRate || "--")}%</span>
        <span>肌肉 ${escapeHtml(report.muscleMass || "--")}kg</span>
        <span>腰围 ${escapeHtml(report.waist || "--")}cm</span>
        <span>内脏脂肪 ${escapeHtml(report.visceralFat || "--")}</span>
      </div>
      ${report.note ? `<p>${escapeHtml(report.note)}</p>` : ""}
      <div class="record-item-actions">
        <button class="ghost-button" type="button" data-edit-body-report="${escapeHtml(report.id)}">编辑</button>
        <button class="ghost-button danger" type="button" data-delete-body-report="${escapeHtml(report.id)}">删除</button>
      </div>
    </article>
  `;
}

document.addEventListener("click", (event) => {
  const closeSubpageButton = event.target.closest("[data-close-subpage]");
  if (closeSubpageButton) {
    closeSubpage();
    return;
  }

  const closeConfirm = event.target.closest("[data-close-confirm]");
  if (closeConfirm) {
    closeInlineConfirm();
    return;
  }

  const confirmAction = event.target.closest("[data-confirm-action]");
  if (confirmAction) {
    runInlineConfirmAction();
    return;
  }

  const jump = event.target.closest("[data-jump]");
  if (jump) {
    if (jump.hasAttribute("data-session-login")) {
      openWechatLoginSheet();
      return;
    }
    if (jump.dataset.jump === "library" && jump.dataset.libraryContext === "plan") {
      focusLibraryForCurrentPlan();
    }
    showScreen(jump.dataset.jump);
    if (jump.dataset.jump === "profile" && jump.dataset.profileOpen) {
      openProfilePanel(jump.dataset.profileOpen);
    }
    return;
  }

  const sessionLogin = event.target.closest("[data-session-login]");
  if (sessionLogin) {
    openWechatLoginSheet();
    return;
  }

  const sectionTarget = event.target.closest("[data-section-target]");
  if (sectionTarget) {
    openPageSection(sectionTarget.dataset.sectionTarget);
    return;
  }

  const subpageTarget = event.target.closest("[data-subpage-target]");
  if (subpageTarget) {
    openSubpageTarget(subpageTarget.dataset.subpageTarget, subpageTarget.dataset.subpageTitle, subpageTarget.dataset.subpageEyebrow);
    return;
  }

  const muscle = event.target.closest("[data-muscle]");
  if (muscle) {
    state.selectedMuscle = muscle.dataset.muscle;
    renderChoices();
  }

  const equipmentPreference = event.target.closest("[data-equipment-preference]");
  if (equipmentPreference) {
    state.todayEquipmentPreference = equipmentPreference.dataset.equipmentPreference;
    renderPreferenceChips();
    if (state.generatedPlan.length && !state.planConfirmed) ensurePlanReviewVisible();
  }

  const gymEquipment = event.target.closest("[data-gym-equipment]");
  if (gymEquipment) {
    const current = state.gymProfile?.availableEquipmentIds?.length ? state.gymProfile.availableEquipmentIds : getAvailableEquipmentIds();
    const id = gymEquipment.dataset.gymEquipment;
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    state.gymProfile = { availableEquipmentIds: next.length ? next : [id] };
    resetLibraryPage();
    state.libraryCacheKey = "";
    renderGymProfile();
    renderTrainedEquipment();
    renderLibraryFilters();
    renderLibrary();
    renderDailyRecommendation();
  }

  const detail = event.target.closest("[data-detail]");
  if (detail) showDetail(detail.dataset.detail, detail.dataset.from);

  const demoCamera = event.target.closest("[data-demo-camera]");
  if (demoCamera) {
    state.demo3d?.setCameraPreset?.(demoCamera.dataset.demoCamera);
  }

  const addPlan = event.target.closest("[data-add-plan]");
  if (addPlan) addExerciseToPlan(addPlan.dataset.addPlan);

  const removePlan = event.target.closest("[data-remove-plan]");
  if (removePlan) removeExerciseFromPlan(removePlan.dataset.removePlan);

  const replacePlan = event.target.closest("[data-replace-plan]");
  if (replacePlan) replaceExerciseInPlanAt(replacePlan.dataset.replacePlan, replacePlan.dataset.planIndex);

  const weightAdjust = event.target.closest("[data-weight-adjust]");
  if (weightAdjust) adjustPlanWeight(weightAdjust.dataset.weightAdjust, weightAdjust.dataset.adjust);

  const completePlan = event.target.closest("[data-complete-plan]");
  if (completePlan) completeTodayPlan(completePlan.dataset.completePlan);

  const deleteSession = event.target.closest("[data-delete-session]");
  if (deleteSession) deleteTrainingSession(deleteSession.dataset.deleteSession);

  const toggleAction = event.target.closest("[data-toggle-action]");
  if (toggleAction) {
    const today = getTodayKey();
    const plan = getPlans().find((item) => item.date === today);
    if (!plan || plan.status === "completed") return;
    const actionId = toggleAction.dataset.toggleAction;
    const action = plan.actions.find((item) => item.id === actionId);
    if (!action) return;
    const draft = getExecutionDraft(plan.id);
    const currentSets = draft[actionId] || [];
    const actionDone = isExecutionActionDone(action, currentSets, false);
    const count = Math.max(1, Number(action.sets || 1));
    const nextSets = Array.from({ length: count }, (_, index) => {
      const current = currentSets[index] || {};
      return {
        done: !actionDone
      };
    });
    saveExecutionDraft(plan.id, { ...draft, [actionId]: nextSets });
    refreshExecutionAfterDraftChange(plan);
  }

  const toggleSet = event.target.closest("[data-toggle-set]");
  if (toggleSet) {
    const today = getTodayKey();
    const plan = getPlans().find((item) => item.date === today);
    if (!plan || plan.status === "completed") return;
    const actionId = toggleSet.dataset.toggleSet;
    const setIndex = Number(toggleSet.dataset.setIndex);
    const action = plan.actions.find((item) => item.id === actionId);
    const draft = getExecutionDraft(plan.id);
    const sets = draft[actionId] || [];
    const current = sets[setIndex] || {};
    sets[setIndex] = { ...current, done: !current.done };
    saveExecutionDraft(plan.id, { ...draft, [actionId]: sets });
    refreshExecutionAfterDraftChange(plan);
  }

  const libraryMuscle = event.target.closest("[data-library-muscle]");
  if (libraryMuscle) {
    state.libraryMuscle = libraryMuscle.dataset.libraryMuscle;
    resetLibraryPage();
    updateLibraryFilterStates();
    renderLibraryPage();
  }

  const libraryEquipment = event.target.closest("[data-library-equipment]");
  if (libraryEquipment) {
    state.libraryEquipment = libraryEquipment.dataset.libraryEquipment;
    resetLibraryPage();
    updateLibraryFilterStates();
    renderLibraryPage();
  }

  const loadMoreLibrary = event.target.closest("[data-load-more-library]");
  if (loadMoreLibrary) {
    state.libraryPage += 1;
    renderLibraryPage();
  }

  const calendarDate = event.target.closest("[data-calendar-date]");
  if (calendarDate) {
    state.selectedDate = calendarDate.dataset.calendarDate;
    renderProfile();
  }

  const useRecommendation = event.target.closest("#use-recommendation, #body-use-recommendation");
  if (useRecommendation) {
    applyRecommendationToPlan();
    showScreen("plan");
  }

  const openBodyProfile = event.target.closest("[data-open-body-settings]");
  if (openBodyProfile) {
    openBodySettings();
  }

  const profileOpen = event.target.closest("[data-profile-open]");
  if (profileOpen) {
    openProfilePanel(profileOpen.dataset.profileOpen);
  }

  const editBodyReport = event.target.closest("[data-edit-body-report]");
  if (editBodyReport) fillBodyReportForm(editBodyReport.dataset.editBodyReport);

  const deleteBodyReportButton = event.target.closest("[data-delete-body-report]");
  if (deleteBodyReportButton) deleteBodyReport(deleteBodyReportButton.dataset.deleteBodyReport);

  const editDiet = event.target.closest("[data-edit-diet]");
  if (editDiet) fillDietLogForm(editDiet.dataset.editDiet);

  const deleteDietButton = event.target.closest("[data-delete-diet]");
  if (deleteDietButton) deleteDietLog(deleteDietButton.dataset.deleteDiet);

  const bodyFigureCard = event.target.closest("#body-figure-card");
  if (bodyFigureCard && !event.target.closest("button")) {
    openProfilePanel("body-assessment");
  }

  const skipProfile = event.target.closest("#skip-profile-onboarding, #account-skip-profile, [data-skip-profile-card]");
  if (skipProfile) {
    if (state.bodyProfile) {
      openBodySettings();
    } else {
      skipProfileOnboarding();
      renderProfile();
      renderDailyRecommendation();
      if (!skipProfile.matches("[data-skip-profile-card]")) showScreen("plan");
    }
  }

  const membershipToggle = event.target.closest("[data-membership-toggle]");
  if (membershipToggle) {
    const current = state.membershipState || getMembershipState();
    saveMembershipState({ tier: current.tier === "member" ? "free" : "member" });
    renderProfile();
    renderDailyRecommendation();
  }
});

document.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target?.matches?.("#body-figure-card")) {
    event.preventDefault();
    openProfilePanel("body-assessment");
  }
});

$("#plan-form").addEventListener("submit", (event) => {
  event.preventDefault();
  generatePlan(event.currentTarget);
});

$("#confirm-plan").addEventListener("click", confirmPlan);
$("#edit-plan").addEventListener("click", resetPlan);
$("#reset-plan").addEventListener("click", resetPlan);
$("#detail-back").addEventListener("click", () => showScreen(state.detailFrom === "library" ? "library" : "plan"));
$("#wechat-login-confirm").addEventListener("click", () => {
  completeWechatLogin({ phoneBound: false });
});
$("#wechat-phone-bind").addEventListener("click", () => {
  completeWechatLogin({ phoneBound: true });
});
$("#wechat-login-cancel").addEventListener("click", closeWechatLoginSheet);

$("#library-search").addEventListener(
  "input",
  debounce((event) => {
    state.librarySearchQuery = event.target.value;
    resetLibraryPage();
    renderLibraryPage();
  }, 200)
);

$("#prev-month").addEventListener("click", () => {
  state.calendarDate = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() - 1, 1);
  state.selectedDate = toDateKey(new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth(), 1));
  renderProfile();
});

$("#next-month").addEventListener("click", () => {
  state.calendarDate = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() + 1, 1);
  state.selectedDate = toDateKey(new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth(), 1));
  renderProfile();
});

$("#body-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const profile = Object.fromEntries(new FormData(event.currentTarget).entries());
  saveBodyProfile(profile);
  closeSubpage();
  renderProfile();
  applyRecommendationToPlan();
});

$("#body-report-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const report = Object.fromEntries(new FormData(event.currentTarget).entries());
  const now = new Date().toISOString();
  const existingReport = state.editingBodyReportId ? getBodyReportById(state.editingBodyReportId) : null;
  const savedReport = {
    id: existingReport?.id || `body_report_${Date.now()}`,
    date: report.date || getTodayKey(),
    weight: report.weight || "",
    waist: report.waist || "",
    bodyFatRate: report.bodyFatRate || "",
    muscleMass: report.muscleMass || "",
    visceralFat: report.visceralFat || "",
    bodyScore: report.bodyScore || "",
    note: report.note || "",
    createdAt: existingReport?.createdAt || now,
    updatedAt: existingReport ? now : ""
  };
  const reports = getBodyReports();
  const nextReports = existingReport
    ? reports.map((item) => (item.id === existingReport.id ? savedReport : item))
    : [savedReport, ...reports];
  saveBodyReports(nextReports);
  saveBodyProfile({ ...(state.bodyProfile || {}), weight: savedReport.weight, waist: savedReport.waist, bodyFatRate: savedReport.bodyFatRate, muscleMass: savedReport.muscleMass, updatedAt: now });
  resetBodyReportForm();
  renderProfile();
  renderDailyRecommendation();
});

$("#diet-log-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const log = Object.fromEntries(new FormData(event.currentTarget).entries());
  const now = new Date().toISOString();
  const existingLog = state.editingDietLogId ? getDietLogById(state.editingDietLogId) : null;
  const savedLog = {
    id: existingLog?.id || `diet_${Date.now()}`,
    date: log.date || getTodayKey(),
    meal: log.meal || "加餐",
    content: log.content,
    calories: log.calories || "0",
    protein: log.protein || "0",
    carbs: log.carbs || "0",
    fat: log.fat || "0",
    water: log.water || "0",
    note: log.note || "",
    createdAt: existingLog?.createdAt || now,
    updatedAt: existingLog ? now : ""
  };
  if (!savedLog.content.trim()) return;
  const logs = getDietLogs();
  const nextLogs = existingLog
    ? logs.map((item) => (item.id === existingLog.id ? savedLog : item))
    : [savedLog, ...logs];
  saveDietLogs(nextLogs);
  resetDietLogForm();
  renderProfile();
});

$("#save-gym-profile").addEventListener("click", () => {
  const availableEquipmentIds = state.gymProfile?.availableEquipmentIds?.length ? state.gymProfile.availableEquipmentIds : getAvailableEquipmentIds();
  saveGymProfile({ availableEquipmentIds, updatedAt: new Date().toISOString() });
  closeSubpage();
  renderGymProfile();
  renderTrainedEquipment();
  renderDailyRecommendation();
  if (state.generatedPlan.length && !state.planConfirmed) ensurePlanReviewVisible();
});

async function initApp() {
  await loadExerciseLibrary();
  state.exerciseLibraryReady = true;
  const planButton = $("#plan-form .primary-button");
  planButton.disabled = false;
  planButton.textContent = "生成今日计划";
  $('input[name="date"]').valueAsDate = getToday();
  $("#preferred-equipment").innerHTML = equipmentTypes
    .map((item) => `<option value="${item.id}">${item.name}</option>`)
    .join("");
  seedPlansIfNeeded();
  seedLogsIfNeeded();
  migrateLogsIntoPlans();
  state.bodyProfile = getBodyProfile();
  state.bodyReports = getBodyReports();
  state.gymProfile = getGymProfile();
  state.dietLogs = getDietLogs();
  state.userSession = getUserSession();
  state.onboardingState = getOnboardingState();
  state.membershipState = getMembershipState();
  renderChoices();
  renderGymProfile();
  renderLibraryFilters();
  renderLibrary();
  renderHistory();
  renderProfile();
  renderBodyProfile();
  renderDailyRecommendation();
}

initApp();
