export const arabicMessages = {
  "Docs": "دليل الاستخدام",
  "Pricing": "الأسعار",
  "Sign in": "تسجيل الدخول",
  "New sequence": "تسلسل مشاهد جديد",
  "Search": "بحث",
  "Sequences": "تسلسلات المشاهد",
  "Images": "الصور",
  "Clips": "مقاطع الفيديو",
  "Models": "النماذج",
  "Styles": "الأنماط البصرية",
  "Characters": "الشخصيات",
  "Locations": "مواقع الأحداث",
  "Gallery": "معرض الأعمال",
  "Skills & MCP": "المهارات وMCP",
  "New": "جديد",
  "Feedback": "الملاحظات والاقتراحات",
  "Follow OpenStory": "تابع OpenStory",
  "Settings": "الإعدادات",
  "Credits": "الرصيد",
  "Signing out…": "جارٍ تسجيل الخروج…",
  "Sign Out": "تسجيل الخروج",
  "Organization": "المؤسسة",
  "API Keys": "مفاتيح API",
  "Passkeys": "مفاتيح المرور",
  "Developer": "المطوّر",
  "Tell your whole story": "اروِ قصتك كاملة",
  "Films, microdramas and brand episodes with consistent characters. Iterate until you nail it.": "أفلام ودراما قصيرة وحلقات للعلامات التجارية بشخصيات متّسقة بصريًا. طوّر عملك حتى يبلغ رؤيتك.",
  "Browse the gallery to see what you can create": "استكشف معرض الأعمال لترى ما يمكنك إبداعه",
  "Sample clips": "مقاطع نموذجية",
  "Paste a screenplay, or a one-liner we can expand - not a prompt.": "ألصق سيناريو أو فكرة في سطر واحد لنطوّرها إلى سيناريو، لا وصفًا لتوليد صورة.",
  "Enter your script here...": "اكتب السيناريو هنا…",
  "Loading...": "جارٍ التحميل…",
  " characters": " حرفًا",
  "Surprise me": "اقترح فكرة عشوائية",
  "Chat about this": "ناقش هذا مع المساعد",
  "to generate": "للتوليد",
  "Cancel": "إلغاء",
  "Starting…": "جارٍ البدء…",
  "Start blank": "ابدأ من الصفر",
  "Sign in to Generate": "سجّل الدخول لبدء التوليد",
  "Generating…": "جارٍ التوليد…",
  "Analyzing elements…": "جارٍ تحليل العناصر…",
  "Adding character images…": "جارٍ إضافة صور الشخصيات…",
  "Generate Copy": "توليد نسخة جديدة",
  "Generate": "توليد",
  "Sample script — make it yours, or hit Generate to see it come to life.": "سيناريو نموذجي — عدّله وفق رؤيتك، أو اضغط «توليد» لترى كيف يتحوّل إلى مشاهد.",
  "Page not found": "الصفحة غير موجودة",
  "The page you're looking for doesn't exist or you don't have access to it.": "الصفحة التي تبحث عنها غير موجودة أو لا تملك صلاحية الوصول إليها.",
  "Go home": "العودة إلى الصفحة الرئيسية",
  "Something went wrong": "حدث خطأ",
  "An unexpected error occurred": "حدث خطأ غير متوقع",
  "Try again": "إعادة المحاولة",
  "Language": "اللغة",
  "Sidebar": "الشريط الجانبي",
  "Displays the mobile sidebar.": "يعرض الشريط الجانبي على الهاتف.",
  "Settings error": "خطأ في الإعدادات"
} as const;

export type MessageKey = keyof typeof arabicMessages;
export type Locale = 'en' | 'ar';

export function parseLocale(value: unknown): Locale {
  return value === 'ar' ? 'ar' : 'en';
}

export function directionFor(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function translate(locale: Locale, key: MessageKey): string {
  return locale === 'ar' ? arabicMessages[key] : key;
}
