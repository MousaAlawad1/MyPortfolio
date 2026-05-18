import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    try {
      return (localStorage.getItem("lang") as Language) || "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    try { localStorage.setItem("lang", lang); } catch {}
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const toggleLang = () => setLang((l) => (l === "en" ? "ar" : "en"));

  const t = (key: string) => {
    const dict = translations[lang];
    return dict?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t, dir: lang === "ar" ? "rtl" : "ltr" }}>
      {children}
    </LanguageContext.Provider>
  );
}

const translations: Record<string, Record<string, string>> = {
  en: {
    // Nav
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.process": "Process",
    "nav.github": "GitHub",
    "nav.contact": "Contact",
    "nav.viewGitHub": "View GitHub",

    // Hero
    "hero.label": "Software Engineer — Full Stack Developer",
    "hero.line1": "Building",
    "hero.line2a": "Digital",
    "hero.line2b": "Systems",
    "hero.line3a": "That",
    "hero.line3b": "Think",
    "hero.sub": "I design and build full-stack applications, algorithmic tools, and interactive systems — turning complex logic into clear, useful, and precise user experiences.",
    "hero.cta1": "Explore Projects",
    "hero.cta2": "View GitHub",
    "hero.cta3": "Contact Me",
    "hero.stat1val": "5+",
    "hero.stat1label": "Public Repositories",
    "hero.stat2val": "Full Stack",
    "hero.stat2label": "Development Focus",
    "hero.stat3val": "BST · AVL",
    "hero.stat3label": "Algorithm Visualizer Built",
    "hero.card.label": "Featured Build",
    "hero.card.title": "Tree Visualizer Web",
    "hero.card.tags": "BST · AVL · Traversal · Animation",

    // About
    "about.label": "About Mousa",
    "about.headline": "A developer focused on structure, clarity, and systems that scale.",
    "about.p1": "Mousa Alawad is a software engineering student and full-stack developer building real applications while studying IT engineering. His work sits at the intersection of backend logic, front-end precision, and algorithmic thinking — grounded in actual projects, not theory alone.",
    "about.p2": "From tree algorithm visualizers and AI study repositories to advanced programming coursework and full-stack experiments, his portfolio reflects a hands-on engineering path built through continuous learning, real code, and honest iteration.",
    "about.tagline": "Built through real projects, not hypotheticals.",
    "about.fact.name": "Name",
    "about.fact.role": "Role",
    "about.fact.specialty": "Specialty",
    "about.fact.github": "GitHub",
    "about.fact.focus": "Focus",
    "about.fact.status": "Status",
    "about.fact.nameVal": "Mousa Alawad",
    "about.fact.roleVal": "Software Engineer",
    "about.fact.specialtyVal": "Full Stack Development",
    "about.fact.focusVal": "Web Apps · Algorithms · Backend",
    "about.fact.statusVal": "Open to opportunities",

    // Featured
    "featured.label": "Featured Project",
    "featured.headline1": "Tree Visualizer —",
    "featured.headline2": "turning algorithms into motion.",
    "featured.desc": "Tree Visualizer transforms abstract tree algorithms into a visual, interactive learning experience. Users can insert, delete, search, traverse, and rebalance nodes while watching each algorithmic decision unfold step by step — making computer science learnable.",
    "featured.feat1": "BST Operations",
    "featured.feat1.1": "Insert node with animated placement",
    "featured.feat1.2": "Delete node with rebalance feedback",
    "featured.feat1.3": "Search with highlighted traversal path",
    "featured.feat1.4": "Step-based operation log",
    "featured.feat2": "Traversal Algorithms",
    "featured.feat2.1": "Inorder (Left → Root → Right) — sorted output",
    "featured.feat2.2": "Preorder (Root → Left → Right) — serialization",
    "featured.feat2.3": "Postorder (Left → Right → Root) — deletion",
    "featured.feat3": "AVL Tree Operations",
    "featured.feat3.1": "Automatic rebalancing on insert/delete",
    "featured.feat3.2": "Balance factor display per node",
    "featured.feat3.3": "Smooth rotation animation",
    "featured.feat4": "AVL Rotation Types",
    "featured.feat4.1": "LL → Right Rotation",
    "featured.feat4.2": "RR → Left Rotation",
    "featured.feat4.3": "LR → Left then Right Rotation",
    "featured.feat4.4": "RL → Right then Left Rotation",
    "featured.feat5": "Interaction System",
    "featured.feat5.1": "Animation speed control",
    "featured.feat5.2": "Step-by-step mode toggle",
    "featured.feat5.3": "Pause / Resume operation",
    "featured.feat5.4": "Real-time operation log panel",
    "featured.feat5.5": "Traversal output array display",
    "featured.rotation": "AVL Rotation Reference",
    "featured.rot1": "LL (Left-Left)",
    "featured.rot1r": "Right Rotation",
    "featured.rot2": "RR (Right-Right)",
    "featured.rot2r": "Left Rotation",
    "featured.rot3": "LR (Left-Right)",
    "featured.rot3r": "Left → Right Rotation",
    "featured.rot4": "RL (Right-Left)",
    "featured.rot4r": "Right → Left Rotation",
    "featured.cta1": "View Repository",
    "featured.cta2": "Explore Code",

    // Projects
    "projects.label": "GitHub Portfolio",
    "projects.headline": "Selected repositories and practical builds.",
    "projects.fallback": "GitHub data is temporarily unavailable. Showing selected repositories.",
    "projects.filterAll": "All",
    "projects.filterFrontend": "Frontend",
    "projects.filterAlgo": "Algorithms",
    "projects.filterAI": "AI",
    "projects.filterCourse": "Coursework",
    "projects.viewRepo": "View Repository",
    "projects.updated": "Updated",
    "projects.noDesc": "No description provided.",

    // Skills
    "skills.label": "Technical Stack",
    "skills.headline": "Tools for building reliable digital products.",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend",
    "skills.algo": "Algorithms & CS",
    "skills.tooling": "Tooling",
    "skills.ai": "AI / Learning",

    // Process
    "process.label": "Process",
    "process.headline": "From problem structure to working software.",
    "process.step1": "Understand the Logic",
    "process.step1d": "Decompose the problem. Map data flow, edge cases, and expected behavior before touching code.",
    "process.step2": "Design the System",
    "process.step2d": "Define components, state shape, API contracts, and user interactions with clarity.",
    "process.step3": "Build Iteratively",
    "process.step3d": "Implement core functionality first. Refine UI, animation, accessibility, and edge cases in layers.",
    "process.step4": "Test and Refine",
    "process.step4d": "Validate behavior, responsiveness, performance, and accessibility. Improve based on real feedback.",

    // GitHub Snapshot
    "github.label": "GitHub Snapshot",
    "github.headline": "An active, growing engineering presence.",
    "github.unavailable": "GitHub data temporarily unavailable. Showing last known snapshot.",
    "github.repos": "Public Repositories",
    "github.mostActive": "Most Active",
    "github.languages": "Primary Languages",
    "github.lastUpdated": "Last Updated",
    "github.viewProfile": "View Full Profile",

    // Contact
    "contact.label": "Contact",
    "contact.headline1": "Let's build something clear, useful,",
    "contact.headline2": "and well-engineered.",
    "contact.sub": "Whether it's a project, a collaboration, or just a conversation about algorithms and systems — reach out through any of these channels.",
    "contact.open": "Open",
    "contact.telegram": "Open Telegram",
    "contact.viewGitHub": "View GitHub",

    // Footer
    "footer.tagline": "Built with structure, logic, and clean code.",
    "footer.nav": "Navigation",
    "footer.projects": "Projects",
    "footer.social": "Social",
    "footer.copyright": "© 2026 Mousa Alawad · Built with structure, logic, and clean code.",
    "footer.treeVis": "Tree Visualizer",
    "footer.aiRepo": "AI Repository",
    "footer.advProg": "Advanced Programming",
  },
  ar: {
    // Nav
    "nav.about": "عن موسى",
    "nav.projects": "المشاريع",
    "nav.skills": "المهارات",
    "nav.process": "المنهجية",
    "nav.github": "غيثاب",
    "nav.contact": "تواصل",
    "nav.viewGitHub": "عرض غيثاب",

    // Hero
    "hero.label": "مهندس برمجيات — مطور ويب متكامل",
    "hero.line1": "بناء",
    "hero.line2a": "أنظمة",
    "hero.line2b": "رقمية",
    "hero.line3a": "تفكر",
    "hero.line3b": "بذكاء",
    "hero.sub": "أصمم وأبني تطبيقات متكاملة، وأدوات خوارزمية، وأنظمة تفاعلية — محوِّلاً المنطق المعقَّد إلى تجارب مستخدم واضحة ومفيدة ودقيقة.",
    "hero.cta1": "استكشف المشاريع",
    "hero.cta2": "عرض غيثاب",
    "hero.cta3": "تواصل معي",
    "hero.stat1val": "+5",
    "hero.stat1label": "مستودعات عامة",
    "hero.stat2val": "متكامل",
    "hero.stat2label": "تركيز التطوير",
    "hero.stat3val": "BST · AVL",
    "hero.stat3label": "أداة تصور خوارزميات",
    "hero.card.label": "مشروع مميز",
    "hero.card.title": "مصور الأشجار",
    "hero.card.tags": "BST · AVL · الاجتياز · التحريك",

    // About
    "about.label": "عن موسى",
    "about.headline": "مطوِّر يركِّز على البنية والوضوح والأنظمة القابلة للتوسع.",
    "about.p1": "موسى العواد هو طالب هندسة برمجيات ومطوِّر ويب متكامل يبني تطبيقات حقيقية أثناء دراسته هندسة تقنية المعلومات. يقع عمله عند تقاطع منطق الخلفية ودقة الواجهة الأمامية والتفكير الخوارزمي — مبني على مشاريع حقيقية وليس نظريات فقط.",
    "about.p2": "من أدوات تصور خوارزميات الأشجار ومستودعات دراسة الذكاء الاصطناعي إلى مشاريع البرمجة المتقدمة وتجارب الويب المتكاملة، تعكس محفظته مساراً هندسياً عملياً مبنياً على التعلم المستمر والكود الحقيقي والتكرار الصادق.",
    "about.tagline": "مبني من خلال مشاريع حقيقية، وليس فرضيات.",
    "about.fact.name": "الاسم",
    "about.fact.role": "الدور",
    "about.fact.specialty": "التخصص",
    "about.fact.github": "غيثاب",
    "about.fact.focus": "التركيز",
    "about.fact.status": "الحالة",
    "about.fact.nameVal": "موسى العواد",
    "about.fact.roleVal": "مهندس برمجيات",
    "about.fact.specialtyVal": "تطوير ويب متكامل",
    "about.fact.focusVal": "تطبيقات ويب · خوارزميات · خلفية",
    "about.fact.statusVal": "مفتوح للفرص",

    // Featured
    "featured.label": "مشروع مميز",
    "featured.headline1": "مصور الأشجار —",
    "featured.headline2": "تحويل الخوارزميات إلى حركة.",
    "featured.desc": "مصور الأشجار يحوِّل خوارزميات الأشجار المجردة إلى تجربة تعليمية بصرية وتفاعلية. يمكن للمستخدمين إدراج وحذف والبحث واجتياز وإعادة توازن العقد مع مشاهدة كل قرار خوارزمي يتكشف خطوة بخطوة — مما يجعل علوم الحاسوب قابلة للتعلم.",
    "featured.feat1": "عمليات BST",
    "featured.feat1.1": "إدراج عقدة مع تحريك مرئي",
    "featured.feat1.2": "حذف عقدة مع ملاحظات إعادة التوازن",
    "featured.feat1.3": "بحث مع إبراز مسار الاجتياز",
    "featured.feat1.4": "سجل عمليات خطوة بخطوة",
    "featured.feat2": "خوارزميات الاجتياز",
    "featured.feat2.1": "الترتيب الداخلي (يسار → جذر → يمين) — ناتج مرتب",
    "featured.feat2.2": "الترتيب القبلي (جذر → يسار → يمين) — التسلسل",
    "featured.feat2.3": "الترتيب البعدي (يسار → يمين → جذر) — الحذف",
    "featured.feat3": "عمليات شجرة AVL",
    "featured.feat3.1": "إعادة توازن تلقائية عند الإدراج/الحذف",
    "featured.feat3.2": "عرض عامل التوازن لكل عقدة",
    "featured.feat3.3": "تحريك دوران سلس",
    "featured.feat4": "أنواع دوران AVL",
    "featured.feat4.1": "LL → دوران يميني",
    "featured.feat4.2": "RR → دوران يساري",
    "featured.feat4.3": "LR → دوران يساري ثم يميني",
    "featured.feat4.4": "RL → دوران يميني ثم يساري",
    "featured.feat5": "نظام التفاعل",
    "featured.feat5.1": "التحكم بسرعة التحريك",
    "featured.feat5.2": "تبديل وضع خطوة بخطوة",
    "featured.feat5.3": "إيقاف / استئناف العملية",
    "featured.feat5.4": "لوحة سجل العمليات في الوقت الحقيقي",
    "featured.feat5.5": "عرض مصفوفة ناتج الاجتياز",
    "featured.rotation": "مرجع دوران AVL",
    "featured.rot1": "LL (يسار-يسار)",
    "featured.rot1r": "دوران يميني",
    "featured.rot2": "RR (يمين-يمين)",
    "featured.rot2r": "دوران يساري",
    "featured.rot3": "LR (يسار-يمين)",
    "featured.rot3r": "دوران يساري → يميني",
    "featured.rot4": "RL (يمين-يسار)",
    "featured.rot4r": "دوران يميني → يساري",
    "featured.cta1": "عرض المستودع",
    "featured.cta2": "استكشف الكود",

    // Projects
    "projects.label": "محفظة غيثاب",
    "projects.headline": "مستودعات مختارة ومشاريع عملية.",
    "projects.fallback": "بيانات غيثاب غير متاحة مؤقتاً. عرض المستودعات المختارة.",
    "projects.filterAll": "الكل",
    "projects.filterFrontend": "الواجهة",
    "projects.filterAlgo": "الخوارزميات",
    "projects.filterAI": "الذكاء الاصطناعي",
    "projects.filterCourse": "المقررات",
    "projects.viewRepo": "عرض المستودع",
    "projects.updated": "تم التحديث",
    "projects.noDesc": "لا يوجد وصف.",

    // Skills
    "skills.label": "المهارات التقنية",
    "skills.headline": "أدوات لبناء منتجات رقمية موثوقة.",
    "skills.frontend": "الواجهة الأمامية",
    "skills.backend": "الخلفية",
    "skills.algo": "الخوارزميات وعلوم الحاسوب",
    "skills.tooling": "الأدوات",
    "skills.ai": "الذكاء الاصطناعي / التعلم",

    // Process
    "process.label": "المنهجية",
    "process.headline": "من هيكلية المشكلة إلى برمجية عاملة.",
    "process.step1": "فهم المنطق",
    "process.step1d": "تحليل المشكلة. رسم تدفق البيانات والحالات الطرفية والسلوك المتوقع قبل لمس الكود.",
    "process.step2": "تصميم النظام",
    "process.step2d": "تحديد المكونات وهيكلية البيانات وعقود واجهة البرمجة وتفاعلات المستخدم بوضوح.",
    "process.step3": "البناء التكراري",
    "process.step3d": "تنفيذ الوظائف الأساسية أولاً. تحسين الواجهة والتحريك وإمكانية الوصول والحالات الطرفية في طبقات.",
    "process.step4": "الاختبار والتحسين",
    "process.step4d": "التحقق من السلوك والاستجابة والأداء وإمكانية الوصول. التحسين بناءً على ملاحظات حقيقية.",

    // GitHub Snapshot
    "github.label": "لقطة غيثاب",
    "github.headline": "حضور هندسي نشط ومتنامٍ.",
    "github.unavailable": "بيانات غيثاب غير متاحة مؤقتاً. عرض آخر لقطة معروفة.",
    "github.repos": "المستودعات العامة",
    "github.mostActive": "الأكثر نشاطاً",
    "github.languages": "اللغات الأساسية",
    "github.lastUpdated": "آخر تحديث",
    "github.viewProfile": "عرض الملف الكامل",

    // Contact
    "contact.label": "تواصل",
    "contact.headline1": "لنبني شيئاً واضحاً ومفيداً",
    "contact.headline2": "ومهندساً بشكل جيد.",
    "contact.sub": "سواء كان مشروعاً أو تعاوناً أو مجرد محادثة عن الخوارزميات والأنظمة — تواصل عبر أي من هذه القنوات.",
    "contact.open": "فتح",
    "contact.telegram": "فتح تيليجرام",
    "contact.viewGitHub": "عرض غيثاب",

    // Footer
    "footer.tagline": "مبني بالهيكلية والمنطق والكود النظيف.",
    "footer.nav": "التنقل",
    "footer.projects": "المشاريع",
    "footer.social": "التواصل الاجتماعي",
    "footer.copyright": "© 2026 موسى العواد · مبني بالهيكلية والمنطق والكود النظيف.",
    "footer.treeVis": "مصور الأشجار",
    "footer.aiRepo": "مستودع الذكاء الاصطناعي",
    "footer.advProg": "البرمجة المتقدمة",
  },
};
