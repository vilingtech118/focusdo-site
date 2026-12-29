/* Matrio site — language, screenshots, contact, reveal.
   Contact lives in ONE place: set CONTACT.email once the support address exists
   and every page switches from the GitHub fallback to a mailto link. */

const CONTACT = {
  email: "vilingtech@gmail.com",
  fallback: "https://github.com/vilingtech118/focusdo-site/issues/new",
};

const LANGS = ["en", "fr", "zh-Hans"];

const T = {
  en: {
    "soon": "Coming soon", "soon.2": "Coming with Matrio 2.0", // remove once 2.0 (and the icons) are out
    "ai.title": "Say it all. <em>AI</em> sorts it.",
    "ai.lede": "Paste or dictate a whole list. Apple Intelligence understands it and puts each task in the right box.",
    "ai.said": "What you say",
    "ai.text": "“Tomorrow at 10 am call the bank, pay the rent before Friday, book the dentist, ask Sam to book the meeting room, and clean up old newsletters.”",
    "ai.sorted": "What you get",
    "ai.r1": "Call the bank",
    "ai.d1": "Tomorrow, 10:00",
    "ai.r2": "Pay the rent",
    "ai.d2": "Friday",
    "ai.r3": "Book the dentist",
    "ai.r4": "Ask Sam to book the meeting room",
    "ai.r5": "Clean up old newsletters",
    "ai.p1.t": "Type, paste or talk",
    "ai.p1.p": "Dates and times are picked up along the way. Works from Siri and Shortcuts too.",
    "ai.p2.t": "You have the last word",
    "ai.p2.p": "Check, fix or merge tasks before anything is added.",
    "ai.p3.t": "Private by design",
    "ai.p3.p": "AI runs on your device or in Apple’s Private Cloud Compute, which keeps nothing. We never see your text.",
    "ai.note": "Part of Matrio Pro: a one-time purchase, no subscription. Needs a device that supports Apple Intelligence.",
    "th.standard": "Standard", "th.midnight": "Midnight", "th.paper": "Paper", "th.dusk": "Dusk",
    "ic.standard": "Standard", "ic.neon": "Neon", "ic.eclipse": "Eclipse", "ic.orbit": "Orbit", "ic.dusk": "Dusk", "ic.gold": "Black Gold", "ic.ink": "Ink",
    "look.title": "Pick your <em>look</em>.", "look.lede": "Four themes, straight from the app. Tap one and this page changes with it.",
    "look.theme": "Theme", "look.icon": "App icon", "look.free": "Free", "look.pro": "Matrio Pro",
    "nav.changelog": "What's new", "cl.eyebrow": "What's new", "cl.title": "Release <em>notes</em>", "cl.lede": "Every version of Matrio, newest first.",
    "nav.features": "Features", "nav.privacy": "Privacy", "nav.support": "Support",
    "hero.eyebrow": "Eisenhower matrix · for iPhone",
    "hero.title": "Do what <em>matters</em>.<br>Drop the rest.",
    "hero.lede": "Matrio sorts every task into four boxes — urgent, important, both, or neither — so the next right thing is always obvious.",
    "cta.soon": "Download", "cta.store": "on the App Store", "cta.how": "See how it works",
    "axis.urgent": "Urgent →", "axis.important": "Important →",
    "q.do": "Do now", "q.schedule": "Schedule", "q.delegate": "Delegate", "q.eliminate": "Eliminate",
    "t1": "Send the Q4 report", "t2": "Call the client back", "t3": "Plan the summer trip", "t4": "Read “Deep Work”",
    "t5": "Order office supplies", "t6": "Reply to the poll", "t7": "Sort old photos", "t8": "Unsubscribe from spam",
    "how.eyebrow": "How it works",
    "how.title": "Four boxes.<br><em>One</em> decision.",
    "how.s1.t": "Do now", "how.s1.p": "Urgent and important. Your day starts here.",
    "how.s2.t": "Schedule", "how.s2.p": "Important, not urgent. Where real progress hides — give it a date.",
    "how.s3.t": "Delegate", "how.s3.p": "Urgent, not important. Hand it off, or batch it.",
    "how.s4.t": "Eliminate", "how.s4.p": "Neither. Let it go without guilt.",
    "feat.eyebrow": "Everything you need, nothing you don't",
    "feat.title": "Built for focus, <em>not</em> for busywork.",
    "feat.lede": "A calm, native iPhone app — no account, no clutter, just your priorities.",
    "f.focus.t": "A focus timer on your Lock Screen",
    "f.focus.p": "Start a Pomodoro from any task. The countdown follows you in the Dynamic Island and on the Lock Screen — work, short break, long break, all adjustable.",
    "f.focus.task": "Prepare Monday’s pitch", "f.focus.phase": "Focus",
    "f.widget.t": "Today, on your Home Screen", "f.widget.p": "A widget keeps your “Do now” list one glance away.",
    "f.cal.t": "A calendar that thinks ahead", "f.cal.p": "Due dates, reminders and recurring tasks — daily, weekly, monthly, yearly — laid out by day.",
    "f.stats.t": "See your week", "f.stats.p": "Tasks done, streaks, and where your time actually went.",
    "f.sync.t": "Synced through your iCloud", "f.sync.p": "Your tasks follow you across devices, stored in your own private iCloud — never on our servers.",
    "f.gesture.t": "Fast, native gestures", "f.gesture.p": "Swipe to complete, snooze or delete. Long-press to duplicate. Undo in a tap.",
    "f.duo.t": "Ready for foldables", "f.duo.p": "On a large inner display, the whole matrix sits beside your list, split right on the fold.",
    "f.lang.t": "Speaks your language", "f.lang.p": "English, Français, 简体中文 — and a beautiful dark mode.",
    "gal.eyebrow": "A closer look", "gal.title": "Calm by <em>design</em>.",
    "gal.matrix": "The matrix", "gal.list": "Every task, searchable", "gal.calendar": "Calendar", "gal.stats": "Your week in numbers", "gal.dark": "Dark mode",
    "pledge.title": "Your tasks are <em>yours</em>.",
    "pledge.p": "Matrio has no account and no server. Your data lives on your iPhone and in your private iCloud — we can't see it, and we don't want to.",
    "pledge.l1": "No account to create", "pledge.l2": "No tracking, no analytics", "pledge.l3": "No ads, ever", "pledge.l4": "Export your data anytime",
    "pledge.link": "Read the privacy policy",
    "final.title": "Clear head.<br><em>Clear</em> list.",
    "final.lede": "Matrio is on the App Store. Free to download.",
    "foot.rights": "© 2026 VilingTech. Made with care.",
    "contact.mail": "Email us", "contact.issue": "Contact us",
    "doc.updated": "Last updated: 28 December 2026",
  },
  fr: {
    "soon": "Bientôt", "soon.2": "Arrive avec Matrio 2.0", // remove once 2.0 (and the icons) are out
    "ai.title": "Dis tout. L’<em>IA</em> trie.",
    "ai.lede": "Colle ou dicte toute une liste. Apple Intelligence la comprend et range chaque tâche dans la bonne case.",
    "ai.said": "Ce que tu dis",
    "ai.text": "« Demain à 10 h appeler la banque, payer le loyer avant vendredi, prendre rendez-vous chez le dentiste, demander à Léa de réserver la salle, et trier les vieilles newsletters. »",
    "ai.sorted": "Ce que tu obtiens",
    "ai.r1": "Appeler la banque",
    "ai.d1": "Demain, 10:00",
    "ai.r2": "Payer le loyer",
    "ai.d2": "Vendredi",
    "ai.r3": "Prendre rendez-vous chez le dentiste",
    "ai.r4": "Demander à Léa de réserver la salle",
    "ai.r5": "Trier les vieilles newsletters",
    "ai.p1.t": "Écris, colle ou parle",
    "ai.p1.p": "Les dates et les heures sont repérées au passage. Marche aussi avec Siri et Raccourcis.",
    "ai.p2.t": "Tu as le dernier mot",
    "ai.p2.p": "Vérifie, corrige ou fusionne avant d’ajouter quoi que ce soit.",
    "ai.p3.t": "Privé par conception",
    "ai.p3.p": "L’IA tourne sur ton appareil ou dans le Private Cloud Compute d’Apple, qui ne garde rien. Nous ne voyons jamais ton texte.",
    "ai.note": "Inclus dans Matrio Pro : un achat unique, sans abonnement. Nécessite un appareil compatible avec Apple Intelligence.",
    "th.standard": "Standard", "th.midnight": "Minuit", "th.paper": "Papier", "th.dusk": "Crépuscule",
    "ic.standard": "Standard", "ic.neon": "Néon", "ic.eclipse": "Éclipse", "ic.orbit": "Orbite", "ic.dusk": "Crépuscule", "ic.gold": "Or noir", "ic.ink": "Encre",
    "look.title": "Choisis ton <em>style</em>.", "look.lede": "Quatre thèmes, les mêmes que dans l’app. Touche-en un : la page change avec lui.",
    "look.theme": "Thème", "look.icon": "Icône de l’app", "look.free": "Gratuit", "look.pro": "Matrio Pro",
    "nav.changelog": "Nouveautés", "cl.eyebrow": "Nouveautés", "cl.title": "Notes de <em>version</em>", "cl.lede": "Toutes les versions de Matrio, de la plus récente à la plus ancienne.",
    "nav.features": "Fonctionnalités", "nav.privacy": "Confidentialité", "nav.support": "Aide",
    "hero.eyebrow": "Matrice d’Eisenhower · pour iPhone",
    "hero.title": "Fais ce qui <em>compte</em>.<br>Oublie le reste.",
    "hero.lede": "Matrio range chaque tâche dans quatre cases — urgent, important, les deux, ou aucun — pour que la prochaine bonne chose à faire soit toujours évidente.",
    "cta.soon": "Télécharger", "cta.store": "sur l’App Store", "cta.how": "Comment ça marche",
    "axis.urgent": "Urgent →", "axis.important": "Important →",
    "q.do": "Faire", "q.schedule": "Planifier", "q.delegate": "Déléguer", "q.eliminate": "Éliminer",
    "t1": "Envoyer le rapport T4", "t2": "Rappeler le client", "t3": "Organiser les vacances", "t4": "Lire « Deep Work »",
    "t5": "Commander les fournitures", "t6": "Répondre au sondage", "t7": "Trier les vieilles photos", "t8": "Se désabonner des spams",
    "how.eyebrow": "Comment ça marche",
    "how.title": "Quatre cases.<br><em>Une</em> décision.",
    "how.s1.t": "Faire", "how.s1.p": "Urgent et important. Ta journée commence ici.",
    "how.s2.t": "Planifier", "how.s2.p": "Important, pas urgent. Là où se cache le vrai progrès — donne-lui une date.",
    "how.s3.t": "Déléguer", "how.s3.p": "Urgent, pas important. Confie-le, ou regroupe-le.",
    "how.s4.t": "Éliminer", "how.s4.p": "Ni l’un ni l’autre. Laisse tomber, sans culpabilité.",
    "feat.eyebrow": "L’essentiel, rien de plus",
    "feat.title": "Pensé pour la concentration, <em>pas</em> pour l’agitation.",
    "feat.lede": "Une app iPhone native et apaisée — sans compte, sans fouillis, juste tes priorités.",
    "f.focus.t": "Un minuteur de focus sur l’écran verrouillé",
    "f.focus.p": "Lance un Pomodoro depuis n’importe quelle tâche. Le compte à rebours te suit dans la Dynamic Island et sur l’écran verrouillé — travail, pause courte, pause longue, tout se règle.",
    "f.focus.task": "Préparer le pitch de lundi", "f.focus.phase": "Focus",
    "f.widget.t": "Aujourd’hui, sur l’écran d’accueil", "f.widget.p": "Un widget garde ta liste « Faire » à portée de regard.",
    "f.cal.t": "Un calendrier qui voit loin", "f.cal.p": "Échéances, rappels et tâches récurrentes — quotidiennes, hebdomadaires, mensuelles, annuelles — jour par jour.",
    "f.stats.t": "Ta semaine en un coup d’œil", "f.stats.p": "Tâches terminées, séries, et où ton temps est vraiment passé.",
    "f.sync.t": "Synchronisé via ton iCloud", "f.sync.p": "Tes tâches te suivent d’un appareil à l’autre, stockées dans ton iCloud privé — jamais sur nos serveurs.",
    "f.gesture.t": "Des gestes rapides et natifs", "f.gesture.p": "Balaie pour terminer, reporter ou supprimer. Appui long pour dupliquer. Annuler d’un geste.",
    "f.duo.t": "Prêt pour les pliables", "f.duo.p": "Sur un grand écran intérieur, toute la matrice s’affiche à côté de ta liste, séparée pile sur le pli.",
    "f.lang.t": "Parle ta langue", "f.lang.p": "English, Français, 简体中文 — et un très beau mode sombre.",
    "gal.eyebrow": "De plus près", "gal.title": "Le calme, par <em>design</em>.",
    "gal.matrix": "La matrice", "gal.list": "Toutes tes tâches, cherchables", "gal.calendar": "Calendrier", "gal.stats": "Ta semaine en chiffres", "gal.dark": "Mode sombre",
    "pledge.title": "Tes tâches sont <em>à toi</em>.",
    "pledge.p": "Matrio n’a ni compte ni serveur. Tes données vivent sur ton iPhone et dans ton iCloud privé — nous ne les voyons pas, et nous ne voulons pas les voir.",
    "pledge.l1": "Aucun compte à créer", "pledge.l2": "Aucun pistage, aucune analytique", "pledge.l3": "Aucune pub, jamais", "pledge.l4": "Exporte tes données quand tu veux",
    "pledge.link": "Lire la politique de confidentialité",
    "final.title": "Tête claire.<br>Liste <em>claire</em>.",
    "final.lede": "Matrio est sur l’App Store. Téléchargement gratuit.",
    "foot.rights": "© 2026 VilingTech. Fait avec soin.",
    "contact.mail": "Nous écrire", "contact.issue": "Nous contacter",
    "doc.updated": "Dernière mise à jour : 28 décembre 2026",
  },
  "zh-Hans": {
    "soon": "即将推出", "soon.2": "即将随 Matrio 2.0 推出", // remove once 2.0 (and the icons) are out
    "ai.title": "一口气说完，<br><em>AI</em> 帮你分好。",
    "ai.lede": "粘贴或说出一串任务，Apple 智能理解后，把每个任务放进对的格子。",
    "ai.said": "你说的话",
    "ai.text": "“明天上午十点给银行打电话，周五前交房租，约牙医，让小王订会议室，清理旧的订阅邮件。”",
    "ai.sorted": "整理好的任务",
    "ai.r1": "给银行打电话",
    "ai.d1": "明天 10:00",
    "ai.r2": "交房租",
    "ai.d2": "周五",
    "ai.r3": "约牙医",
    "ai.r4": "让小王订会议室",
    "ai.r5": "清理旧的订阅邮件",
    "ai.p1.t": "打字、粘贴或直接说",
    "ai.p1.p": "日期和时间会自动识别，也可以通过 Siri 和快捷指令使用。",
    "ai.p2.t": "最后由你决定",
    "ai.p2.p": "添加之前，可以核对、修改或合并任务。",
    "ai.p3.t": "隐私有保障",
    "ai.p3.p": "AI 在你的设备上或 Apple 私有云中运行，Apple 不保留任何数据，我们也看不到你的文字。",
    "ai.note": "包含在 Matrio Pro 中：一次购买，没有订阅。需要支持 Apple 智能的设备。",
    "th.standard": "标准", "th.midnight": "午夜", "th.paper": "纸白", "th.dusk": "暮色",
    "ic.standard": "标准", "ic.neon": "霓虹", "ic.eclipse": "日食", "ic.orbit": "星轨", "ic.dusk": "暮色", "ic.gold": "黑金", "ic.ink": "水墨",
    "look.title": "选一个<em>你的</em>风格。", "look.lede": "四套主题，和 App 里一模一样。点一下，整个网页跟着换。",
    "look.theme": "主题", "look.icon": "App 图标", "look.free": "免费", "look.pro": "Matrio Pro",
    "nav.changelog": "更新日志", "cl.eyebrow": "更新日志", "cl.title": "版本<em>更新</em>", "cl.lede": "Matrio 的每个版本，最新的在最上面。",
    "nav.features": "功能", "nav.privacy": "隐私", "nav.support": "帮助",
    "hero.eyebrow": "艾森豪威尔矩阵 · iPhone 版",
    "hero.title": "做<em>重要</em>的事，<br>放下其余的。",
    "hero.lede": "Matrio 把每件事放进四个格子——紧急、重要、两者都是、或都不是——让你永远清楚下一步该做什么。",
    "cta.soon": "下载", "cta.store": "App Store", "cta.how": "了解原理",
    "axis.urgent": "紧急 →", "axis.important": "重要 →",
    "q.do": "立即做", "q.schedule": "计划", "q.delegate": "委派", "q.eliminate": "不必做",
    "t1": "提交第四季度报告", "t2": "给客户回电话", "t3": "规划暑假旅行", "t4": "读《深度工作》",
    "t5": "采购办公用品", "t6": "回复问卷调查", "t7": "整理旧照片", "t8": "退订垃圾邮件",
    "how.eyebrow": "使用原理",
    "how.title": "四个格子，<br><em>一个</em>决定。",
    "how.s1.t": "立即做", "how.s1.p": "紧急且重要。你的一天从这里开始。",
    "how.s2.t": "计划", "how.s2.p": "重要但不紧急。真正的进步藏在这里——给它定个日期。",
    "how.s3.t": "委派", "how.s3.p": "紧急但不重要。交给别人，或集中处理。",
    "how.s4.t": "不必做", "how.s4.p": "既不紧急也不重要。放下它，不必愧疚。",
    "feat.eyebrow": "需要的都有，多余的没有",
    "feat.title": "为专注而生，<em>不</em>为瞎忙。",
    "feat.lede": "一款安静、原生的 iPhone 应用——无需注册，没有干扰，只有你的优先级。",
    "f.focus.t": "锁屏上的专注计时",
    "f.focus.p": "从任意任务开启番茄钟。倒计时会出现在灵动岛和锁屏上——工作、短休息、长休息，时长都可以自定义。",
    "f.focus.task": "准备周一的路演", "f.focus.phase": "专注中",
    "f.widget.t": "主屏幕上的今日任务", "f.widget.p": "小组件让「立即做」清单一眼可见。",
    "f.cal.t": "看得更远的日历", "f.cal.p": "截止日期、提醒和重复任务——每天、每周、每月、每年——按天排好。",
    "f.stats.t": "看清你的一周", "f.stats.p": "完成了多少、连续几天，时间到底花在了哪里。",
    "f.sync.t": "通过你的 iCloud 同步", "f.sync.p": "任务在你的设备间同步，存放在你自己的私有 iCloud 里——从不经过我们的服务器。",
    "f.gesture.t": "顺手的原生手势", "f.gesture.p": "滑动即可完成、推迟或删除，长按复制，一点就能撤销。",
    "f.duo.t": "为折叠屏准备好了", "f.duo.p": "在大尺寸内屏上，整个矩阵与任务列表并排显示，正好沿折痕分开。",
    "f.lang.t": "说你的语言", "f.lang.p": "English、Français、简体中文——还有好看的深色模式。",
    "gal.eyebrow": "细看", "gal.title": "安静，是<em>设计</em>出来的。",
    "gal.matrix": "四象限矩阵", "gal.list": "所有任务，随时搜索", "gal.calendar": "日历", "gal.stats": "用数字看一周", "gal.dark": "深色模式",
    "pledge.title": "你的任务，<em>只属于你</em>。",
    "pledge.p": "Matrio 没有账号，也没有服务器。你的数据只存在你的 iPhone 和你的私有 iCloud 里——我们看不到，也不想看。",
    "pledge.l1": "无需注册账号", "pledge.l2": "不追踪，不做数据分析", "pledge.l3": "永远没有广告", "pledge.l4": "随时导出你的数据",
    "pledge.link": "阅读隐私政策",
    "final.title": "头脑清楚，<br>清单<em>清楚</em>。",
    "final.lede": "Matrio 已登陆 App Store，免费下载。",
    "foot.rights": "© 2026 VilingTech. 用心打造。",
    "contact.mail": "发邮件给我们", "contact.issue": "联系我们",
    "doc.updated": "最后更新：2026 年 12 月 28 日",
  },
};

function pickLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (LANGS.includes(q)) return q;
  try {
    const saved = localStorage.getItem("focusdo-lang");
    if (LANGS.includes(saved)) return saved;
  } catch (_) { /* storage blocked: fall through */ }
  const nav = (navigator.languages || [navigator.language || "en"]).map((l) => l.toLowerCase());
  for (const l of nav) {
    if (l.startsWith("zh")) return "zh-Hans";
    if (l.startsWith("fr")) return "fr";
    if (l.startsWith("en")) return "en";
  }
  return "en";
}

// Theme and app icon. Each theme brings a matching icon until the visitor
// picks one; both choices are remembered. ?theme= and ?icon= preset them.
const THEMES = { standard: "standard", midnight: "neon", paper: "ink", dusk: "dusk" };
const ICONS = ["standard", "neon", "eclipse", "orbit", "dusk", "gold", "ink"];

function stored(key, allowed) {
  const q = new URLSearchParams(location.search).get(key);
  if (allowed.includes(q)) return q;
  try {
    const v = localStorage.getItem(`matrio-${key}`);
    if (allowed.includes(v)) return v;
  } catch (_) { /* storage blocked */ }
  return null;
}
function remember(key, value) {
  try { localStorage.setItem(`matrio-${key}`, value); } catch (_) { /* ignore */ }
}

let theme = stored("theme", Object.keys(THEMES)) || "standard";
let icon = stored("icon", ICONS);

const isDark = () => theme === "midnight" || theme === "dusk";

// Real app screenshots: "matrix" follows the page's theme, "matrix:dusk" is fixed.
function applyShots(lang) {
  document.querySelectorAll("img[data-shot]").forEach((img) => {
    const [tab, fixed] = img.dataset.shot.split(":");
    img.src = `assets/shots/${lang}-${fixed || theme}-${tab}.webp`;
  });
}

function applyLook() {
  const root = document.documentElement;
  root.dataset.theme = theme;
  const shown = icon || THEMES[theme];
  // Standard and Ink have a night version, like on the Home Screen.
  const art = (name) => (isDark() && (name === "standard" || name === "ink") ? `${name}-dark` : name);
  document.querySelectorAll("img[data-icon]").forEach((img) => { img.src = `assets/icons/${art(shown)}.webp`; });
  document.querySelector('link[rel="icon"]').href = `assets/icons/${art(shown)}-64.png`;
  document.querySelectorAll("[data-set-theme]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.setTheme === theme));
  document.querySelectorAll("[data-set-icon]").forEach((b) => {
    b.setAttribute("aria-pressed", b.dataset.setIcon === shown);
    b.querySelector("img").src = `assets/icons/${art(b.dataset.setIcon)}.webp`;
  });
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--page").trim();
  applyShots(root.lang);
}

function setUpLook() {
  document.querySelectorAll("[data-set-theme]").forEach((b) => b.addEventListener("click", () => {
    theme = b.dataset.setTheme;
    icon = null; // a new theme brings its own icon back
    remember("theme", theme); remember("icon", "");
    applyLook();
  }));
  document.querySelectorAll("[data-set-icon]").forEach((b) => b.addEventListener("click", () => {
    icon = b.dataset.setIcon;
    remember("icon", icon);
    applyLook();
  }));
  const btn = document.getElementById("logo-btn");
  if (!btn) return; // text pages have no pickers
  const pop = document.getElementById("logo-pop");
  const toggle = (open) => { pop.hidden = !open; btn.setAttribute("aria-expanded", open); };
  btn.addEventListener("click", () => toggle(pop.hidden));
  document.addEventListener("click", (e) => { if (!pop.contains(e.target) && !btn.contains(e.target)) toggle(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !pop.hidden) { toggle(false); btn.focus(); } });
}

function applyContact(lang) {
  const dict = T[lang];
  document.querySelectorAll("[data-contact]").forEach((a) => {
    if (CONTACT.email) {
      a.href = `mailto:${CONTACT.email}`;
      a.textContent = a.dataset.contact === "address" ? CONTACT.email : dict["contact.mail"];
    } else {
      a.href = CONTACT.fallback;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = dict["contact.issue"];
    }
  });
}

// Release notes: one entry per App Store release, newest first, added by the
// app repo's scripts/release.sh.
let changelog = null;
function renderChangelog(lang) {
  const list = document.getElementById("changelog");
  if (!list || !changelog) return;
  const fmt = new Intl.DateTimeFormat(lang, { year: "numeric", month: "long", day: "numeric" });
  list.replaceChildren(...changelog.map((e) => {
    const li = document.createElement("li");
    const h = document.createElement("h2");
    h.textContent = e.version;
    const d = document.createElement("time");
    d.dateTime = e.date;
    d.textContent = fmt.format(new Date(`${e.date}T12:00:00`));
    // A release's notes are one sentence or a list of them (one per change).
    const notes = e.notes[lang] || e.notes.en;
    let body;
    if (Array.isArray(notes)) {
      body = document.createElement("ul");
      body.append(...notes.map((n) => { const item = document.createElement("li"); item.textContent = n; return item; }));
    } else {
      body = document.createElement("p");
      body.textContent = notes;
    }
    li.append(h, d, body);
    return li;
  }));
}

function setLang(lang) {
  const dict = T[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v != null) el.innerHTML = v;
  });
  document.querySelectorAll("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", dict[el.dataset.i18nLabel]));
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = dict[el.dataset.i18nAlt]; });
  const title = document.querySelector("title[data-i18n-title]");
  if (title) {
    const t = title.dataset[`t${lang.replace("-", "").toLowerCase()}`];
    if (t) document.title = t;
  }
  const sel = document.getElementById("lang");
  if (sel) sel.value = lang;
  applyShots(lang);
  applyContact(lang);
  renderChangelog(lang);
  try { localStorage.setItem("focusdo-lang", lang); } catch (_) { /* ignore */ }
}

document.addEventListener("DOMContentLoaded", () => {
  let lang = pickLang();
  setLang(lang);
  const sel = document.getElementById("lang");
  if (sel) sel.addEventListener("change", (e) => { lang = e.target.value; setLang(lang); });
  setUpLook();
  applyLook();
  if (document.getElementById("changelog")) {
    fetch("assets/changelog.json", { cache: "no-cache" })
      .then((r) => r.json())
      .then((data) => { changelog = data; renderChangelog(lang); })
      .catch(() => { /* list stays empty */ });
  }
  // The sorted list lands row by row the first time it scrolls into view.
  const sorted = document.querySelector(".sorted");
  if (sorted && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { sorted.classList.add("play"); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(sorted);
  }
});
