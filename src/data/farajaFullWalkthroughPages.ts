// Full 35-Page Comprehensive Specification & Complete User Guide for Faraja Meyar System (Version 5.0.0)
// Covers every module across Personnel, Culture (8 Sections + 4 Active Steps + 46-Job Behavioral Charter + 10-Page PDF Manual + Hadi Insight Form),
// Competency-KPI 3-Step Chain & 5x4 Matrix, TFP Productivity Dashboard, Print Preview & RTL Print/PDF Standard,
// Payroll Bonus & Housing Formulas, Health & Police Emotional Intelligence, Recruitment, Command Center 360, EWS/DSS Transfers, and 31-Province GIS.

export interface WalkthroughPageItem {
  pageNumber: number;
  messageNumber: number;
  chapterId: 'intro' | 'employee' | 'culture' | 'evaluator' | 'manager' | 'gis' | 'synergy';
  chapterTitle: string;
  pageTitle: string;
  pageSubtitle: string;
  contentHtml: string;
  markdownContent: string;
}

export const WALKTHROUGH_PAGES_META = [
  {
    message: 1,
    chapter: 'معماری کلان، هویت بصری، سطوح دسترسی و راهنمای ناوبری سامانه',
    pages: '۱ تا ۳',
    count: 3,
    trigger: 'پیام شماره ۱ (فصل اول: معماری کلان، اهداف هشت‌گانه، سطوح دسترسی سه‌گانه و راهنمای ناوبری سامانه معیار) را کامل تدوین کن.'
  },
  {
    message: 2,
    chapter: 'پیشخوان پرسنل، کارنامه عملکرد، بهره‌وری TFP، نسخه قابل چاپ و خدمات پشتیبانی',
    pages: '۴ تا ۱۱',
    count: 8,
    trigger: 'پیام شماره ۲ (فصل دوم: راهنمای جامع کارنامه عملکرد، داشبورد TFP، نسخه قابل چاپ، مسیر شغلی و خدمات رفاهی و طب کار) را کامل تدوین کن.'
  },
  {
    message: 3,
    chapter: 'آیین‌نامه اتصال نمره عملکرد و بهره‌وری به پاداش فیش حقوقی و فرمول مسکن سازمانی',
    pages: '۱۲ و ۱۳',
    count: 2,
    trigger: 'پیام شماره ۳ (فصل سوم: آیین‌نامه پاداش فیش حقوقی و فرمول ۶ متغیره مسکن سازمانی) را کامل تدوین کن.'
  },
  {
    message: 4,
    chapter: 'زیست‌بوم جامع فرهنگ سازمانی (۸ بخش تب فرهنگ، ارزیابی ۴ سطحی، سامانه هادی، ۴ گام فرهنگ‌سازی و منشور ۴۶ شغل)',
    pages: '۱۴ تا ۲۱',
    count: 8,
    trigger: 'پیام شماره ۴ (فصل چهارم: فرهنگ سازمانی ۸ بخشی، ارزیابی ۴ سطحی، فرم بینش سامانه هادی، فرهنگ‌سازی و سفیران و منشور مشاغل) را کامل تدوین کن.'
  },
  {
    message: 5,
    chapter: 'فرآیند سه‌گانه شایستگی-KPI، ماتریس ۵×۴، ارزیابی میدانی، EWS و گزینش ۵ مرحله‌ای',
    pages: '۲۲ تا ۲۶',
    count: 5,
    trigger: 'پیام شماره ۵ (فصل پنجم: زنجیره سه‌گانه شرح شغل-شایستگی-KPI، ماتریس ۵×۴، ارزیاب، غربالگری EWS و گزینش) را کامل تدوین کن.'
  },
  {
    message: 6,
    chapter: 'راهنمای سطح فرماندهی، مرکز کنترل ۳۶۰ درجه، مقایسه نیروها و DSS انتقالات جفتی',
    pages: '۲۷ تا ۳۰',
    count: 4,
    trigger: 'پیام شماره ۶ (فصل ششم: مرکز فرماندهی ۳۶۰ درجه، رتبه‌بندی و مقایسه نیروها، جانشین‌پروری و DSS انتقالات) را کامل تدوین کن.'
  },
  {
    message: 7,
    chapter: 'سند آمایش سرزمینی فراجا بر اساس GIS و نقشه حرارتی ۳۱ استان کشور',
    pages: '۳۱ و ۳۲',
    count: 2,
    trigger: 'پیام شماره ۷ (فصل هفتم: سند آمایش سرزمینی GIS، هفت لایه حرارتی و پایش مرزهای رده الف) را کامل تدوین کن.'
  },
  {
    message: 8,
    chapter: 'چرخه ۷ مرحله‌ای هم‌افزایی داده‌ها، امنیت RBAC، استاندارد چاپ/PDF و افق ۱۴۱۰',
    pages: '۳۳ تا ۳۵',
    count: 3,
    trigger: 'پیام شماره ۸ (فصل هشتم: چرخه هم‌افزایی داده‌ها، امنیت RBAC، راهنمای چاپ استاندارد و افق ۱۴۱۰) را کامل تدوین کن.'
  },
];

export const MASTER_GEMINI_PROMPT = `نقش شما: مشاور ارشد سیستم‌های مدیریت سرمایه انسانی، مهندسی فرهنگ سازمانی، سنجش شایستگی و بهره‌وری و آیین‌نامه‌نویسی نظامی در نیروهای مسلح (فرماندهی انتظامی جمهوری اسلامی ایران - فراجا).
ورودی: سند جامع شناسنامه کارکردی، معماری و راهنمای کامل ۳۵ صفحه‌ای سامانه معیار فراجا (نسخه ۵.۰.۰ نهایی - ویرایش آبان ۱۴۰۵).

دستورالعمل اجرایی:
۱. خروجی را دقیقاً مطابق با ۳۵ صفحه رسمی پیش‌بینی‌شده در ۸ بسته پیام مجزا و تفکیک‌شده تدوین نمایید.
۲. از هرگونه خلاصه‌سازی، کلی‌گویی و حذف جزئیات عملیاتی خودداری کنید؛ متن‌ها باید شامل راهنمای گام‌به‌گام کاربری (Step-by-Step Walkthrough)، مسیرهای دقیق صفحه، جداول ضرایب و فرمول‌های ریاضی مصوب باشند.
۳. در فصل دوم، جزئیات کامل کارنامه عملکرد، نقاط نیازمند بهبود، جانشین‌پروری، داشبورد TFP و سامانه «نسخه قابل چاپ (Print Preview)» همراه با قواعد شکست صفحه و ایزوله‌سازی راست‌چین/چپ‌چین (RTL/LTR و نشانه‌های >>) را تشریح کنید.
۴. در فصل چهارم (فرهنگ سازمانی)، ساختار ۸ بخشی تب فرهنگ، تفکیک نام‌گذاری «بخش» در صفحه اصلی و «گام» در کارگاه فرهنگ‌سازی (گام ۱ رسانه هفتگی، گام ۲ مدرسه فرماندهان، تعلیق موقت گام ۳، گام ۴ پرونده انتصابات و گام ۵ آکادمی سفیران)، منشور رفتاری ۴۶ شغل، فرمول ارزیابی ۴ سطحی (۴۰٪ رئیس، ۳۰٪ مردم، ۱۵٪ همکار، ۱۵٪ خوداظهاری)، دوره‌ساز سجا و فرم بینش ۵ بخشی ارسالی به سامانه هادی (با ۳ قاعده صیانتی) و دستورالعمل PDF ده صفحه‌ای فرهنگ را به صورت کامل بنویسید.
۵. در فصل پنجم تا هشتم، زنجیره سه‌گانه شرح شغل ⬅️ شایستگی ⬅️ KPI، ماتریس ۵×۴، غربالگری فرسودگی EWS، گزینش ۵ مرحله‌ای، مرکز فرماندهی ۳۶۰ درجه، مقایسه دو نیرو، DSS انتقالات جفتی، نقشه ۷ لایه GIS ۳۱ استان و چرخه هم‌افزایی داده‌ها را کامل تدوین کنید.`;

export const FARAJA_FULL_24_PAGES: WalkthroughPageItem[] = [
  // =========================================================================
  // MESSAGE 1: CHAPTER 1 - ARCHITECTURE & NAVIGATION (PAGES 1 - 3)
  // =========================================================================
  {
    pageNumber: 1,
    messageNumber: 1,
    chapterId: 'intro',
    chapterTitle: 'فصل اول: معماری کلان، هویت بصری و راهبری سامانه',
    pageTitle: 'شناسنامه رسمی نسخه ۵.۰.۰، ابلاغیه ستادی و اهداف هشت‌گانه راهبردی سامانه معیار',
    pageSubtitle: 'چارچوب جامع مدیریت عملکرد، شایستگی، بهره‌وری عملیاتی، مهندسی فرهنگ و یکپارچگی با سامانه‌های سجا و هادی',
    contentHtml: `
      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-300">
          <table class="w-full text-xs">
            <tbody>
              <tr><td class="font-bold py-1 w-44">سازمان متبوع:</td><td>ستاد کل نیروهای مسلح - فرماندهی انتظامی جمهوری اسلامی ایران (فراجا)</td></tr>
              <tr><td class="font-bold py-1">معاونت‌های مجری و ناظر:</td><td>معاونت نیروی انسانی، پلیس پیشگیری، معاونت تربیت و آموزش (سجا) و بازرسی کل فراجا</td></tr>
              <tr><td class="font-bold py-1">عنوان رسمی سامانه:</td><td>سامانه جامع «معیار» (مدیریت عملکرد، شایستگی شغلی، بهره‌وری کل عوامل و مهندسی فرهنگ سازمانی)</td></tr>
              <tr><td class="font-bold py-1">شماره سند مصوب:</td><td><code dir="ltr">فراجا/معیار/۱۴۰۵/۵۰۰-ج</code> | سطح طبقه‌بندی: اداری سازمانی | متصل به وب‌سرویس سامانه جامع هادی</td></tr>
              <tr><td class="font-bold py-1">نسخه و حجم مستند:</td><td><strong>نسخه ۵.۰.۰ نهایی (ویرایش آبان ۱۴۰۵) — ۳۵ صفحه رسمی A4 در ۸ بسته پیام</strong></td></tr>
            </tbody>
          </table>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. مقدمه و فلسفه تحول نسخه ۵.۰.۰ سامانه معیار</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          فرماندهی انتظامی جمهوری اسلامی ایران (فراجا) برای پایش دقیق، عادلانه و داده‌محور سرمایه انسانی در کلانتری‌ها، پاسگاه‌های انتظامی، پلیس‌های تخصصی و رده‌های مرزبانی سراسر کشور، سامانه «معیار» را به عنوان ستون فقرات ارزیابی و تعالی سازمانی طراحی کرده است. در <strong>نسخه ۵.۰.۰</strong>، تمامی حلقه‌های ارزیابی عملکرد کمّی (KPI)، بهره‌وری کل عوامل (TFP)، زنجیره سه‌گانه شایستگی‌های ۴۶ شغل کلانتری، زیست‌بوم ۸ بخشی فرهنگ سازمانی، منشور رفتاری مشاغل، سامانه چاپ استاندارد (Print Preview) و پیوند برخط با سامانه جامع هدایت فرهنگی «هادی» و آموزش مجازی «سجا» در یک پلتفرم یکپارچه گردآوری شده‌اند.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. هشت هدف راهبردی کلان سامانه معیار فراجا</h3>
        <ol class="list-decimal list-inside space-y-1.5 text-xs text-slate-700">
          <li><strong>زنجیره سه‌گانه شایستگی و شاخص‌های KPI:</strong> اتصال مستقیم شرح وظایف ۴۶ شغل کلانتری به شایستگی‌های استخراج‌شده و تبدیل آن‌ها به شاخص‌های عینی و قابل سنجش عملکرد.</li>
          <li><strong>مهندسی و پایش ۸ بخشی فرهنگ سازمانی + منشور مشاغل:</strong> سنجش سه‌لایه شاین و ارزیابی ۳۶۰ درجه ۴ سطحی، توانمندسازی بدون برچسب‌زنی، ۴ گام فعال فرهنگ‌سازی و سفیران، و تدوین راهنمای عملی اجرای فرهنگی برای تک‌تک مشاغل.</li>
          <li><strong>تبادل صیانتی داده با سامانه جامع هادی (فرم بینش گام ۱):</strong> مخابره داده‌های تجمیعی و بی‌نام عارضه‌های رفتاری-شناختی در قالب فرم ۵ بخشی با رعایت کامل مرزهای ممنوعه سه‌گانه.</li>
          <li><strong>پایش علمی بهره‌وری کل عوامل (TFP) و شبیه‌ساز رشد:</strong> تحلیل نسبت ستانده‌های مأموریتی (کشف جرم، زمان واکنش ۱۱۰، رضایت ۱۹۷) به نهاده‌های انسانی و لجستیکی.</li>
          <li><strong>استانداردسازی خروجی‌های رسمی و نسخه قابل چاپ (Print Preview):</strong> ارائه پیش‌نمایش تنظیم‌پذیر A4 (عمودی/افقی، مقیاس فونت، کنترل شکست صفحه و ایزوله‌سازی جهت RTL/LTR) پیش از پرینت.</li>
          <li><strong>اتصال شفاف کارنامه به پاداش فیش حقوقی و نوبت مسکن سازمانی:</strong> محاسبه خودکار و بدون سلیقه پاداش کارایی و امتیاز ۶ متغیره تخصیص منزل سازمانی.</li>
          <li><strong>پیشگیری از فرسودگی شغلی (EWS)، هوش هیجانی پلیسی و انتقالات هوشمند (DSS):</strong> غربالگری ریسک فرسودگی و جایابی جفتی هم‌تراز بدون افت چارت سازمانی.</li>
          <li><strong>آمایش سرزمینی هوشمند سرمایه انسانی (GIS بند ۳-۷):</strong> پایش برخط ۳۱ استان کشور در ۷ لایه حرارتی چوروپلت و صدور هشدار مرزهای رده الف.</li>
        </ol>
      </div>
    `,
    markdownContent: `### صفحه ۱: شناسنامه رسمی نسخه ۵.۰.۰، ابلاغیه ستادی و اهداف هشت‌گانه راهبردی
**سازمان متبوع:** ستاد کل نیروهای مسلح - فرماندهی انتظامی جمهوری اسلامی ایران (فراجا)
**شماره سند مصوب:** فراجا/معیار/۱۴۰۵/۵۰۰-ج | **نسخه:** ۵.۰.۰ نهایی (۳۵ صفحه رسمی A4)

#### ۱. فلسفه تحول نسخه ۵.۰.۰:
یکپارچه‌سازی کامل زنجیره عملکرد (KPI و TFP)، شایستگی شغلی (۴۶ شغل کلانتری)، زیست‌بوم ۸ بخشی فرهنگ سازمانی، منشور رفتاری مشاغل، نسخه قابل چاپ استاندارد (Print Preview) و اتصال برخط به سامانه‌های «سجا» و «هادی».

#### ۲. هشت هدف راهبردی کلان:
۱. زنجیره سه‌گانه شرح شغل ⬅️ شایستگی ⬅️ شاخص KPI.
۲. زیست‌بوم ۸ بخشی فرهنگ سازمانی، ارزیابی ۴ سطحی و منشور رفتاری مشاغل.
۳. تبادل تجمیعی بی‌نام «فرم بینش (گام ۱)» با سامانه جامع هادی.
۴. مدیریت بهره‌وری کل عوامل (TFP) و شبیه‌ساز تصمیم‌یار رشد.
۵. استانداردسازی خروجی چاپ و پیش‌نمایش تنظیم‌پذیر (Print Preview) با رفع کامل ناهماهنگی RTL/LTR.
۶. اتصال عینی کارنامه به پاداش حقوق و امتیاز ۶ متغیره مسکن سازمانی.
۷. غربالگری فرسودگی شغلی EWS، پایش هوش هیجانی پلیسی و انتقالات جفتی DSS.
۸. آمایش سرزمینی GIS در ۳۱ استان و پایش مرزهای رده الف.`
  },

  {
    pageNumber: 2,
    messageNumber: 1,
    chapterId: 'intro',
    chapterTitle: 'فصل اول: معماری کلان، هویت بصری و راهبری سامانه',
    pageTitle: 'معماری ۵ لایه فناوری، پالت رنگی انتظامی و سوییچر نقش‌های سه‌گانه',
    pageSubtitle: 'ساختار فنی رابط کاربری، تفکیک سطوح دسترسی پرسنل، ارزیاب و فرمانده و استانداردهای کنتراست بصری',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. معماری ۵ لایه نرم‌افزاری سامانه معیار</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-2 border border-slate-300 w-24">لایه معماری</th>
                <th class="p-2 border border-slate-300 w-44">عنوان لایه</th>
                <th class="p-2 border border-slate-300">مسئولیت‌ها و ماژول‌های عملیاتی</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr>
                <td class="p-2 border font-bold">لایه ۱</td>
                <td class="p-2 border font-bold text-slate-900">سرمایه انسانی و هویت پایه</td>
                <td class="p-2 border">پروفایل ۳۶۰ درجه پرسنلی، کارت پاسداری هوشمند، اطلاعات ۴۶ شغل کلانتری و چارت سلسله‌مراتبی یگان.</td>
              </tr>
              <tr>
                <td class="p-2 border font-bold">لایه ۲</td>
                <td class="p-2 border font-bold text-indigo-900">عملکرد، KPI و بهره‌وری (TFP)</td>
                <td class="p-2 border">موتور محاسبه نمرات فصلی، کارنامه بهره‌وری کل عوامل، کمیسیون اعتراضات ماده ۱۶۴ و مقایسه تطبیقی.</td>
              </tr>
              <tr>
                <td class="p-2 border font-bold">لایه ۳</td>
                <td class="p-2 border font-bold text-purple-900">شایستگی، مسیر رشد و EWS</td>
                <td class="p-2 border">زنجیره شرح شغل ⬅️ شایستگی ⬅️ KPI، ماتریس ۵×۴، گانت‌چارت ترفیع، هوش هیجانی پلیسی و غربالگری فرسودگی.</td>
              </tr>
              <tr>
                <td class="p-2 border font-bold">لایه ۴</td>
                <td class="p-2 border font-bold text-emerald-900">زیست‌بوم فرهنگ و وب‌سرویس هادی</td>
                <td class="p-2 border">سنجش ۳ لایه شاین، ارزیابی ۴ سطحی، ۴ گام فرهنگ‌سازی و سفیران، منشور رفتاری مشاغل، سجا و فرم بینش هادی.</td>
              </tr>
              <tr>
                <td class="p-2 border font-bold">لایه ۵</td>
                <td class="p-2 border font-bold text-amber-900">فرماندهی، آمایش GIS و خروجی رسمی</td>
                <td class="p-2 border">مرکز کنترل ۳۶۰ درجه، DSS انتقالات جفتی، نقشه حرارتی ۳۱ استان، نسخه قابل چاپ A4 و گزارش‌های اکسل.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. پالت رنگی انتظامی و ارگونومی شیفت‌های شبانه‌روزی</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-emerald-950 text-white border border-emerald-800 space-y-1">
            <span class="font-bold text-emerald-300">سبز تیره انتظامی (<code dir="ltr">#081d11</code>)</span>
            <p class="text-[11px] text-slate-200">هویت رسمی فراجا، اقتدار قانون‌مدار، نشان‌های صیانت فرهنگی و محورهای اصلی نوار ناوبری.</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-900 text-white border border-slate-700 space-y-1">
            <span class="font-bold text-slate-200">سرمه‌ای ستادی (<code dir="ltr">#0f172a</code>)</span>
            <p class="text-[11px] text-slate-300">سربرگ کارت‌های هویتی، نوار فرماندهی اجرایی (Command Bar) و محیط متمرکز تحلیل داده.</p>
          </div>
          <div class="p-3 rounded-xl bg-amber-600 text-white border border-amber-500 space-y-1">
            <span class="font-bold text-amber-100">طلایی کهربایی و نیلی معیار</span>
            <p class="text-[11px] text-amber-100">نشانه‌های درجات نظامی، هاب افتخارات اشرف، دکمه‌های نسخه قابل چاپ و وضعیت‌های همگام‌سازی هادی.</p>
          </div>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۳. سوییچر بلادرنگ نقش‌های سه‌گانه (Role Switcher)</h3>
        <ul class="list-disc list-inside space-y-1 text-xs text-slate-700">
          <li><strong>نقش ۱ — پرسنل و کادر (<code dir="ltr">employee</code>):</strong> دسترسی به پیشخوان فردی، کارنامه عملکرد، نقاط قوت و بهبود، مسیر شغلی، رادار شایستگی، مشارکت فرهنگی و خدمات رفاهی/حقوقی.</li>
          <li><strong>نقش ۲ — ارزیاب شایستگی (<code dir="ltr">evaluator</code>):</strong> دسترسی به زنجیره سه‌گانه مدیریت شایستگی، درختواره پویا، کارتابل ارزیابی میدانی، قیف ۵ مرحله‌ای گزینش و تحلیل واکاوی فرهنگی.</li>
          <li><strong>نقش ۳ — فرمانده و مدیر یگان (<code dir="ltr">manager</code>):</strong> دسترسی به مرکز فرماندهی ۳۶۰ درجه، پایش نیروهای برتر و نیازمند بهبود، مقایسه دو نیرو، ماتریس یگانی، DSS انتقالات، GIS کشور و ابلاغ‌های هادی.</li>
        </ul>
      </div>
    `,
    markdownContent: `### صفحه ۲: معماری ۵ لایه فناوری، پالت رنگی انتظامی و سوییچر نقش‌های سه‌گانه
#### ۱. لایه‌های پنج‌گانه سامانه معیار:
۱. سرمایه انسانی و هویت پایه | ۲. عملکرد، KPI و بهره‌وری TFP | ۳. شایستگی، مسیر رشد و EWS | ۴. زیست‌بوم فرهنگ و هادی | ۵. فرماندهی، GIS و خروجی چاپی رسمی.

#### ۲. تفکیک دسترسی سه نقش اصلی:
- **پرسنل (Employee):** پیشخوان فردی، کارنامه عملکرد، شایستگی، مشارکت فرهنگی و خدمات رفاهی/حقوقی.
- **ارزیاب (Evaluator):** مدیریت زنجیره ۳ مرحله‌ای شایستگی، ماتریس ۵×۴، ارزیابی میدانی و گزینش.
- **فرمانده/مدیر (Manager):** مرکز کنترل ۳۶۰ درجه، مقایسه نیروها، جانشین‌پروری، DSS انتقالات، GIS و ابلاغ به سامانه هادی.`
  },

  {
    pageNumber: 3,
    messageNumber: 1,
    chapterId: 'intro',
    chapterTitle: 'فصل اول: معماری کلان، هویت بصری و راهبری سامانه',
    pageTitle: 'راهنمای کامل نوار فرماندهی، منوی کناری، جستجوی سراسری و ابزارهای راهنما',
    pageSubtitle: 'آموزش سریع کار با ناوبری سامانه، شورتکات Ctrl+K، استوری‌های گشت و دریافت مستندات چاپی',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. راهنمای گام‌به‌گام ناوبری و دسترسی سریع به بخش‌ها</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          ساختار منوی سامانه معیار بر پایه نقش انتخاب‌شده در بالای سایدبار به صورت پویا تغییر می‌کند تا کاربر با شلوغی منوهای غیرمرتبط مواجه نشود. علاوه بر این، ابزارهای سراسری هدر در تمامی صفحات سامانه در دسترس هستند:
        </p>

        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-2 border border-slate-300 w-44">ابزار در نوار بالایی / کناری</th>
                <th class="p-2 border border-slate-300">کارکرد عملیاتی و راهنمای استفاده کاربر</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr>
                <td class="p-2 border font-bold">جستجوگر سراسری (<code dir="ltr">Ctrl + K</code>)</td>
                <td class="p-2 border">با فشردن کلیدهای ترکیبی <code dir="ltr">Ctrl + K</code> یا کلیک بر نوار جستجوی بالای صفحه، نام هر زیرسامانه، صفحه، شاخص یا فرم خدمتی را تایپ کرده و مستقیماً به آن منتقل شوید.</td>
              </tr>
              <tr>
                <td class="p-2 border font-bold">سوییچر تغییر نقش</td>
                <td class="p-2 border">در بخش بالای منوی سمت راست، می‌توانید نقش خود را بین «کاربر/پرسنل»، «ارزیاب» و «فرمانده/مدیر» جابجا کنید؛ کلیه تب‌ها و کارت‌ها بلافاصله متناسب با نقش جدید بازچینی می‌شوند.</td>
              </tr>
              <tr>
                <td class="p-2 border font-bold">استوری‌های افتخارات و مدال‌ها</td>
                <td class="p-2 border">آیکون نشان طلایی در نوار بالا، استوری‌های روزانه کشفیات گشت، پروژه‌های رفاهی و مدال‌های «هاب شایستگی اشرف» را نمایش می‌دهد.</td>
              </tr>
              <tr>
                <td class="p-2 border font-bold">دکمه «سند معیار (PDF)»</td>
                <td class="p-2 border">بازکننده همین شناسنامه جامع ۳۵ صفحه‌ای همراه با امکان فیلتر فصلی، چاپ مستقیم A4، دانلود HTML مستقل و دانلود نسخه متنی مارک‌داون.</td>
              </tr>
              <tr>
                <td class="p-2 border font-bold">دستورالعمل فرهنگ (PDF)</td>
                <td class="p-2 border">در تب فرهنگ سازمانی و منوی کناری، دسترسی مستقیم به دستورالعمل ۱۰ صفحه‌ای تخصصی فرهنگ (<code dir="ltr">/culture?tab=manual</code>) فراهم شده است.</td>
              </tr>
              <tr>
                <td class="p-2 border font-bold">زیرناوبری صفحات (Sub-Tabs)</td>
                <td class="p-2 border">در هر ماژول اصلی (مانند عملکرد، فرهنگ، سلامت و میز خدمت)، نوار تب‌های افقی زیر هدر مسیر جابجایی میان زیرصفحات تخصصی آن ماژول را یک‌کلیکی می‌کند.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. نقشه مسیرهای اصلی سامانه معیار (Quick Route Directory)</h3>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-slate-700">
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>پیشخوان:</strong> <code dir="ltr">/home</code></div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>عملکرد و TFP:</strong> <code dir="ltr">/performance</code></div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>فرهنگ و منشور:</strong> <code dir="ltr">/culture</code></div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>مدیریت شایستگی:</strong> <code dir="ltr">/evaluator/competency-management</code></div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>مرکز فرماندهی:</strong> <code dir="ltr">/manager/command-center</code></div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>آمایش GIS کشور:</strong> <code dir="ltr">/geographic-analysis</code></div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>انتقالات DSS:</strong> <code dir="ltr">/transfers</code></div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>جذب و گزینش:</strong> <code dir="ltr">/recruitment</code></div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>سلامت و هوش هیجانی:</strong> <code dir="ltr">/health</code></div>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۳: راهنمای کامل نوار فرماندهی، منوی کناری، جستجوی سراسری و ابزارهای راهنما
#### ۱. ابزارهای ناوبری و بهره‌وری کاربری:
- **جستجوی سریع (\`Ctrl + K\`):** جستجو و پرش مستقیم به هر فرم، صفحه یا گزارش.
- **سوییچر نقش:** جابجایی فوری بین دید پرسنل، ارزیاب و فرمانده.
- **دکمه سند معیار (PDF) و دستورالعمل فرهنگ (PDF):** مشاهده، دانلود و چاپ استاندارد مستندات مرجع.
- **مسیرهای کلیدی:** \`/home\`, \`/performance\`, \`/culture\`, \`/evaluator/competency-management\`, \`/manager/command-center\`, \`/geographic-analysis\`, \`/transfers\`, \`/recruitment\`, \`/health\`.`
  },

  // =========================================================================
  // MESSAGE 2: CHAPTER 2 - PERSONNEL, PERFORMANCE, TFP & PRINT PREVIEW (PAGES 4 - 11)
  // =========================================================================
  {
    pageNumber: 4,
    messageNumber: 2,
    chapterId: 'employee',
    chapterTitle: 'فصل دوم: خدمات پرسنل، کارنامه عملکرد، TFP و نسخه قابل چاپ',
    pageTitle: 'پیشخوان اصلی پرسنل (/home)، کارت پاسداری هوشمند و هاب شایستگی اشرف',
    pageSubtitle: 'درگاه یکپارچه هویتی مأمور، خلاصه وضعیت ۴ گانه و استوری‌های افتخارات یگان',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. کارکردهای پیشخوان اصلی پرسنل (مسیر <code dir="ltr">/home</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          صفحه پیشخوان (<code dir="ltr">/home</code>) میز کار روزانه هر مأمور یا فرمانده است. بلافاصله پس از ورود، کارت هویتی پاسداری هوشمند، وضعیت شیفت جاری، تراز نمره عملکرد فصلی، شاخص بهره‌وری کل عوامل (TFP)، خلاصه تراز فرهنگ سازمانی و میانبرهای دسترسی سریع به پرکاربردترین بخش‌ها به نمایش درمی‌آیند.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. کارت هویتی پاسداری هوشمند (Guard Smart ID Card)</h3>
        <div class="p-4 rounded-xl bg-gradient-to-r from-emerald-950 to-slate-900 text-white border border-emerald-700 space-y-2 text-xs">
          <div class="flex items-center justify-between border-b border-emerald-800/60 pb-2">
            <span class="font-bold text-amber-300">کارت پاسداری هوشمند فراجا (متصل به سامانه معیار و هادی)</span>
            <span class="font-mono text-[11px] text-slate-300" dir="ltr">ID: 40129834</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px]">
            <div>نام و درجه: <strong class="text-white">ستوان‌دوم محمدرضا یزدان‌پناه</strong></div>
            <div>سمت مصوب: <strong class="text-white">مامور ارشد گشت ۱۱۰</strong></div>
            <div>یگان خدمتی: <strong class="text-white">کلانتری ۱۰۳ گاندی - فاتب</strong></div>
            <div>نمره عملکرد: <strong class="text-emerald-400">۷۸ از ۱۰۰ (خیلی خوب)</strong></div>
            <div>شاخص بهره‌وری TFP: <strong class="text-amber-300">۹۱.۴٪</strong></div>
            <div>رتبه در یگان: <strong class="text-sky-300">رتبه ۳ از ۴۶ نفر</strong></div>
            <div>ضریب پاداش فصلی: <strong class="text-emerald-400">۱.۲۴ برابر</strong></div>
            <div>وضعیت شیفت: <strong class="text-emerald-400">آماده‌به‌خدمت / گشت الف</strong></div>
          </div>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۳. نوار استوری‌های گشت و هاب شایستگی اشرف</h3>
        <ul class="list-disc list-inside space-y-1 text-xs text-slate-700">
          <li><strong>استوری‌های افتخارات و کشفیات گشت:</strong> بازتاب سریع مأموریت‌های موفق ۲۴ ساعت اخیر، تقدیرنامه‌های ثبت‌شده در سامانه ۱۹۷ و اطلاعیه‌های رفاهی.</li>
          <li><strong>هاب شایستگی اشرف (Gamification Hub):</strong> نمایش مدال‌های مکتسبه (نشان تیراندازی فاتح، انضباط طلایی، واکنش سریع ۱۱۰، صیانت اداری) و امتیازات قابل تبدیل به تسهیلات رفاهی.</li>
        </ul>
      </div>
    `,
    markdownContent: `### صفحه ۴: پیشخوان اصلی پرسنل (/home)، کارت پاسداری هوشمند و هاب شایستگی اشرف
#### ۱. پیشخوان فردی (/home):
نمایش لحظه‌ای کارت هویتی مأمور، نمره کارنامه عملکرد، ضریب پاداش فصلی، رتبه یگانی، شاخص TFP و دسترسی یک‌کلیکی به ماژول‌های اصلی.

#### ۲. استوری‌های گشت و هاب اشرف:
انعکاس کشفیات شاخص روزانه، رضایت‌های مردمی سامانه ۱۹۷ و اعطای نشان‌های افتخار مهارتی و صیانتی.`
  },

  {
    pageNumber: 5,
    messageNumber: 2,
    chapterId: 'employee',
    chapterTitle: 'فصل دوم: خدمات پرسنل، کارنامه عملکرد، TFP و نسخه قابل چاپ',
    pageTitle: 'کارنامه عملکرد فصلی (/performance)، شاخص‌های KPI و کمیسیون اعتراضات ماده ۱۶۴',
    pageSubtitle: 'راهنمای کامل ۴ تب کارنامه، عقربه ارزیابی فصلی، ثبت خوداظهاری و گردش کار لایحه اعتراضی',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. ساختار چهار تب تخصصی در صفحه اصلی عملکرد (<code dir="ltr">/performance</code>)</h3>
        <ol class="list-decimal list-inside space-y-1 text-xs text-slate-700">
          <li><strong>تب ۱ — کارنامه فصلی و شاخص‌ها:</strong> عقربه تعاملی نمره کل بین ۴ فصل (بهار تا زمستان)، ۴ بعد عملکردی، فیلتر نوع ملاک (نتیجه‌ای، عملکردی، رفتاری) و جدول کامل شاخص‌های KPI.</li>
          <li><strong>تب ۲ — داشبورد تحلیلی بهره‌وری:</strong> رصد کلان شاخص‌های کشف، زمان واکنش ۱۱۰ و بهره‌وری نیروی انسانی و ناوگان.</li>
          <li><strong>تب ۳ — کارتابل خوداظهاری و اعتراضات:</strong> ثبت مستندات میدانی برای هر شاخص و ارسال لایحه اعتراض رسمی به کمیسیون ماده ۱۶۴ فراجا با صدور کد رهگیری (<code dir="ltr">OBJ-103-...</code>).</li>
          <li><strong>تب ۴ — سوابق ارزیابی و مقایسه فصول:</strong> مقایسه تطبیقی ۴ فصل متوالی جهت احراز شرط ۳ دوره «خیلی خوب/ممتاز» برای ارشدیت تشویقی ترفیع.</li>
        </ol>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. ابعاد چهارگانه کارنامه عملکرد عملیاتی و وزن استاندارد</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-2 border border-slate-300">محور ارزیابی</th>
                <th class="p-2 border border-slate-300">وزن در کارنامه</th>
                <th class="p-2 border border-slate-300">سنجه‌های عینی اندازه‌گیری (KPI)</th>
                <th class="p-2 border border-slate-300">حد نصاب هدف</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr>
                <td class="p-2 border font-bold">۱. عملکرد مأموریتی و صفی</td>
                <td class="p-2 border font-bold text-emerald-800">۳۵٪</td>
                <td class="p-2 border">حضور و استقرار به موقع در گشت‌های ابلاغی ۱۱۰ و پوشش محورهای استحفاظی</td>
                <td class="p-2 border">حداقل ۸۰٪</td>
              </tr>
              <tr>
                <td class="p-2 border font-bold">۲. انضباط رفتاری، حضور و ۱۹۷</td>
                <td class="p-2 border font-bold text-emerald-800">۲۵٪</td>
                <td class="p-2 border">رضایت شهروندان و شاکیان، آراستگی نظامی، نگهداری سلاح و سلامت موتور/خودرو</td>
                <td class="p-2 border">حداقل ۸۵٪</td>
              </tr>
              <tr>
                <td class="p-2 border font-bold">۳. نتایج عملیاتی و کشف</td>
                <td class="p-2 border font-bold text-emerald-800">۲۵٪</td>
                <td class="p-2 border">تعداد مأموریت‌های ضربتی، دستگیری سارقین سر صحنه و انتقال گزارش‌های تجسس</td>
                <td class="p-2 border">حداقل ۸۰٪</td>
              </tr>
              <tr>
                <td class="p-2 border font-bold">۴. سرعت عمل واکنش ۱۱۰</td>
                <td class="p-2 border font-bold text-emerald-800">۱۵٪</td>
                <td class="p-2 border">میانگین زمان رسیدن سر صحنه از لحظه اعلام بیسیم مرکز پیام و صحت کروکی اولیه</td>
                <td class="p-2 border">زیر ۵ دقیقه / ۸۵٪</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۳. راهنمای سریع ثبت خوداظهاری و اعتراض</h3>
        <p class="text-xs text-slate-700 leading-relaxed">
          در جدول شاخص‌ها، دکمه <strong>«ثبت خوداظهاری»</strong> امکان درج گزارش اقدامات میدانی را برای هر سطر باز می‌کند. همچنین از دکمه <strong>«ثبت اعتراض جدید»</strong> می‌توانید شاخص مورد نظر، عامل بازدارنده (خرابی بی‌سیم، ترافیک پیک، تعدد همزمان کدهای ۱۱۰ یا شرایط جوی) و شرح دفاعیه را به کمیسیون ارسال نمایید.
        </p>
      </div>
    `,
    markdownContent: `### صفحه ۵: کارنامه عملکرد فصلی (/performance)، شاخص‌های KPI و کمیسیون اعتراضات
#### ۱. تب‌های چهارگانه عملکرد:
۱. کارنامه فصلی و عقربه امتیاز | ۲. داشبورد تحلیلی بهره‌وری TFP | ۳. کارتابل خوداظهاری و اعتراضات ماده ۱۶۴ | ۴. سوابق مقایسه ۴ فصل.

#### ۲. اوزان چهار بعد عملکردی:
- عملکرد مأموریتی و صفی (۳۵٪)
- انضباط رفتاری و رضایت ۱۹۷ (۲۵٪)
- نتایج عملیاتی و کشف (۲۵٪)
- سرعت عمل واکنش ۱۱۰ (۱۵٪)`
  },

  {
    pageNumber: 6,
    messageNumber: 2,
    chapterId: 'employee',
    chapterTitle: 'فصل دوم: خدمات پرسنل، کارنامه عملکرد، TFP و نسخه قابل چاپ',
    pageTitle: 'تحلیل نقاط نیازمند بهبود (/performance/improvements) و شایستگی‌های جانشین‌پروری',
    pageSubtitle: 'پایش شاخص‌های دارای شکاف، بازخوردهای مربی‌گری، دوره‌های جبرانی و مسیر ارتقا در صفحه جانشین‌پروری',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. ماژول نقاط نیازمند بهبود و توانمندسازی (مسیر <code dir="ltr">/performance/improvements</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          این صفحه به جای رویکرد تنبیهی، شاخص‌هایی را که نمره آن‌ها پایین‌تر از حد انتظار یگان قرار گرفته است (مانند مهارت ارتباط مؤثر در مواجهه اولیه، درصد تحقق گشت‌زنی یا دقت ثبت صورتجلسات) همراه با نمودار مقایسه‌ای سه‌فصله (بهار، تابستان، پاییز)، میانگین سازمان و امتیاز رفاهی نمایش می‌دهد.
        </p>
        <ul class="list-disc list-inside space-y-1 text-xs text-slate-700">
          <li><strong>ثبت بازخورد و خوداظهاری شاخص:</strong> روی هر سطر دارای شکاف می‌توان دلایل میدانی را ثبت و بازخورد مربی یا سرپرست را با تاریخ و ساعت دقیق مشاهده کرد.</li>
          <li><strong>ارجاع به آموزش‌های مرتبط:</strong> نمایش مستقیم پادکست‌های آموزشی کوتاه، ویدیوهای مهارتی و کارگاه‌های مرتبط با همان شاخص ضعیف‌شده.</li>
          <li><strong>کادر اعتراض و چاپ پیش‌نمایش:</strong> امکان ارسال اعتراض سریع و دریافت خروجی نسخه قابل چاپ برای پرونده توانمندسازی فردی.</li>
        </ul>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. کارنامه شایستگی و جانشین‌پروری (مسیر <code dir="ltr">/performance/succession</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          در این صفحه وضعیت تطابق شایستگی‌های مأمور برای سمت فعلی («مامور ارشد گشت موتوری ۱۱۰») و آمادگی وی برای تصدی جایگاه هدف جانشین‌پروری («سرتیم گشت موتوری واکنش سریع») در دو جدول مجزا بررسی می‌شود:
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 space-y-1">
            <span class="font-bold text-indigo-950">الف) جدول شایستگی سمت فعلی</span>
            <p class="text-slate-700 text-[11px]">نمایش اهمیت شایستگی (کم تا خیلی زیاد)، وضعیت پیشرفت (خیلی خوب، خوب، قابل قبول، نیازمند بهبود، کسب نشده)، نوع شایستگی (محوری/عمومی/تخصصی) و اتصال آن به شاخص‌های عملکردی.</p>
          </div>
          <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
            <span class="font-bold text-emerald-950">ب) پنل آمادگی جانشین‌پروری (Readiness)</span>
            <p class="text-slate-700 text-[11px]">سنجش درصد آمادگی ارتقای شغلی، شناسایی شکاف‌های باقیمانده تا پست بالاتر و تعیین مسیر توانمندسازی هدفمند جهت آماده شدن در دوره بعدی.</p>
          </div>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۶: نقاط نیازمند بهبود (/performance/improvements) و جانشین‌پروری (/performance/succession)
#### ۱. تحلیل نقاط نیازمند بهبود:
نمایش نمودار سه‌فصله شاخص‌های دارای شکاف، میانگین سازمان، ثبت بازخورد، دوره‌های آموزشی پیشنهادی و ثبت اعتراض.

#### ۲. شایستگی و جانشین‌پروری:
سنجش هم‌زمان شایستگی‌های سمت فعلی و درصد آمادگی تصدی جایگاه جانشین‌پروری هدف به همراه پیوند به شاخص‌های KPI.`
  },

  {
    pageNumber: 7,
    messageNumber: 2,
    chapterId: 'employee',
    chapterTitle: 'فصل دوم: خدمات پرسنل، کارنامه عملکرد، TFP و نسخه قابل چاپ',
    pageTitle: 'داشبورد جامع بهره‌وری کل عوامل (TFP)، منحنی ۲۴ ساعته و ماتریس کارایی مأموریت‌ها',
    pageSubtitle: 'سنجش نسبت ستانده به نهاده در کلانتری‌ها، تحلیل زمان واکنش ۱۱۰ و کیفیت ناوگان و ساعت-نفر',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. فلسفه و شاخص‌های کلیدی بهره‌وری (Total Factor Productivity)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          داشبورد بهره‌وری عملیاتی در سامانه معیار (در تب دوم کارنامه عملکرد و نمای مدیر) با شاخص مرجع <strong>TFP = ۹۱.۴٪</strong> (با رشد <code dir="ltr">+8.2%</code> نسبت به سال گذشته)، نسبت ستانده‌های امنیتی و خدماتی کلانتری ۱۰۳ گاندی را به کل منابع مصرف‌شده (ساعت-نفر کادر، ناوگان موتوری و خودرویی، سوخت، تجهیزات و زمان اداری) اندازه می‌گیرد:
        </p>

        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-1.5 border border-slate-300">کد</th>
                <th class="p-1.5 border border-slate-300">شاخص کلیدی بهره‌وری (TFP KPI)</th>
                <th class="p-1.5 border border-slate-300">وضعیت فعلی</th>
                <th class="p-1.5 border border-slate-300">هدف استاندارد</th>
                <th class="p-1.5 border border-slate-300">رشد / بهبود</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr>
                <td class="p-1.5 border font-mono">TFP-01</td>
                <td class="p-1.5 border font-bold">شاخص کل بهره‌وری عوامل (TFP)</td>
                <td class="p-1.5 border font-bold text-emerald-800">۹۱.۴٪</td>
                <td class="p-1.5 border">۸۵.۰٪</td>
                <td class="p-1.5 border text-emerald-700 font-bold">+۸.۲٪</td>
              </tr>
              <tr>
                <td class="p-1.5 border font-mono">TFP-02</td>
                <td class="p-1.5 border font-bold">میانگین زمان واکنش فوریت‌های ۱۱۰</td>
                <td class="p-1.5 border font-bold text-emerald-800">۶.۸ دقیقه</td>
                <td class="p-1.5 border">زیر ۸.۰ دقیقه</td>
                <td class="p-1.5 border text-emerald-700 font-bold">-۱۸.۱٪ سریع‌تر</td>
              </tr>
              <tr>
                <td class="p-1.5 border font-mono">TFP-03</td>
                <td class="p-1.5 border font-bold">نرخ کشف به وقوع سرقت</td>
                <td class="p-1.5 border font-bold text-emerald-800">۷۴.۵٪</td>
                <td class="p-1.5 border">۷۰.۰٪</td>
                <td class="p-1.5 border text-emerald-700 font-bold">+۸.۴٪</td>
              </tr>
              <tr>
                <td class="p-1.5 border font-mono">TFP-04</td>
                <td class="p-1.5 border font-bold">بهره‌وری ساعت-نفر گشت (مأموریت/شیفت)</td>
                <td class="p-1.5 border font-bold text-indigo-800">۴.۶ مأموریت</td>
                <td class="p-1.5 border">۴.۲ مأموریت</td>
                <td class="p-1.5 border text-emerald-700 font-bold">+۹.۵٪</td>
              </tr>
              <tr>
                <td class="p-1.5 border font-mono">TFP-05</td>
                <td class="p-1.5 border font-bold">ضریب آماده‌به‌کاری ناوگان و تجهیزات</td>
                <td class="p-1.5 border font-bold text-emerald-800">۹۳.۲٪</td>
                <td class="p-1.5 border">۹۰.۰٪</td>
                <td class="p-1.5 border text-emerald-700 font-bold">+۴.۱٪</td>
              </tr>
              <tr>
                <td class="p-1.5 border font-mono">TFP-06</td>
                <td class="p-1.5 border font-bold">نرخ رضایت شهروندان در سامانه ۱۹۷</td>
                <td class="p-1.5 border font-bold text-emerald-800">۸۹.۶٪</td>
                <td class="p-1.5 border">۸۸.۰٪</td>
                <td class="p-1.5 border text-emerald-700 font-bold">+۵.۳٪</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. نمودارهای تحلیلی ۵ گانه و ماتریس کارایی ۸ دسته مأموریت</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          در تب «نمودارهای تحلیلی»، ۵ نمودار شامل روند تاریخی ۵ دوره اخیر، مقایسه زمان واکنش با بار مأموریتی، روند کشف سرقت و ضریب تشویقی، رادار ۶ بعدی مقایسه با میانگین فاتب و <strong>منحنی ۲۴ ساعته بهره‌وری شبانه‌روزی</strong> قابل بررسی است. همچنین در تب «ماتریس مأموریت‌ها»، زمان استاندارد مصوب با میانگین زمان واقعی و نرخ موفقیت در ۸ نوع مأموریت (درگیری و نزاع، سرقت، تصادف، جلب قضایی و...) مقایسه شده و خروجی اکسل ۳ شیتی (<code dir="ltr">Faraja_Productivity_Report_1405.xlsx</code>) تولید می‌گردد.
        </p>
      </div>
    `,
    markdownContent: `### صفحه ۷: داشبورد جامع بهره‌وری کل عوامل (TFP) و ماتریس کارایی مأموریت‌ها
#### ۱. شاخص مرجع TFP و ۶ KPI کلیدی:
شاخص کل بهره‌وری ۹۱.۴٪، زمان واکنش ۱۱۰ برابر ۶.۸ دقیقه، نرخ کشف سرقت ۷۴.۵٪، بهره‌وری ساعت-نفر ۴.۶ مأموریت در شیفت، آماده به‌کاری ناوگان ۹۳.۲٪ و رضایت شهروندان ۸۹.۶٪.

#### ۲. تحلیل‌ها و خروجی‌ها:
۵ نمودار تحلیلی تعاملی (شامل منحنی ۲۴ ساعته شیفت‌ها و رادار ۶ بعدی)، ماتریس کارایی ۸ نوع مأموریت، خروجی اکسل ۳ شیتی و نسخه قابل چاپ.`
  },

  {
    pageNumber: 8,
    messageNumber: 2,
    chapterId: 'employee',
    chapterTitle: 'فصل دوم: خدمات پرسنل، کارنامه عملکرد، TFP و نسخه قابل چاپ',
    pageTitle: 'شبیه‌ساز راهبردی متغیرهای رشد بهره‌وری (What-If Simulator) و رتبه‌بندی یگان‌ها',
    pageSubtitle: 'محاسبه بلادرنگ اثر دیسپچ هوشمند، ساعات آموزش، نگهداری ناوگان و حذف کاغذبازی بر کارایی کلانتری',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. راهنمای کار با شبیه‌ساز راهبردی رشد (What-If Simulator)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          در تب چهارم داشبورد بهره‌وری، فرمانده و کارشناس برنامه‌ریزی می‌تواند پیش از تصویب برنامه‌های عملیاتی، اثر تغییر ۴ اهرم مدیریتی را بر شاخص‌های خروجی شبیه‌سازی کند:
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <span class="font-bold text-slate-900">ورودی‌های قابل تنظیم (۴ اسلایدر)</span>
            <ul class="list-disc list-inside text-[11px] text-slate-600 space-y-0.5">
              <li>درصد استفاده از دیسپچ هوشمند (پیش‌فرض: ۷۵٪)</li>
              <li>ساعات آموزش عملیاتی ماهانه به ازای هر نفر (پیش‌فرض: ۱۶ ساعت)</li>
              <li>شاخص کیفیت نگهداری ناوگان موتوری و خودرویی (پیش‌فرض: ۸۵٪)</li>
              <li>درصد کاهش کاغذبازی و مکاتبات دستی (پیش‌فرض: ۶۵٪)</li>
            </ul>
          </div>
          <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
            <span class="font-bold text-emerald-950">خروجی‌های محاسبه‌شده بلادرنگ</span>
            <ul class="list-disc list-inside text-[11px] text-emerald-900 space-y-0.5">
              <li>نمره پیش‌بینی‌شده بهره‌وری کل عوامل (TFP)</li>
              <li>زمان واکنش جدید فوریت‌های ۱۱۰ (دقیقه)</li>
              <li>درصد پیش‌بینی‌شده نرخ کشف سرقت</li>
              <li>مجموع ساعت-نفر صرفه‌جویی‌شده ماهانه در کلانتری</li>
            </ul>
          </div>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. تب‌های بنچمارک کلانتری‌ها و سبد برنامه‌های اقدام</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          تب پنجم به مقایسه تطبیقی کلانتری ۱۰۳ گاندی با سایر کلانتری‌های هم‌تراز سرکلانتری سوم فاتب می‌پردازد و رتبه یگان را بر اساس ترکیب سرعت واکنش، کشف و رضایت مردمی مشخص می‌سازد. تب ششم («برنامه‌های اقدام و تحول») نیز پروژه‌های اجرایی ارتقای بهره‌وری را همراه با متولی، درصد پیشرفت واقعی و شاخص اثرگذاری هدف پایش می‌کند.
        </p>
      </div>
    `,
    markdownContent: `### صفحه ۸: شبیه‌ساز راهبردی متغیرهای رشد بهره‌وری (What-If) و رتبه‌بندی یگان‌ها
#### ۱. اهرم‌های شبیه‌ساز رشد:
تغییر تعاملی دیسپچ هوشمند، ساعت آموزش ماهانه، کیفیت نگهداری ناوگان و کاهش کاغذبازی برای پیش‌بینی نمره جدید TFP، زمان واکنش ۱۱۰، نرخ کشف و صرفه‌جویی ساعت-نفر.

#### ۲. بنچمارک و برنامه‌های اقدام:
رتبه‌بندی تطبیقی کلانتری‌های سرکلانتری سوم فاتب و رصد درصد پیشرفت پروژه‌های ارتقای بهره‌وری.`
  },

  {
    pageNumber: 9,
    messageNumber: 2,
    chapterId: 'employee',
    chapterTitle: 'فصل دوم: خدمات پرسنل، کارنامه عملکرد، TFP و نسخه قابل چاپ',
    pageTitle: 'کارنامه رادار شایستگی (/performance/strengths) و گانت‌چارت مسیر شغلی (/performance/career-path)',
    pageSubtitle: 'ماتریس ۶ نمای کارنامه شایستگی، تراز ۵ بعدی، برنامه توسعه فردی (IDP) و نقشه راه ترفیع درجه تا سرتیپی',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. کارنامه جامع شایستگی و نقاط قوت (<code dir="ltr">/performance/strengths</code> و <code dir="ltr">/employee/competency-matrix</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          این ماژول با همگام‌سازی زنده (Live Sync) با کارتابل ارزیاب، وضعیت تک‌تک شایستگی‌های شغل را در <strong>۶ نمای تخصصی</strong> به نمایش می‌گذارد: (۱) نمودار درختی پویا از شغل تا شاخص، (۲) رادار مهارتی و تحلیل شکاف (فیلتر نقاط قوت / شکاف‌ها)، (۳) ماتریس تطابق ۵×۴، (۴) کارنامه سطوح تسلط ۱ تا ۵، (۵) شاخص بهره‌وری وظایف شغلی، و (۶) برنامه توسعه فردی هوشمند (IDP). همراه با خروجی اکسل، چاپ سریع و نسخه قابل چاپ.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. گانت‌چارت مسیر شغلی و جدول سنوات ترفیع (<code dir="ltr">/performance/career-path</code>)</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-1.5 border border-slate-300">درجه مبدا ⬅️ مقصد</th>
                <th class="p-1.5 border border-slate-300">سنوات توقف</th>
                <th class="p-1.5 border border-slate-300">پیش‌نیازهای آموزشی و فرهنگی مصوب</th>
                <th class="p-1.5 border border-slate-300">کف کارنامه</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr><td class="p-1.5 border font-bold">ستوان سوم ⬅️ ستوان دوم</td><td class="p-1.5 border">۴ سال</td><td class="p-1.5 border">مقدماتی رسته، آمادگی جسمانی، اخلاق حرفه‌ای</td><td class="p-1.5 border font-mono">۷۵</td></tr>
              <tr><td class="p-1.5 border font-bold">ستوان دوم ⬅️ ستوان یکم</td><td class="p-1.5 border">۴ سال</td><td class="p-1.5 border">تخصصی رسته، تیراندازی فاتح، دوره تکریم ۱۹۷</td><td class="p-1.5 border font-mono">۷۸</td></tr>
              <tr><td class="p-1.5 border font-bold">ستوان یکم ⬅️ سروان</td><td class="p-1.5 border">۴ سال</td><td class="p-1.5 border">سرپرستی کلانتری، دوره بصیرت و صیانت فرهنگی</td><td class="p-1.5 border font-mono">۸۰</td></tr>
              <tr><td class="p-1.5 border font-bold">سروان ⬅️ سرگرد</td><td class="p-1.5 border">۴ سال</td><td class="p-1.5 border">دوره عالی رسته، مدیریت بحران، آزمون فرماندهی میانی</td><td class="p-1.5 border font-mono">۸۲</td></tr>
              <tr><td class="p-1.5 border font-bold">سرگرد ⬅️ سرهنگ دوم</td><td class="p-1.5 border">۴ سال</td><td class="p-1.5 border">دوره دافوس، تراز فرهنگ بالای ۸۵٪</td><td class="p-1.5 border font-mono">۸۵</td></tr>
              <tr><td class="p-1.5 border font-bold">سرهنگ دوم ⬅️ سرهنگ تمام</td><td class="p-1.5 border">۴ سال</td><td class="p-1.5 border">پژوهش کاربردی فراجا و تایید کمیسیون عالی انتصابات</td><td class="p-1.5 border font-mono">۸۸</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۹: کارنامه رادار شایستگی (/performance/strengths) و مسیر شغلی (/performance/career-path)
#### ۱. شش نمای کارنامه شایستگی پرسنل:
درخت پویا، رادار تحلیل شکاف، ماتریس ۵×۴، کارنامه سطوح تسلط (۱ تا ۵)، بهره‌وری وظایف و برنامه توسعه فردی (IDP) همراه با همگام‌سازی لحظه‌ای با ارزیاب.

#### ۲. جدول سنوات توقف و الزامات ترفیع:
توقف ۴ ساله استاندارد در هر درجه همراه با دوره‌های تخصصی، تراز فرهنگ سازمانی و کف نمره کارنامه عملکرد.`
  },

  {
    pageNumber: 10,
    messageNumber: 2,
    chapterId: 'employee',
    chapterTitle: 'فصل دوم: خدمات پرسنل، کارنامه عملکرد، TFP و نسخه قابل چاپ',
    pageTitle: 'راهنمای کامل «نسخه قابل چاپ (Print Preview)»، قوانین شکست صفحه و ایزوله‌سازی RTL/LTR',
    pageSubtitle: 'معرفی ابزار پیش‌نمایش و تنظیمات چاپ در صفحات عملکرد و استانداردهای جلوگیری از تداخل فونت فارسی',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. دکمه و پنجره پیش‌نمایش نسخه قابل چاپ (Print Preview)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          در تمامی صفحات اصلی حوزه عملکرد (کارنامه پرسنل، کارتابل ارزیاب، نمای فرمانده، داشبورد TFP، نقاط نیازمند بهبود، جانشین‌پروری، کارنامه شایستگی‌ها و صفحات مقایسه و لیست نیروها)، دکمه <strong>«نسخه قابل چاپ (Print Preview)»</strong> در نوار بالای صفحه تعبیه شده است تا کاربر پیش از گرفتن خروجی کاغذی یا PDF، چیدمان نهایی را روی برگه واقعی A4 ببیند و تنظیم کند.
        </p>

        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-1.5 border border-slate-300 w-44">تنظیم در پنجره پیش‌نمایش</th>
                <th class="p-1.5 border border-slate-300">گزینه‌ها و تاثیر مستقیم بر خروجی چاپ و PDF</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr>
                <td class="p-1.5 border font-bold">جهت برگه A4</td>
                <td class="p-1.5 border">تغییر آنی بین حالت <strong>عمودی (Portrait)</strong> برای کارنامه‌های متنی و <strong>افقی (Landscape)</strong> برای جداول عریض و ماتریس‌های شاخص‌ها.</td>
              </tr>
              <tr>
                <td class="p-1.5 border font-bold">فاصله داخلی کارت‌ها (Padding)</td>
                <td class="p-1.5 border">انتخاب از بین <strong>فشرده (۱۰pt)</strong>، <strong>استاندارد (۱۴pt)</strong> و <strong>باز (۱۸pt)</strong> برای جلوگیری از چسبیدن متن به حاشیه کارت‌ها و تداخل خطوط.</td>
              </tr>
              <tr>
                <td class="p-1.5 border font-bold">مقیاس اندازه فونت و حاشیه</td>
                <td class="p-1.5 border">تنظیم اندازه فونت (۹۰٪ / ۱۰۰٪ / ۱۱۰٪) و حاشیه کاغذ (استاندارد ۱۲mm / باریک ۸mm) متناسب با تراکم داده‌ها.</td>
              </tr>
              <tr>
                <td class="p-1.5 border font-bold">مدیریت شکست صفحه (Page Break)</td>
                <td class="p-1.5 border">جلوگیری خودکار از بریده شدن کارت‌ها، نمودارها و سطرهای جدول در مرز بین صفحات (<code dir="ltr">break-inside: avoid</code>) و تکرار سرستون جداول در صفحات جدید.</td>
              </tr>
              <tr>
                <td class="p-1.5 border font-bold">قالب‌بندی رسمی فراجا</td>
                <td class="p-1.5 border">سوئیچ فعال‌سازی سربرگ رسمی گزارش (نام رده، تاریخ، مشخصات پرسنل) و کادر امضای سه‌گانه (پرسنل، ارزیاب، فرمانده).</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. استانداردهای اصلاح‌شده <code dir="ltr">@media print</code> و تثبیت جهت راست‌چین (<code dir="ltr">RTL / LTR</code>)</h3>
        <ul class="list-disc list-inside space-y-1 text-xs text-slate-700">
          <li><strong>جلوگیری از هم‌پوشانی و تداخل فونت:</strong> در حالت چاپ، مقدار <code dir="ltr">letter-spacing</code> صفر، ارتفاع خط <code dir="ltr">1.7</code> تنظیم، موقعیت‌های شناور <code dir="ltr">sticky</code> غیرفعال و کانتینرهای دارای <code dir="ltr">overflow</code> به حالت باز (<code dir="ltr">visible</code>) تبدیل می‌شوند تا فونت وزیرمتن (Vazirmatn) کاملاً شفاف چاپ شود.</li>
          <li><strong>ایزوله‌سازی علائم جهتی مانند <span dir="rtl" class="bidi-isolate font-mono">&gt;&gt;</span> و توکن‌های عددی:</strong> در سطح CSS سراسری و موتور شبیه‌ساز چاپ، ویژگی <code dir="ltr">unicode-bidi: isolate</code> بر روی تمامی المان‌های <code dir="ltr">[dir="rtl"]</code>، <code dir="ltr">[dir="ltr"]</code>، تاریخ‌های عددی، کدهای پرسنلی و نشانه‌های <span dir="rtl" class="bidi-isolate font-mono">&gt;&gt;</span> / <span dir="rtl" class="bidi-isolate font-mono">&lt;&lt;</span> اعمال شده است تا تراز راست‌به‌چپ متن‌های فارسی در چاپ و نمایش هرگز به هم نریزد.</li>
        </ul>
      </div>
    `,
    markdownContent: `### صفحه ۱۰: راهنمای کامل «نسخه قابل چاپ (Print Preview)»، شکست صفحه و ایزوله‌سازی RTL/LTR
#### ۱. امکانات پنجره نسخه قابل چاپ در صفحات عملکرد:
انتخاب جهت صفحه A4 (عمودی/افقی)، فاصله داخلی کارت‌ها (فشرده ۱۰pt / استاندارد ۱۴pt / باز ۱۸pt)، مقیاس فونت، کنترل شکست صفحه کارت‌ها و جداول، سربرگ رسمی و کادر امضای سه‌گانه و بزرگ‌نمایی پیش‌نمایش.

#### ۲. اصلاحات فنی @media print و تراز RTL:
غیرفعال‌سازی \`sticky\` و \`backdrop-blur\` در چاپ، تنظیم \`letter-spacing: 0\`، و اعمال \`unicode-bidi: isolate\` روی نشانه‌های \`>>\`, \`<<\` و مقادیر عددی \`[dir="ltr"]\` جهت جلوگیری قطعی از بهم‌ریختگی راست‌چین و هم‌پوشانی فونت.`
  },

  {
    pageNumber: 11,
    messageNumber: 2,
    chapterId: 'employee',
    chapterTitle: 'فصل دوم: خدمات پرسنل، کارنامه عملکرد، TFP و نسخه قابل چاپ',
    pageTitle: 'خدمات مالی و رفاهی: فیش حقوقی، حضور و غیاب، میز خدمت، طب کار و هوش هیجانی پلیسی',
    pageSubtitle: 'مجموعه خدمات روزمره کادر فراجا شامل فیش حقوقی، شیفت ۲۴-۴۸، حکمت، کمیسیون طب کار و سنجش هوش هیجانی',
    contentHtml: `
      <div class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <h4 class="font-black text-slate-900">۱. فیش حقوقی و گواهی کسر از حقوق (<code dir="ltr">/salary</code>)</h4>
            <p class="text-[11px] text-slate-700 leading-relaxed">نمایش اقلام حکمی (پایه، حق درجه، فوق‌العاده شغل)، مزایای عملیاتی (حق رزم، مرزی، اضافه‌کار و پاداش کارایی معیار)، کسورات و ثبت برخط درخواست گواهی کسر از حقوق (<code dir="ltr">/service-desk/salary-deduction</code>) با کد رهگیری.</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <h4 class="font-black text-slate-900">۲. تقویم شیفت و مرخصی (<code dir="ltr">/attendance</code> و <code dir="ltr">/attendance/leave</code>)</h4>
            <p class="text-[11px] text-slate-700 leading-relaxed">پشتیبانی از الگوهای شیفت پاسگاهی (۲۴-۴۸)، گشت ۱۱۰ (۱۲-۲۴ چرخشی) و اداری؛ ثبت مرخصی استحقاقی، تشویقی و استعلاجی و محاسبه مانده مرخصی سالانه.</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <h4 class="font-black text-slate-900">۳. میز خدمت و منزل سازمانی (<code dir="ltr">/service-desk</code>)</h4>
            <p class="text-[11px] text-slate-700 leading-relaxed">گردش کار ۵ مرحله‌ای درخواست‌های اداری، ثبت تقاضای منزل سازمانی (<code dir="ltr">/service-desk/organizational-house</code>) و پیگیری لحظه‌ای وضعیت پرونده‌ها (<code dir="ltr">/service-desk/requests</code>).</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <h4 class="font-black text-slate-900">۴. خدمات رفاهی و حکمت (<code dir="ltr">/benefits</code>)</h4>
            <p class="text-[11px] text-slate-700 leading-relaxed">تبدیل امتیازات عملکرد و هاب اشرف به مزایای رفاهی و زیارتی (<code dir="ltr">/benefits/earn</code>)، مشاهده سوابق استفاده (<code dir="ltr">/benefits/history</code>) و فعالیت‌های اجتماعی یگان (<code dir="ltr">/social</code>).</p>
          </div>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۵. پرونده طب کار، سلامت روان و ماژول تخصصی هوش هیجانی پلیسی (<code dir="ltr">/health</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          در زیرسامانه سلامت و بهداری (<code dir="ltr">/health</code> و <code dir="ltr">/health/requests</code>)، علاوه بر ثبت نوبت معاینات ادواری سالانه، کمیسیون عالی پزشکی و ارزیابی آمادگی جسمانی، تب تخصصی <strong>«هوش هیجانی پلیسی و تاب‌آوری عملیاتی»</strong> تعبیه شده است که در ۴ مؤلفه (خودآگاهی هیجانی در بحران، خویشتن‌داری و کنترل خشم، همدلی حرفه‌ای با مالباخته و مدیریت تعارض در صحنه) پرسنل را ارزیابی و راهکارهای تنظیم هیجان حین مأموریت‌های ۱۱۰ را آموزش می‌دهد.
        </p>
      </div>
    `,
    markdownContent: `### صفحه ۱۱: خدمات مالی و رفاهی، میز خدمت، طب کار و هوش هیجانی پلیسی
#### ۱. بسته خدمات پرسنلی:
- **حقوق (/salary):** تفکیک اقلام حکمی و پاداش کارایی + صدور گواهی کسر از حقوق.
- **شیفت و مرخصی (/attendance):** مدیریت شیفت‌های ۲۴-۴۸ و ۱۲-۲۴ و مرخصی‌های الکترونیک.
- **میز خدمت و رفاهی (/service-desk, /benefits):** گردش کار ۵ مرحله‌ای خدمات اداری، درخواست منزل سازمانی و حکمت‌کارت.
- **سلامت و هوش هیجانی پلیسی (/health):** معاینات طب کار، کمیسیون پزشکی و سنجش ۴ مؤلفه تاب‌آوری و کنترل هیجان در مأموریت‌های ۱۱۰.`
  },

  // =========================================================================
  // MESSAGE 3: CHAPTER 3 - SALARY BONUS & HOUSING FORMULAS (PAGES 12 - 13)
  // =========================================================================
  {
    pageNumber: 12,
    messageNumber: 3,
    chapterId: 'employee',
    chapterTitle: 'فصل سوم: آیین‌نامه پاداش عملکرد و فرمول مسکن سازمانی',
    pageTitle: 'آیین‌نامه رسمی مصوب اتصال کارنامه عملکرد و بهره‌وری به پاداش فیش حقوقی',
    pageSubtitle: 'مواد قانونی ستاد کل، ضرایب پایه درجات نظامی، ضرایب رسته‌های عملیاتی و فرمول پاداش کارایی',
    contentHtml: `
      <div class="space-y-4">
        <div class="p-3 rounded-xl bg-emerald-950 text-emerald-300 font-mono text-xs border border-emerald-800">
          فرمول رسمی مصوب پاداش کارایی فصلی:
          <br>
          <strong class="text-white text-sm">پاداش کارایی = (نمره کارنامه فصلی از ۱۰۰ - ۷۰) × ضریب پایه درجه × ضریب رسته عملیاتی × ضریب بهره‌وری واحد (TFP)</strong>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. مواد قانونی آیین‌نامه پاداش عملکرد فراجا</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          <strong>ماده ۱ (کف استحقاق):</strong> نمره کف جهت دریافت پاداش کارایی عدد ۷۰ از ۱۰۰ است. پرسنل دارای نمره زیر ۷۰ مشمول پاداش نبوده و جهت رفع کانون نیازمند توانمندسازی به دوره‌های هدفمند معرفی می‌شوند.<br>
          <strong>ماده ۲ (مازاد کارایی):</strong> هر امتیاز بالاتر از ۷۰ مستقیماً در حاصل‌ضرب ضریب درجه، ضریب سختی رسته عملیاتی و ضریب بهره‌وری یگان ضرب و در ردیف «پاداش کارایی معیار» فیش حقوقی اعمال می‌شود.<br>
          <strong>ماده ۳ (ارشدیت تشویقی):</strong> کسب نمره بالای ۹۰ در ۳ فصل متوالی همراه با تراز فرهنگ سازمانی بالای ۸۵٪، ضمن اعطای حداکثر ضریب پاداش، ۳ تا ۶ ماه ارشدیت تشویقی در سنوات ترفیع ایجاد می‌کند.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. جداول ضرایب پایه درجات و ضرایب رسته‌های عملیاتی</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="overflow-x-auto">
            <table class="w-full border-collapse border border-slate-300">
              <thead><tr class="bg-slate-100 font-bold"><th class="p-1.5 border border-slate-300">درجه نظامی</th><th class="p-1.5 border border-slate-300">ضریب پایه (ریال)</th></tr></thead>
              <tbody class="text-slate-700">
                <tr><td class="p-1.5 border">گروهبان و استوار</td><td class="p-1.5 border font-bold font-mono">۱۵۰,۰۰۰ ریال</td></tr>
                <tr><td class="p-1.5 border">ستوان سوم و دوم</td><td class="p-1.5 border font-bold font-mono">۲۰۰,۰۰۰ ریال</td></tr>
                <tr><td class="p-1.5 border">ستوان یکم و سروان</td><td class="p-1.5 border font-bold font-mono">۲۶۰,۰۰۰ ریال</td></tr>
                <tr><td class="p-1.5 border">سرگرد و سرهنگ دوم</td><td class="p-1.5 border font-bold font-mono">۳۴۰,۰۰۰ ریال</td></tr>
                <tr><td class="p-1.5 border">سرهنگ تمام و سرتیپ</td><td class="p-1.5 border font-bold font-mono">۴۲۰,۰۰۰ ریال</td></tr>
              </tbody>
            </table>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse border border-slate-300">
              <thead><tr class="bg-slate-100 font-bold"><th class="p-1.5 border border-slate-300">رسته عملیاتی</th><th class="p-1.5 border border-slate-300">ضریب رسته</th></tr></thead>
              <tbody class="text-slate-700">
                <tr><td class="p-1.5 border">مرزبانی و دریابانی</td><td class="p-1.5 border font-bold text-emerald-800 font-mono">۱.۴۰</td></tr>
                <tr><td class="p-1.5 border">یگان ویژه و نوپو</td><td class="p-1.5 border font-bold text-emerald-800 font-mono">۱.۳۵</td></tr>
                <tr><td class="p-1.5 border">آگاهی و مبارزه با مواد مخدر</td><td class="p-1.5 border font-bold text-emerald-800 font-mono">۱.۳۰</td></tr>
                <tr><td class="p-1.5 border">کلانتری، پاسگاه و راهور</td><td class="p-1.5 border font-bold text-emerald-800 font-mono">۱.۲۰</td></tr>
                <tr><td class="p-1.5 border">رسته‌های پشتیبانی و ستادی</td><td class="p-1.5 border font-bold text-slate-600 font-mono">۱.۰۰</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۱۲: آیین‌نامه رسمی اتصال کارنامه عملکرد به پاداش فیش حقوقی
#### ۱. فرمول پاداش کارایی:
\`پاداش کارایی = (نمره فصلی - ۷۰) × ضریب پایه درجه × ضریب رسته × ضریب بهره‌وری واحد\`
کف استحقاق نمره ۷۰ بوده و برای نمرات بالای ۹۰ در ۳ فصل متوالی همراه با تراز فرهنگی بالای ۸۵٪، ۳ تا ۶ ماه ارشدیت تشویقی لحاظ می‌گردد.`
  },

  {
    pageNumber: 13,
    messageNumber: 3,
    chapterId: 'employee',
    chapterTitle: 'فصل سوم: آیین‌نامه پاداش عملکرد و فرمول مسکن سازمانی',
    pageTitle: 'آیین‌نامه رسمی و فرمول ریاضی امتیاز شفاف نوبت مسکن سازمانی',
    pageSubtitle: 'مدل ۶ متغیره تخصیص عادلانه منازل سازمانی، ضرایب مناطق الف تا د و کسورات مالکیت شخصی',
    contentHtml: `
      <div class="space-y-4">
        <div class="p-3 rounded-xl bg-slate-900 text-amber-300 font-mono text-xs border border-slate-800">
          فرمول ریاضی محاسبه امتیاز مسکن سازمانی:
          <br>
          <strong class="text-white text-sm">امتیاز مسکن = (سال‌های خدمت × ۳) + (تاهل × ۱۰) + (تعداد اولاد × ۵) + (ضریب سختی منطقه × ۸) + (سابقه انتظار × ۴) - (امتیاز ملک شخصی)</strong>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. جدول متغیرها، ضرایب و قوانین نوبت‌بندی مسکن سازمانی (<code dir="ltr">/service-desk/organizational-house</code>)</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-2 border border-slate-300">شاخص فرمول</th>
                <th class="p-2 border border-slate-300">ضریب</th>
                <th class="p-2 border border-slate-300">دامنه مقادیر و ضوابط قانونی</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr><td class="p-2 border font-bold">سنوات خدمت رسمی</td><td class="p-2 border font-bold font-mono">۳</td><td class="p-2 border">هر سال خدمت رسمی معادل ۳ امتیاز مثبت (تا سقف ۹۰ امتیاز).</td></tr>
              <tr><td class="p-2 border font-bold">وضعیت تاهل</td><td class="p-2 border font-bold font-mono">۱۰</td><td class="p-2 border">متاهلین ۱۰ امتیاز پایه دریافت می‌کنند.</td></tr>
              <tr><td class="p-2 border font-bold">تعداد فرزندان تحت تکفل</td><td class="p-2 border font-bold font-mono">۵</td><td class="p-2 border">هر فرزند ۵ امتیاز مثبت (تا سقف ۲۵ امتیاز در راستای حمایت از خانواده).</td></tr>
              <tr><td class="p-2 border font-bold">ضریب سختی منطقه خدمت</td><td class="p-2 border font-bold font-mono">۸</td><td class="p-2 border">مناطق رده الف (مرزی) ۱۰، رده ب ۷، رده ج ۵ و رده د ۲ (ضرب در ۸).</td></tr>
              <tr><td class="p-2 border font-bold">سابقه انتظار در صف مسکن</td><td class="p-2 border font-bold font-mono">۴</td><td class="p-2 border">هر سال انتظار ثبت‌شده در سامانه معادل ۴ امتیاز جبرانی.</td></tr>
              <tr><td class="p-2 border font-bold text-rose-700">کسورات ملک شخصی</td><td class="p-2 border font-bold text-rose-700 font-mono">-۵۰</td><td class="p-2 border text-rose-700">در صورت احراز دارا بودن ملک مسکونی شخصی در شهر محل خدمت، ۵۰ امتیاز کسر می‌گردد.</td></tr>
            </tbody>
          </table>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. شفافیت نوبت و واگذاری خودکار پس از انتقالی</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          رتبه متقاضی در صف شهر محل خدمت به صورت لحظه‌ای به وی نمایش داده می‌شود تا هرگونه شائبه مداخله شخصی منتفی گردد. همچنین هنگام ثبت انتقال جفتی در سامانه DSS، منزل سازمانی تخلیه‌شده به صورت خودکار به نفر اول صف دارای بالاترین امتیاز در شهر مقصد اختصاص می‌یابد.
        </p>
      </div>
    `,
    markdownContent: `### صفحه ۱۳: آیین‌نامه و فرمول ریاضی ۶ متغیره امتیاز نوبت مسکن سازمانی
\`امتیاز مسکن = (سال‌های خدمت × ۳) + (تاهل × ۱۰) + (تعداد اولاد × ۵) + (ضریب سختی منطقه × ۸) + (سابقه انتظار × ۴) - (۵۰ اگر ملک شخصی دارد)\`
رتبه‌بندی لحظه‌ای صف مسکن بدون مداخله سلیقه‌ای و اتصال خودکار به منازل تخلیه‌شده در انتقالی‌های DSS.`
  },

  // =========================================================================
  // MESSAGE 4: CHAPTER 4 - CULTURE ECOSYSTEM, HADI, 4 STEPS & 46-JOB CHARTER (PAGES 14 - 21)
  // =========================================================================
  {
    pageNumber: 14,
    messageNumber: 4,
    chapterId: 'culture',
    chapterTitle: 'فصل چهارم: زیست‌بوم جامع فرهنگ سازمانی، هادی و منشور مشاغل',
    pageTitle: 'معماری کلان تب فرهنگ (/culture)، مدل ۳ لایه ادگار شاین و ساختار ۸ بخشی جدید',
    pageSubtitle: 'تفکیک دقیق «بخش ۱ تا ۸» در صفحه اصلی فرهنگ و «گام‌ها» در زیرسامانه فرهنگ‌سازی برای رفع سردرگمی',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. جایگاه، مدل علمی شاین و ۶ مؤلفه فرهنگ مطلوب فراجا</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          زیرسامانه «فرهنگ سازمانی» (مسیر <code dir="ltr">/culture</code>) مهم‌ترین زیرسامانه تحول رفتاری در فراجا است که بر پایه <strong>مدل سه‌لایه ادگار شاین</strong> (۱. مصنوعات و رفتارهای ظاهری، ۲. ارزش‌های ادعایی، ۳. مفروضات بنیادین درونی) و <strong>۶ مؤلفه فرهنگ مطلوب</strong> (۱. سلامت اداری و پاکدستی، ۲. مردم‌محوری و اعتماد عمومی، ۳. توسعه سرمایه انسانی و یادگیری مستمر، ۴. عدالت سازمانی و شایسته‌سالاری، ۵. چابکی، مسئولیت‌پذیری و نتیجه‌گرایی، ۶. رهبری خانواده‌محور) طراحی شده است.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. نقشه ساختار ۸ بخشی صفحه اصلی فرهنگ + راهنمای PDF</h3>
        <p class="text-xs text-slate-600">
          جهت جلوگیری از هرگونه سردرگمی، در صفحه اصلی فرهنگ منحصراً از عنوان <strong>«بخش ۱ تا بخش ۸»</strong> استفاده شده و واژه «گام» فقط به مراحل کارگاه فرهنگ‌سازی (بخش ۷) و فرم بینش اختصاص دارد:
        </p>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-1.5 border border-slate-300 w-20">بخش</th>
                <th class="p-1.5 border border-slate-300 w-44">عنوان در تب فرهنگ</th>
                <th class="p-1.5 border border-slate-300">کارکرد اصلی و نشانی دسترسی سریع</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr><td class="p-1.5 border font-bold">بخش ۱</td><td class="p-1.5 border font-bold text-emerald-900">مشارکت و نظرسنجی پرسنل</td><td class="p-1.5 border">مشاهده وضعیت فرهنگی واحد و ثبت دیدگاه و پیشنهاد ناشناس کارکنان (<code dir="ltr">/culture?tab=personnel</code>)</td></tr>
              <tr><td class="p-1.5 border font-bold">بخش ۲</td><td class="p-1.5 border font-bold text-indigo-900">بارگذاری و تحلیل اکسل</td><td class="p-1.5 border">ورود فایل اکسل نظرسنجی یگان‌ها و بررسی جدول گویه‌های رفتاری (<code dir="ltr">/culture?tab=studio</code>)</td></tr>
              <tr><td class="p-1.5 border font-bold">بخش ۳</td><td class="p-1.5 border font-bold text-amber-900">گزارش مدیریتی فرماندهان</td><td class="p-1.5 border">تهیه گزارش تجمیعی و پیگیری برنامه‌های بهبود فرهنگ یگان‌ها (<code dir="ltr">/culture?tab=strategic</code>)</td></tr>
              <tr><td class="p-1.5 border font-bold">بخش ۴</td><td class="p-1.5 border font-bold text-teal-900">مقایسه دو یگان یا رده</td><td class="p-1.5 border">مقایسه هم‌زمان وضعیت فرهنگی دو واحد یا کلانتری (<code dir="ltr">/culture?tab=compare</code>)</td></tr>
              <tr><td class="p-1.5 border font-bold">بخش ۵</td><td class="p-1.5 border font-bold">نمای کلی فرهنگ یگان</td><td class="p-1.5 border">خلاصه وضعیت فرهنگ در ۳ لایه شاین و تیپولوژی غالب (<code dir="ltr">/culture?tab=dashboard</code>)</td></tr>
              <tr><td class="p-1.5 border font-bold">بخش ۶</td><td class="p-1.5 border font-bold">ارزیابی ۴ سطحی و هادی</td><td class="p-1.5 border">سنجش رئیس، مردم، همکار، خود، جدول رتبه‌بندی پرسنل و ارسال به هادی (<code dir="ltr">/culture?tab=assessment</code>)</td></tr>
              <tr><td class="p-1.5 border font-bold">بخش ۷</td><td class="p-1.5 border font-bold">فرهنگ‌سازی و سفیران</td><td class="p-1.5 border">۴ گام فعال: رسانه هفتگی، مدرسه فرماندهان، پرونده انتصاب و سفیران (<code dir="ltr">/culture?tab=steps</code>)</td></tr>
              <tr><td class="p-1.5 border font-bold">بخش ۸</td><td class="p-1.5 border font-bold">راهنمای فرهنگی مشاغل</td><td class="p-1.5 border">روش درست انجام کار و اجرای شرح شغل در ۴۶ شغل سازمانی (<code dir="ltr">/culture?tab=job_guide</code>)</td></tr>
              <tr><td class="p-1.5 border font-bold bg-emerald-50">پیوست</td><td class="p-1.5 border font-bold bg-emerald-50">راهنمای کامل (PDF)</td><td class="p-1.5 border bg-emerald-50">دستورالعمل ۱۰ صفحه‌ای کاربری با دانلود PDF یک‌کلیکی (<code dir="ltr">/culture?tab=manual</code>)</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۱۴: معماری کلان تب فرهنگ (/culture)، مدل ۳ لایه شاین و ساختار ۸ بخشی
#### ۱. تفکیک واژگانی برای پرهیز از سردرگمی:
صفحه اصلی فرهنگ شامل **۸ بخش** («بخش ۱» تا «بخش ۸») به همراه پیوست **راهنمای کامل ۱۰ صفحه‌ای (PDF)** است و واژه «گام» منحصراً در درون بخش ۷ (فرهنگ‌سازی و سفیران) و فرم بینش به کار می‌رود.

#### ۲. بخش‌های هشت‌گانه:
۱. مشارکت و نظرسنجی پرسنل | ۲. بارگذاری و تحلیل اکسل | ۳. گزارش مدیریتی فرماندهان | ۴. مقایسه دو یگان یا رده | ۵. نمای کلی فرهنگ یگان | ۶. ارزیابی ۴ سطحی و هادی | ۷. فرهنگ‌سازی و سفیران | ۸. راهنمای فرهنگی مشاغل.`
  },

  {
    pageNumber: 15,
    messageNumber: 4,
    chapterId: 'culture',
    chapterTitle: 'فصل چهارم: زیست‌بوم جامع فرهنگ سازمانی، هادی و منشور مشاغل',
    pageTitle: 'بخش‌های ۱ تا ۵ فرهنگ: نظرسنجی پرسنل، تحلیل اکسل، گزارش مدیریتی، مقایسه و نمای کلی',
    pageSubtitle: 'مشارکت ناشناس کارکنان، ورود فایل اکسل، گزارش فرماندهان، مقایسه دو واحد و پایش ۳ لایه شاین',
    contentHtml: `
      <div class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <h4 class="font-black text-emerald-950">بخش ۲: بارگذاری و تحلیل اکسل (<code dir="ltr">studio</code>)</h4>
            <p class="text-[11px] text-slate-700 leading-relaxed">ورود فایل اکسل نظرسنجی‌های تکمیل‌شده یگان‌ها، کنترل کیفیت خودکار ستون‌ها، فیلتر لایه‌ای و مشاهده جدول گویه‌های رفتاری.</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <h4 class="font-black text-amber-950">بخش ۳: گزارش مدیریتی فرماندهان (<code dir="ltr">strategic</code>)</h4>
            <p class="text-[11px] text-slate-700 leading-relaxed">تهیه گزارش تجمیعی وضعیت فرهنگی یگان‌ها و پیگیری برنامه‌های بهبود فرهنگ در سطح فرماندهی و ارزیابان.</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <h4 class="font-black text-purple-950">بخش ۴: مقایسه دو یگان یا رده (<code dir="ltr">compare</code>)</h4>
            <p class="text-[11px] text-slate-700 leading-relaxed">انتخاب دو کلانتری، دایره یا استان به صورت هم‌زمان، رسم نمودار رادار دوگانه، محاسبه شکاف و خروجی اکسل.</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <h4 class="font-black text-indigo-950">بخش ۵: نمای کلی فرهنگ یگان (<code dir="ltr">dashboard</code>)</h4>
            <p class="text-[11px] text-slate-700 leading-relaxed">خلاصه وضعیت فرهنگ در ۳ لایه شاین در سطح کل فراجا و کلانتری، تشخیص تیپولوژی غالب و نقاط قوت و بهبود.</p>
          </div>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">بخش ۱: مشارکت و نظرسنجی پرسنل (<code dir="ltr">/culture?tab=personnel</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          کلیه کارکنان در این بخش آغازین ضمن مشاهده وضعیت فرهنگی واحد خود، می‌توانند بدون ثبت نام و نشان هویتی، موانع اجرایی، تعارض‌های احتمالی دستورالعمل‌ها با شرایط میدانی و پیشنهادهای اصلاحی خود را ثبت کنند. سیستم با حذف فراداده‌های شناسایی، تنها مضامین تجمیعی را در گزارش‌های مدیریتی و فرم بینش لحاظ می‌نماید.
        </p>
      </div>
    `,
    markdownContent: `### صفحه ۱۵: بخش‌های ۱ تا ۵ — نظرسنجی پرسنل، اکسل، گزارش مدیریتی، مقایسه و نمای کلی
- **بخش ۱ (مشارکت و نظرسنجی پرسنل):** ثبت ناشناس دیدگاه‌ها و پیشنهادهای اصلاحی کارکنان با حفظ محرمانگی کامل.
- **بخش ۲ (بارگذاری و تحلیل اکسل):** آپلود و واکاوی خودکار فایل‌های اکسل نظرسنجی.
- **بخش ۳ (گزارش مدیریتی فرماندهان):** تهیه گزارش تجمیعی و برنامه‌های بهبود فرهنگ.
- **بخش ۴ (مقایسه دو یگان یا رده):** مقایسه شکاف دو واحد روی نمودار رادار دوگانه.
- **بخش ۵ (نمای کلی فرهنگ یگان):** خلاصه ۳ لایه شاین و تیپولوژی غالب یگان.`
  },

  {
    pageNumber: 16,
    messageNumber: 4,
    chapterId: 'culture',
    chapterTitle: 'فصل چهارم: زیست‌بوم جامع فرهنگ سازمانی، هادی و منشور مشاغل',
    pageTitle: 'بخش ۶ فرهنگ: ارزیابی ۴ سطحی (۳۶۰ درجه)، جدول رتبه‌بندی پرسنل و محورهای ۶ گانه',
    pageSubtitle: 'مشارکت رئیس (۴۰٪)، مردم (۳۰٪)، همکار (۱۵٪) و خوداظهاری (۱۵٪) با مرتب‌سازی از بالاترین امتیاز',
    contentHtml: `
      <div class="space-y-4">
        <div class="p-3 rounded-xl bg-indigo-950 text-indigo-200 font-mono text-xs border border-indigo-800">
          فرمول رسمی محاسبه تراز تطابق فرهنگ سازمانی (مدل ۴ سطحی فراجا):
          <br>
          <strong class="text-white text-sm">نمره کل فرهنگ = (ارزیابی رئیس × ۴۰٪) + (ارزیابی مردم و مراجعان × ۳۰٪) + (ارزیابی همکار × ۱۵٪) + (خوداظهاری × ۱۵٪)</strong>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. سطوح چهارگانه ارزیابی و دسترسی نقش‌محور</h3>
        <ul class="list-disc list-inside space-y-1 text-xs text-slate-700">
          <li><strong>سطح ۱ — ارزیابی رئیس از کارکنان (۴۰٪):</strong> در اختیار فرمانده و مدیر جهت سنجش پایبندی رفتاری هر مأمور بر پایه شواهد نظارتی و انضباطی.</li>
          <li><strong>سطح ۲ — ارزیابی مردم و مراجعان (۳۰٪):</strong> مستخرج از نظرسنجی کیوسک‌های کلانتری و سامانه ۱۹۷ پیرامون تکریم و راهنمایی شهروندان.</li>
          <li><strong>سطح ۳ — ارزیابی همکار از همکاران واحد (۱۵٪):</strong> سنجش همکاری شیفتی، انتقال تجربه، صداقت همکارانه و انضباط جمعی درون واحد.</li>
          <li><strong>سطح ۴ — خوداظهاری مأمور (۱۵٪):</strong> ارزیابی درونی و آگاهانه فرد از عملکرد فرهنگی و اخلاق حرفه‌ای خویش.</li>
        </ul>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. محورهای ۶ گانه سنجش و پوشش چندیگانی</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-1.5 border border-slate-300 w-36">محور فرهنگی</th>
                <th class="p-1.5 border border-slate-300">مفاد کلیدی گویه‌ها در پرسشنامه سازمانی و مردمی</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr><td class="p-1.5 border font-bold text-emerald-900">۱. سلامت اداری و پاکدستی</td><td class="p-1.5 border">رعایت ضوابط در غیاب ناظر، پرهیز از استفاده شخصی از امکانات، رد امتیاز نامتعارف، شفافیت گزارش‌ها</td></tr>
              <tr><td class="p-1.5 border font-bold text-sky-900">۲. مردم‌محوری و اعتماد عمومی</td><td class="p-1.5 border">برخورد محترمانه فارغ از ظاهر، استماع ۹۰ ثانیه اول، راهنمایی روشن و پرهیز از تندی کلامی</td></tr>
              <tr><td class="p-1.5 border font-bold text-indigo-900">۳. حرفه‌ای‌گری و قانون‌مداری</td><td class="p-1.5 border">تسلط بر مراحل کار، جلوگیری از سرگردانی مراجعان، حفظ خونسردی در تنش و انضباط شیفتی</td></tr>
              <tr><td class="p-1.5 border font-bold text-purple-900">۴. عدالت و شایسته‌سالاری</td><td class="p-1.5 border">رعایت نوبت رسیدگی، بی‌طرفی، پرهیز از رابطه‌گرایی و ارزیابی منصفانه همکاران</td></tr>
              <tr><td class="p-1.5 border font-bold text-amber-900">۵. مسئولیت‌پذیری و پاسخگویی</td><td class="p-1.5 border">پیگیری امور تا حصول نتیجه، پذیرش خطای فردی بدون فرافکنی و وقت‌شناسی</td></tr>
              <tr><td class="p-1.5 border font-bold text-teal-900">۶. همبستگی / امنیت خاطر</td><td class="p-1.5 border">در فرم سازمانی: پشتیبانی متقابل تیمی؛ در فرم مردم: ایجاد احساس پناهگاه امن و اعتماد</td></tr>
            </tbody>
          </table>
        </div>
        <p class="text-[11px] text-slate-600">
          این ماژول برای ۴ یگان نمونه (کلانتری ۱۰۳ گاندی، کلانتری ۱۲ چمران، کلانتری ۱۳۴ شهرک قدس و راهور منطقه ۳) و ۵ واحد تخصصی هر یگان با داده‌های از پیش تکمیل‌شده فعال است.
        </p>
      </div>
    `,
    markdownContent: `### صفحه ۱۶: بخش ۶ فرهنگ — نظام ارزیابی ۴ سطحی و رتبه‌بندی پرسنل
\`نمره کل فرهنگ = (رئیس × ۴۰٪) + (مردم × ۳۰٪) + (همکار × ۱۵٪) + (خوداظهاری × ۱۵٪)\`
شامل محورهای شش‌گانه سلامت اداری، مردم‌محوری، حرفه‌ای‌گری، عدالت سازمانی، مسئولیت‌پذیری و همبستگی/امنیت خاطر همراه با جدول رتبه‌بندی کارکنان از بالاترین امتیاز.`
  },

  {
    pageNumber: 17,
    messageNumber: 4,
    chapterId: 'culture',
    chapterTitle: 'فصل چهارم: زیست‌بوم جامع فرهنگ سازمانی، هادی و منشور مشاغل',
    pageTitle: 'نقاط قوت و کانون‌های توانمندسازی فرد و واحد، آموزش ویدیویی سجا و ابلاغ به سامانه هادی',
    pageSubtitle: 'موتور تحلیل عارضه‌های رفتاری-فرهنگی، طراحی کارگاه و ویدئوآموزش سجا و وب‌سرویس HADI-REST-API-v2',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. استخراج توأمان «نقاط قوت» و «کانون‌های نیازمند توانمندسازی» (سطح فرد و واحد)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          با هدف پرهیز از برچسب‌زنی منفی، سامانه یافته‌های ارزیابی ۴ سطحی را در دو تراز مجزا تحلیل می‌کند: (الف) <strong>تراز فردی</strong> که نقاط قوت برجسته مأمور و عارضه‌های رفتاری-فرهنگی نیازمند تقویت وی را شناسایی می‌کند، و (ب) <strong>تراز واحد سازمانی</strong> که نمرات مأموران یک دایره (مثل گشت ۱۱۰ یا تجسس) را تجمیع کرده و کانون توانمندسازی مشترک واحد را استخراج می‌نماید.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. نوار فرماندهی اجرایی ۵ بخشی و دوره‌ساز متصل به LMS سجا</h3>
        <ol class="list-decimal list-inside space-y-1 text-xs text-slate-700">
          <li><strong>کارنامه، قوت‌ها و کانون‌های توانمندسازی:</strong> نمایش تحلیلی نتایج ۴ سطحی برای فرد و واحد انتخابی.</li>
          <li><strong>پیشنهاد و ساخت آموزش (متصل به سجا و هادی):</strong> تجویز دوره‌های تخصصی و امکان ساخت دوره سفارشی با تعیین <strong>مربی/استاد</strong>، مدت ساعت و ۴ شیوه ارائه (کارگاه ایفای نقش، <strong>آموزش ویدیویی سجا همراه با پخش‌کننده پیش‌نمایش و آزمون</strong>، سمینار تحلیلی و کوچینگ).</li>
          <li><strong>ماتریس جامع پرسنل یگان:</strong> فهرست کامل پرسنل، نمرات تفکیکی ۴ سطح و وضعیت عارضه‌ها.</li>
          <li><strong>تکمیل و ویرایش فرم‌های ۴ سطحی:</strong> ثبت برخط نمرات رئیس، مردم، همکار و خوداظهاری با به‌روزرسانی لحظه‌ای نتایج.</li>
          <li><strong>گواهی رسمی قابل چاپ:</strong> صدور کارنامه و گواهی فرهنگی ممهور جهت درج در پرونده پرسنلی.</li>
        </ol>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۳. وب‌سرویس ابلاغ رسمی به سامانه جامع هادی فراجا</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          پس از تایید دوره یا مداخله توانمندسازی، با کلیک بر روی دکمه <strong>«ابلاغ به واحد، پرسنل و سامانه هادی»</strong>، اطلاعات دوره از طریق رابط <code dir="ltr">HADI-REST-API-v2</code> مخابره و کد رهگیری رسمی (نظیر <code dir="ltr">HADI-1405-TR201</code>) صادر و در کارتابل ابلاغ‌ها و خروجی اکسل ۴ شیتی ثبت می‌شود.
        </p>
      </div>
    `,
    markdownContent: `### صفحه ۱۷: کانون‌های توانمندسازی فرد و واحد، آموزش ویدیویی سجا و ابلاغ به سامانه هادی
#### ۱. تحلیل دوسطحی فرد و واحد:
استخراج همزمان نقاط قوت و کانون‌های نیازمند توانمندسازی در سطح فرد و کل واحد خدمتی بدون برچسب‌زنی.

#### ۲. دوره‌ساز سجا و ابلاغ هادی:
طراحی دوره‌های کارگاهی و ویدیویی LMS سجا با تعیین مربی، آزمون سناریومحور و ابلاغ برخط به سامانه هادی با صدور کد رهگیری.`
  },

  {
    pageNumber: 18,
    messageNumber: 4,
    chapterId: 'culture',
    chapterTitle: 'فصل چهارم: زیست‌بوم جامع فرهنگ سازمانی، هادی و منشور مشاغل',
    pageTitle: 'شناسنامه رسمی «فرم بینش» (گام ۱ - ارسال از سکو به سامانه هادی) و گزارش ارسال‌شده‌ها',
    pageSubtitle: 'زنجیره مسئله ⬅️ جامعه هدف ⬅️ محتوا ⬅️ سنجش، ۵ بخش (الف تا ه) و قواعد سه‌گانه صیانتی',
    contentHtml: `
      <div class="space-y-4">
        <div class="p-3 rounded-xl bg-sky-950 text-sky-200 font-mono text-xs border border-sky-800">
          زنجیره منطقی فرم بینش در سند تحول رفتاری (گام ۱ - ارسال از طرف سکو به سامانه هادی):
          <br>
          <strong class="text-white text-sm">مسئله (شکاف شناختی + شاهد تجمیعی بی‌نام) ⬅️ جامعه هدف ⬅️ محتوا (ریسک فصل ۹ + پیام تصحیحی) ⬅️ سنجش (شاخص رفع مسئله + خط مبنا + گروه کنترل)</strong>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. جدول فیلدهای پنج‌بخشی «فرم بینش» (بخش‌های الف تا ه)</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-1.5 border border-slate-300 w-28">بخش فرم</th>
                <th class="p-1.5 border border-slate-300 w-44">فیلدهای الزامی</th>
                <th class="p-1.5 border border-slate-300">ضوابط تکمیل و کنترل صیانتی</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr><td class="p-1.5 border font-bold text-sky-900">الف: مشخصات</td><td class="p-1.5 border font-bold">شناسه فرم، ارسال‌کننده، تاریخ ثبت و داده مبنا، تماس مسئول</td><td class="p-1.5 border">شناسه یکتا (<code dir="ltr">INSIGHT-1405-...</code>)، ارسال از سکوی هوش معیار و ثبت <strong>تماس مسئول صرفاً با نام نقش (نه نام شخص)</strong>.</td></tr>
              <tr><td class="p-1.5 border font-bold text-rose-900">ب: مسئله</td><td class="p-1.5 border font-bold">عنوان یک‌جمله‌ای، شکاف شناختی، شاهد، منبع و بازه، حوزه جغرافیایی</td><td class="p-1.5 border">تعیین نوع شکاف (برداشت نادرست/ناآگاهی/باور منفی)، شاهد <strong>تجمیعی بی‌نام</strong> (۱۹۷، دوربین البسه) و حوزه تجمیعی بدون مکان ریز.</td></tr>
              <tr><td class="p-1.5 border font-bold text-indigo-900">ج: مخاطب و محتوا</td><td class="p-1.5 border font-bold">جامعه هدف پیشنهادی، ریسک‌های اولیه (فصل ۹)، پیام تصحیحی</td><td class="p-1.5 border">استخراج جامعه هدف از روی داده، تحلیل ریسک‌های فصل ۹ صیانت و پیش‌نویس اختیاری پیام تصحیحی.</td></tr>
              <tr><td class="p-1.5 border font-bold text-emerald-900">د: سنجش</td><td class="p-1.5 border font-bold">شاخص رفع مسئله، خط مبنا، امکان گروه کنترل (بله/خیر و دلیل)</td><td class="p-1.5 border">تعیین سنجه کمّی رفع مسئله پس از مداخله، ثبت خط مبنا و بررسی امکان گروه کنترل هم‌تراز.</td></tr>
              <tr><td class="p-1.5 border font-bold text-purple-900">ه: کنترل و تأیید</td><td class="p-1.5 border font-bold">مرزهای ممنوعه بررسی‌شده، تأیید رئیس پلیس پیشگیری، وضعیت</td><td class="p-1.5 border">تایید رعایت مرزهای ممنوعه، تأیید نقش معادل و ثبت وضعیت (پذیرفته / رد / نیازمند اصلاح با ذکر دلیل).</td></tr>
            </tbody>
          </table>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. قواعد سه‌گانه ارسال و گزارش وضعیت در بخش ابلاغ هادی</h3>
        <ul class="list-disc list-inside space-y-1 text-xs text-slate-700">
          <li><strong>قاعده ۱:</strong> فقط داده تجمیعی و بی‌نام ارسال شود (ارسال نام شخص یا مکان ریز ممنوع است).</li>
          <li><strong>قاعده ۲:</strong> فیلد بدون شاهد آماری و مستند در درگاه هادی پذیرفته نمی‌شود.</li>
          <li><strong>قاعده ۳:</strong> فرم بدون شاخص رفع مسئله اجازه ورود به گام ۲ (مداخله و اجرا) را ندارد.</li>
          <li><strong>کارتابل گزارش فرم‌های بینش ارسال‌شده:</strong> در بخش ابلاغ فرهنگ و آموزش، وضعیت هر فرم ارسال‌شده (پذیرفته، نیازمند اصلاح، ردشده همراه با دلیل کمیسیون و جزئیات کامل بخش‌های الف تا ه) به صورت شفاف قابل مشاهده و چاپ است.</li>
        </ul>
      </div>
    `,
    markdownContent: `### صفحه ۱۸: شناسنامه رسمی «فرم بینش» (گام ۱ - ارسال به سامانه هادی) و کارتابل وضعیت
#### ۱. ساختار ۵ بخشی (الف تا ه):
مشخصات (تماس مسئول با نام نقش) ⬅️ مسئله (شکاف شناختی + شاهد تجمیعی بی‌نام + جغرافیای تجمیعی) ⬅️ مخاطب و محتوا (جامعه هدف + ریسک فصل ۹ + پیام تصحیحی) ⬅️ سنجش (شاخص رفع مسئله + خط مبنا + گروه کنترل) ⬅️ کنترل و تأیید (مرزهای ممنوعه + تأیید رئیس پلیس پیشگیری + وضعیت با دلیل).

#### ۲. قواعد سه‌گانه ارسال:
۱. فقط داده تجمیعی و بی‌نام | ۲. الزام شاهد مستند | ۳. شرط ورود به گام ۲ با وجود شاخص رفع مسئله.`
  },

  {
    pageNumber: 19,
    messageNumber: 4,
    chapterId: 'culture',
    chapterTitle: 'فصل چهارم: زیست‌بوم جامع فرهنگ سازمانی، هادی و منشور مشاغل',
    pageTitle: 'بخش ۷ فرهنگ: فرهنگ‌سازی و سفیران — گام ۱ (رسانه هفتگی) و گام ۲ (مدرسه فرماندهان)',
    pageSubtitle: 'مکانیزم اجرای عملیاتی فرهنگ‌سازی در یگان و توضیح وضعیت تعلیق موقت گام سوم بنابر ابلاغ جدید',
    contentHtml: `
      <div class="space-y-4">
        <div class="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950">
          <strong>توضیح ساختار بخش ۷ (<code dir="ltr">/culture?tab=steps</code>):</strong> زیرسامانه «فرهنگ‌سازی و سفیران» شامل ۴ گام فعال اجرایی است؛ <strong>گام سوم (سنجش‌های میانی سابق) در نسخه کنونی موقتاً از دسترس خارج/تعلیق شده است</strong> تا تمرکز یگان‌ها بر رسانه هفتگی، مدرسه فرماندهان، پرونده انتصابات و آکادمی سفیران باشد.
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">گام ۱: رسانه هفتگی فرهنگ سازمانی (Weekly Cultural Media)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          هر هفته بر پایه یکی از ۶ مؤلفه فرهنگ مطلوب، یک «بیانیه رفتاری هفته» در سراسر یگان منتشر می‌شود. هر بسته رسانه‌ای شامل: <strong>مفهوم فرهنگی، چرایی اهمیت مأموریتی، مصادیق عینی رفتار مطلوب و رفتار نامطلوب، پیام کلیدی فرمانده، آمار بازدید و تایید مطالعه کارکنان و امکان ثبت بازخورد و ارسال اعلان یگانی</strong> است.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">گام ۲: مدرسه فرماندهان و سرپرستان (Commanders Cultural School)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          ویژه فرماندهان کلانتری‌ها، رؤسای دوایر و سرپرستان شیفت است. در این بخش آزمون‌های موقعیت‌محور (Situational Judgment Tests) با سناریوهای واقعی فرماندهی (مدیریت فشار بیرونی، برخورد با خطای غیرعمد مأمور، تقسیم عادلانه شیفت‌های سخت، پاسخگویی به اعتراض شهروندان) ارائه شده و بلافاصله پس از ثبت پاسخ، کارنامه دقیق و تحلیل رفتاری فرمانده ثبت می‌شود.
        </p>

        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
          <strong>گام ۳ (تعلیق موقت):</strong> جایگاه گام سوم در بخش فرهنگ‌سازی و سفیران در چرخه جاری موقتاً غیرفعال شده و گام‌های ۴ و ۵ مستقیماً تداوم زنجیره پس از گام ۲ را بر عهده دارند.
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۱۹: بخش ۷ فرهنگ (فرهنگ‌سازی و سفیران) — گام ۱ و گام ۲ و وضعیت گام ۳
- **گام ۱ (رسانه هفتگی فرهنگ):** انتشار بیانیه هفتگی مرتبط با ۶ مؤلفه فرهنگ مطلوب شامل رفتار مطلوب/نامطلوب، تایید مطالعه و بازخورد کارکنان.
- **گام ۲ (مدرسه فرماندهان):** آزمون‌های موقعیت‌محور تصمیم‌گیری فرماندهی و ثبت کارنامه لحظه‌ای.
- **توضیح گام ۳:** گام سوم در بخش فرهنگ‌سازی موقتاً حذف/تعلیق شده است.`
  },

  {
    pageNumber: 20,
    messageNumber: 4,
    chapterId: 'culture',
    chapterTitle: 'فصل چهارم: زیست‌بوم جامع فرهنگ سازمانی، هادی و منشور مشاغل',
    pageTitle: 'بخش ۷ (ادامه): گام ۴ (پرونده فرهنگی انتصابات)، گام ۵ (سفیران فرهنگ) و راهنمای PDF',
    pageSubtitle: 'اتصال نمره فرهنگ به انتصاب و ترفیع، تربیت سفیران فرهنگ یگان و راهنمای ۱۰ صفحه‌ای PDF تخصصی',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">گام ۴: پرونده فرهنگی در انتصابات و ترفیعات</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          تضمین عملی شایسته‌سالاری اخلاقی؛ در این بخش پیش از تایید انتصاب مأمور به پست‌های حساس (فرمانده کلانتری، افسر تجسس، متصدی پذیرش یا سرتیم ۱۱۰) و نیز در پرونده ترفیع درجه، تراز فرهنگی داوطلب شامل نمره ارزیابی ۴ سطحی، سوابق ۱۹۷ و قبولی در مدرسه فرماندهان به ترتیب از بالاترین امتیاز بررسی شده و نظر مکتوب صلاحیت فرهنگی صادر می‌گردد.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">گام ۵: آکادمی سفیران فرهنگ سازمانی (Culture Ambassadors)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          انتخاب و تربیت مأموران خوش‌نام و الگو در هر دایره کلانتری به عنوان <strong>«سفیر فرهنگ»</strong>. داوطلبان در آکادمی محتوای آموزشی تخصصی را مطالعه و آزمون جامع سفیران را پشت سر می‌گذارند و در صورت احراز حدنصاب، نشان و حکم رسمی سفیر فرهنگ یگان جهت پیگیری رسانه هفتگی و هم‌یاری همکاران به نام ایشان صادر می‌شود.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">پیوست رسمی تب فرهنگ: راهنمای کامل استفاده ۱۰ صفحه‌ای (PDF) (<code dir="ltr">/culture?tab=manual</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          جهت آموزش کامل تمام کاربران یگان، تب اختصاصی «راهنمای کامل (PDF)» (و گزینه ۹ منوی کناری سامانه) با ساختار ۱۰ صفحه استاندارد A4 در بخش فرهنگ قرار گرفته است که شامل راهنمای بخش‌های ۸ گانه، قواعد فرم بینش هادی، جداول نقش‌محور و دکمه‌های مستقیم پرش به تب مربوطه، <strong>دانلود مستقیم PDF</strong> (با رندر باکیفیت و بدون هم‌پوشانی فونت) و چاپ برداری است.
        </p>
      </div>
    `,
    markdownContent: `### صفحه ۲۰: گام ۴ (پرونده انتصابات)، گام ۵ (سفیران فرهنگ) و راهنمای PDF فرهنگ
- **گام ۴ (پرونده فرهنگی انتصابات):** شرط‌گذاری حدنصاب تراز فرهنگی و سوابق ۱۹۷ در صدور احکام انتصاب و ترفیع.
- **گام ۵ (آکادمی سفیران فرهنگ):** آموزش، آزمون و صدور حکم رسمی سفیران فرهنگ در دوایر کلانتری.
- **راهنمای کامل (/culture?tab=manual):** مستند ۱۰ صفحه‌ای تخصصی فرهنگ با قابلیت مطالعه تعاملی، پرش به تب‌ها و دانلود PDF.`
  },

  {
    pageNumber: 21,
    messageNumber: 4,
    chapterId: 'culture',
    chapterTitle: 'فصل چهارم: زیست‌بوم جامع فرهنگ سازمانی، هادی و منشور مشاغل',
    pageTitle: 'بخش ۸ فرهنگ: راهنمای فرهنگی مشاغل (/culture?tab=job_guide) — روش درست انجام کار در ۴۶ شغل',
    pageSubtitle: 'پاسخ عملیاتی به پرسش «هر فرد در شغل خود چگونه وظیفه‌اش را از نظر فرهنگی درست انجام دهد؟»',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. فلسفه و کارکرد «راهنمای فرهنگی مشاغل»</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          برای آنکه فرهنگ سازمانی صرفاً در حد شعار باقی نماند، در <strong>بخش ۸ تب فرهنگ (<code dir="ltr">/culture?tab=job_guide</code>)</strong> و برای تمامی <strong>۴۶ شغل مصوب کلانتری و واحدهای صف و ستاد</strong>، به تفکیک تک‌تک وظایف شرح شغل، دستورالعمل روشن «چگونه این کار را از نظر فرهنگی درست انجام دهیم» تدوین شده است.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. اجزای ۷ گانه راهنمای فرهنگی هر وظیفه شغلی</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-1.5 border border-slate-300 w-44">بخش در کارت وظیفه</th>
                <th class="p-1.5 border border-slate-300">محتوای کاربردی برای شاغل شغل</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr><td class="p-1.5 border font-bold">۱. فیلتر و انتخاب رده و شغل</td><td class="p-1.5 border">انتخاب مستقیم رده خدمتی (مدیریت، عملیات/گشت، تجسس، قضایی، اداری/پذیرش، پشتیبانی) و یکی از ۴۶ شغل مصوب.</td></tr>
              <tr><td class="p-1.5 border font-bold">۲. اصل فرهنگی حاکم</td><td class="p-1.5 border">اتصال وظیفه به مؤلفه اصلی و فرعی فرهنگ مطلوب (مثلاً «۹۰ ثانیه اول استماع محترمانه در باجه پذیرش»).</td></tr>
              <tr><td class="p-1.5 border font-bold">۳. گام‌های اجرایی درست</td><td class="p-1.5 border">مراحل شماره‌گذاری‌شده انجام صحیح کار در میدان (از نحوه سلام و ارتباط چشمی تا شفافیت ارجاع).</td></tr>
              <tr><td class="p-1.5 border font-bold text-emerald-900">۴. مصادیق رفتار درست</td><td class="p-1.5 border">نمونه‌های عینی رفتار الگو که امتیاز فرهنگی مأمور و رضایت ۱۹۷ را افزایش می‌دهد.</td></tr>
              <tr><td class="p-1.5 border font-bold text-rose-900">۵. خطاها و خط قرمزها</td><td class="p-1.5 border">رفتارهای آسیب‌زا (توهین، بی‌توجهی به مراجعه‌کننده، فرافکنی، تبعیض یا آمارسازی صوری) که باید مطلقاً پرهیز شوند.</td></tr>
              <tr><td class="p-1.5 border font-bold text-indigo-900">۶. سناریوی لحظه بحرانی</td><td class="p-1.5 border">بازخوانی یک موقعیت تنش‌زای واقعی آن شغل (مثل مراجع عصبانی یا فشار بیرونی) همراه با واکنش حرفه‌ای صحیح.</td></tr>
              <tr><td class="p-1.5 border font-bold">۷. چک‌لیست تعاملی و یادداشت</td><td class="p-1.5 border">تیک زدن خودارزیابی روزانه حین شیفت و امکان افزودن نکات و تجربه‌های میدانی جدید برای همان وظیفه.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۲۱: بخش ۸ فرهنگ — راهنمای فرهنگی مشاغل (/culture?tab=job_guide)
راهنمای عملی «چگونه هر کار را از نظر فرهنگی درست انجام دهیم» برای تمامی ۴۶ شغل مصوب کلانتری و واحدها، شامل: اصل فرهنگی حاکم، گام‌های گام‌به‌گام اجرا، مصادیق رفتار درست و خط قرمزها، سناریوی لحظه بحرانی و چک‌لیست تعاملی خودارزیابی روزانه.`
  },

  // =========================================================================
  // MESSAGE 5: CHAPTER 5 - 3-STEP COMPETENCY, MATRIX 5x4, EWS & RECRUITMENT (PAGES 22 - 26)
  // =========================================================================
  {
    pageNumber: 22,
    messageNumber: 5,
    chapterId: 'evaluator',
    chapterTitle: 'فصل پنجم: زنجیره سه‌گانه شایستگی و KPI، ماتریس ۵×۴، EWS و گزینش',
    pageTitle: 'فرآیند سه‌گانه مدیریت شایستگی: شرح شغل ⬅️ شایستگی‌های استخراج‌شده ⬅️ شاخص‌های KPI',
    pageSubtitle: 'معماری ۳ گامی شفاف در کارتابل ارزیاب (/evaluator/competency-management) برای ۴۶ شغل کلانتری',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. منطق زنجیره علت و معلولی مدیریت شایستگی (<code dir="ltr">/evaluator/competency-management</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          برای آنکه هیچ شاخص ارزیابی عملکردی بدون پشتوانه وظیفه شغلی تعریف نشود، کارتابل مدیریت شایستگی بر پایه زنجیره ۳ مرحله‌ای <strong>«گام ۱: شرح شغل‌ها ⬅️ گام ۲: شایستگی‌های استخراج‌شده ⬅️ گام ۳: شاخص‌های ارزیابی عملکرد مرتبط (KPI)»</strong> به همراه یک تب تکمیلی (ماتریس ۵×۴، درختواره پویا و چارت سازمانی) طراحی شده است:
        </p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 space-y-1">
            <span class="font-black text-indigo-950 block">گام ۱: شرح شغل‌ها (۴۶ شغل مصوب)</span>
            <p class="text-[11px] text-slate-700">انتخاب شغل در ساختار کلانتری ۱۰۳ (رئیس کلانتری، افسر تجسس، سرپرست گشت موتوری، متصدی پذیرش و...)، مشاهده هدف مأموریتی و لیست شماره‌گذاری‌شده وظایف مصوب همراه با امکان افزودن وظیفه جدید.</p>
          </div>
          <div class="p-3 rounded-xl bg-purple-50 border border-purple-200 space-y-1">
            <span class="font-black text-purple-950 block">گام ۲: شایستگی‌های استخراج‌شده</span>
            <p class="text-[11px] text-slate-700">استخراج دقیق شایستگی‌های دانشی، مهارتی و رفتاری از دل هر وظیفه گام ۱ همراه با ثبت «وظیفه منشأ»، «سطح تسلط استاندارد (۱ تا ۵)»، «اهمیت» و «رفتار مورد انتظار».</p>
          </div>
          <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
            <span class="font-black text-emerald-950 block">گام ۳: شاخص‌های عملکرد (KPI)</span>
            <p class="text-[11px] text-slate-700">تبدیل هر شایستگی گام ۲ به سنجه کمّی و ملموس در میدان (KPI) با فرمول محاسبه، واحد سنجش، هدف مصوب فراجا و وزن اثر در نمره کل کارنامه.</p>
          </div>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. همگام‌سازی خودکار شغل انتخاب‌شده و ارتباط با منشور فرهنگی</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          شغل انتخاب‌شده در گام ۱ در طول گام ۲، گام ۳ و حتی در تب «منشور رفتاری مشاغل» فرهنگ سازمانی حفظ می‌شود؛ به این ترتیب ارزیاب و مدیر دقیقاً می‌دانند هر وظیفه شغلی هم از نظر «مهارتی/عملکردی (KPI)» و هم از نظر «رفتار فرهنگی مطلوب» چگونه سنجیده می‌شود.
        </p>
      </div>
    `,
    markdownContent: `### صفحه ۲۲: فرآیند سه‌گانه مدیریت شایستگی (/evaluator/competency-management)
۱. **گام ۱ (شرح شغل‌ها):** فهرست ۴۶ شغل کلانتری و وظایف مصوب آن‌ها.
۲. **گام ۲ (شایستگی‌های استخراج‌شده):** استخراج مستقیم از دل وظیفه منشأ با تعیین سطح تسلط ۱ تا ۵.
۳. **گام ۳ (شاخص‌های KPI):** تعیین سنجه کمّی، فرمول، واحد و هدف مصوب برای هر شایستگی.`
  },

  {
    pageNumber: 23,
    messageNumber: 5,
    chapterId: 'evaluator',
    chapterTitle: 'فصل پنجم: زنجیره سه‌گانه شایستگی و KPI، ماتریس ۵×۴، EWS و گزینش',
    pageTitle: 'نمونه‌های نگاشت شرح شغل تا KPI، درختواره پویا و ورود داده‌های اکسل',
    pageSubtitle: 'جداول کاربردی نگاشت سه‌گانه در مشاغل کلیدی کلانتری و قابلیت ایمپورت فایل اکسل مشاغل',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. جدول عملیاتی نگاشت «وظیفه شغلی ⬅️ شایستگی ⬅️ شاخص عملکرد (KPI)»</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-1.5 border border-slate-300">شغل و وظیفه منشأ (گام ۱)</th>
                <th class="p-1.5 border border-slate-300">شایستگی استخراج‌شده (گام ۲)</th>
                <th class="p-1.5 border border-slate-300">شاخص KPI و فرمول سنجش (گام ۳)</th>
                <th class="p-1.5 border border-slate-300">هدف</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr>
                <td class="p-1.5 border"><strong>سرپرست گشت موتوری:</strong> حضور فوری در تماس‌های ۱۱۰ و بستن مسیر فرار سارقین</td>
                <td class="p-1.5 border font-bold text-purple-900">واکنش سریع تاکتیکی و ناوبری شهری (سطح ۴ - هدف ۸۵)</td>
                <td class="p-1.5 border font-bold text-emerald-900">میانگین زمان رسیدن به صحنه از لحظه اعلام بیسیم مرکز پیام (ثبت GPS)</td>
                <td class="p-1.5 border font-mono">زیر ۶.۵ دقیقه</td>
              </tr>
              <tr>
                <td class="p-1.5 border"><strong>افسر دایره تجسس:</strong> صحنه‌کاوی سرقت و بهره‌برداری از بانک‌های اطلاعاتی</td>
                <td class="p-1.5 border font-bold text-purple-900">کشف علمی جرائم و مستندسازی ادله (سطح ۴ - هدف ۸۸)</td>
                <td class="p-1.5 border font-bold text-emerald-900">نرخ کشف به وقوع پرونده‌های سرقت: <code dir="ltr">(مختومه به کشف ÷ کل) × 100</code></td>
                <td class="p-1.5 border font-mono">حداقل ۷۵٪</td>
              </tr>
              <tr>
                <td class="p-1.5 border"><strong>افسر قضایی و پذیرش:</strong> استماع شکایات، تنظیم صورتجلسه و ارجاع به مرجع قضایی</td>
                <td class="p-1.5 border font-bold text-purple-900">تسلط بر آیین دادرسی و ارتباط همدلانه (سطح ۴ - هدف ۹۰)</td>
                <td class="p-1.5 border font-bold text-emerald-900">درصد صورتجلسات بدون نقص برگشتی از دادسرا + امتیاز ۱۹۷ مراجعان</td>
                <td class="p-1.5 border font-mono">۹۸٪ بی‌نقص</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. درخت پویای شایستگی، چارت سازمانی و ورود اطلاعات اکسل</h3>
        <ul class="list-disc list-inside space-y-1 text-xs text-slate-700">
          <li><strong>درختواره پویا (Dynamic Competency Tree):</strong> نمایش گرافیکی و بازشونده ساختار کلانتری از رسته ⬅️ شغل ⬅️ وظیفه ⬅️ شایستگی ⬅️ KPI همراه با امکان فیلتر و چاپ.</li>
          <li><strong>چارت سلسله‌مراتبی تعاملی کلانتری:</strong> مشاهده رده‌های فرماندهی، پیشگیری، تجسس، قضایی، عملیات و پشتیبانی با آمار نیروی انسانی هر بخش.</li>
          <li><strong>ورود فایل اکسل مشاغل و شاخص‌ها (Excel Ingestion):</strong> بارگذاری انبوه داده‌های مشاغل و نمرات پرسنل از فایل‌های استاندارد ستادی و به‌روزرسانی آنی مخزن داده.</li>
        </ul>
      </div>
    `,
    markdownContent: `### صفحه ۲۳: نمونه‌های نگاشت سه‌گانه، درختواره پویا و ورود اکسل
اتصال عددی و قابل حسابرسی وظایف مشاغل گشت، تجسس و قضایی به شاخص‌های GPS دیسپچ، نرخ کشف سرقت و درصد صورتجلسات بی‌نقص، همراه با درخت پویای شایستگی و چارت سازمانی کلانتری.`
  },

  {
    pageNumber: 24,
    messageNumber: 5,
    chapterId: 'evaluator',
    chapterTitle: 'فصل پنجم: زنجیره سه‌گانه شایستگی و KPI، ماتریس ۵×۴، EWS و گزینش',
    pageTitle: 'ماتریس جامع ۵×۴ کارکرد-اثرگذاری شایستگی‌ها و سطوح تسلط پنج‌گانه',
    pageSubtitle: 'نگاشت ۴ سطح کارکرد (فردی، گروهی، سازمانی، اجتماعی) در ۵ سطح اثرگذاری (درون‌داد تا پیامد)',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. ساختار علمی ماتریس ۵×۴ شایستگی‌های فراجا</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          در تب تکمیلی کارتابل ارزیاب و نمای کارنامه شایستگی پرسنل، هر شایستگی در تقاطع دو محور کلان سنجیده می‌شود: <strong>محور سطوح کارکرد (۴ سطح: فردی، گروهی، سازمانی، اجتماعی)</strong> و <strong>محور زنجیره اثرگذاری (۵ سطح: ۱. درون‌داد/آمادگی، ۲. فرآیند/اجرا، ۳. محصول/مستندسازی، ۴. برون‌داد/واکنش سریع، ۵. پیامد/امنیت پایدار و رضایت عمومی)</strong>.
        </p>

        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-1.5 border border-slate-300 w-24">سطح تسلط</th>
                <th class="p-1.5 border border-slate-300 w-40">عنوان رسمی سطح</th>
                <th class="p-1.5 border border-slate-300">شاخص احراز و سطح استقلال در مأموریت</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr><td class="p-1.5 border font-bold text-center">۱ از ۵</td><td class="p-1.5 border font-bold">مقدماتی و آشنایی</td><td class="p-1.5 border">آشنایی با مفاهیم پایه؛ انجام وظایف نیازمند حضور و نظارت مستقیم مربی یا سرپرست.</td></tr>
              <tr><td class="p-1.5 border font-bold text-center">۲ از ۵</td><td class="p-1.5 border font-bold">در حال توسعه</td><td class="p-1.5 border">اجرای صحیح روال‌های عادی؛ در شرایط بحرانی یا غیرمنتظره نیازمند هدایت است.</td></tr>
              <tr><td class="p-1.5 border font-bold text-center">۳ از ۵</td><td class="p-1.5 border font-bold">تسلط پایه و مستقل</td><td class="p-1.5 border">اجرای مستقل، دقیق و منطبق با استاندارد شغل در مأموریت‌های روزانه بدون خطای تکرارشونده.</td></tr>
              <tr><td class="p-1.5 border font-bold text-center">۴ از ۵</td><td class="p-1.5 border font-bold text-indigo-900">تسلط کامل و پیشرفته</td><td class="p-1.5 border">مدیریت موفق شرایط پیچیده، بحران‌ها و صحنه‌های چندمتغیره با حداقل تنش و حداکثر کارایی.</td></tr>
              <tr><td class="p-1.5 border font-bold text-center">۵ از ۵</td><td class="p-1.5 border font-bold text-emerald-900">خبرگی و الگوی سازمانی</td><td class="p-1.5 border">مرجع علمی و میدانی یگان، مربی سایر کارکنان و طراح بهبود فرآیندهای مأموریتی.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۲۴: ماتریس جامع ۵×۴ کارکرد-اثرگذاری و سطوح تسلط پنج‌گانه
نگاشت شایستگی‌ها در تقاطع ۴ سطح کارکرد (فردی، گروهی، سازمانی، اجتماعی) و ۵ سطح اثرگذاری (درون‌داد، فرآیند، محصول، برون‌داد، پیامد) همراه با سطوح تسلط ۱ (مقدماتی) تا ۵ (خبرگی و الگوی سازمانی).`
  },

  {
    pageNumber: 25,
    messageNumber: 5,
    chapterId: 'evaluator',
    chapterTitle: 'فصل پنجم: زنجیره سه‌گانه شایستگی و KPI، ماتریس ۵×۴، EWS و گزینش',
    pageTitle: 'کارتابل ارزیابی میدانی (/evaluator/employee-evaluation) و مدل غربالگری فرسودگی (EWS)',
    pageSubtitle: 'سنجش شبیه‌ساز فاتح، کنترل خشم، بازبینی دوربین البسه و نظام هشدار زودهنگام فرسودگی شغلی',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. کارتابل ارزیابی میدانی کارکنان (<code dir="ltr">/evaluator/employee-evaluation</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          ارزیابان رسمی کانون ارزیابی، نمره تک‌تک مأموران را بر پایه شاخص‌های شغل و نتایج ۴ آزمون میدانی در سامانه ثبت می‌کنند: (۱) <strong>شبیه‌ساز تیراندازی فاتح</strong> (سرعت واکنش و قانون بکارگیری سلاح)، (۲) <strong>روان‌سنجی کنترل خشم و تاب‌آوری عصبی</strong>، (۳) <strong>آزمون سناریومحور حفظ صحنه جرم و صورتجلسه قضایی</strong>، و (۴) <strong>بازبینی تصادفی دوربین البسه (Bodycam)</strong>. ثبت هر نمره به صورت آنی (Live Event) در کارنامه شایستگی مأمور همگام می‌شود.
        </p>

        <div class="p-3 rounded-xl bg-rose-950 text-rose-200 font-mono text-xs border border-rose-800">
          فرمول مدل هشدار زودهنگام ریسک فرسودگی شغلی (EWS Score):
          <br>
          <strong class="text-white text-sm">EWS Score = (فاصله از خانواده ÷ ۵۰) + (ضریب سختی خدمت × ۱۰) + (سال‌های ماندگاری × ۴) + (بار تکفل و درمان)</strong>
        </div>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. سطح‌بندی سه‌گانه ریسک فرسودگی (سبز / زرد / قرمز بحرانی)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          پرسنل شاغل در مناطق عملیاتی سخت یا دورافتاده از نظر ریسک فرسودگی در ۳ سطح سبز (زیر ۵۰)، زرد (۵۰ تا ۷۵) و قرمز بحرانی (بالای ۷۵) رصد می‌شوند. پرونده‌های سطح قرمز پس از راستی‌آزمایی مدارک بهداری و تکفل توسط ارزیاب، به طور خودکار در اولویت اول جابجایی سامانه DSS و بهره‌مندی از مرخصی ریکاوری قرار می‌گیرند تا سلامت روان مأمور و کیفیت رفتار با شهروندان صیانت شود.
        </p>
      </div>
    `,
    markdownContent: `### صفحه ۲۵: کارتابل ارزیابی میدانی و مدل غربالگری فرسودگی (EWS)
- **ارزیابی میدانی (/evaluator/employee-evaluation):** همگام‌سازی لحظه‌ای نمرات شبیه‌ساز فاتح، کنترل خشم، مدیریت صحنه جرم و دوربین البسه.
- **فرمول EWS:** غربالگری ۳ سطحی ریسک فرسودگی ناشی از دوری از خانواده، سختی منطقه و سال‌های ماندگاری جهت اعطای اولویت انتقال.`
  },

  {
    pageNumber: 26,
    messageNumber: 5,
    chapterId: 'evaluator',
    chapterTitle: 'فصل پنجم: زنجیره سه‌گانه شایستگی و KPI، ماتریس ۵×۴، EWS و گزینش',
    pageTitle: 'سامانه هوشمند جذب و گزینش ۵ مرحله‌ای (/recruitment)',
    pageSubtitle: 'قیف استخدام داوطلبان افسری و درجه‌داری، امتیازدهی چندبعدی تطابق شغل و راهنمای ضوابط گزینش',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. قیف ۵ مرحله‌ای گزینش و استخدام فراجا (<code dir="ltr">/recruitment</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          در زیرسامانه جذب و گزینش (قابل دسترسی برای نقش فرمانده و ارزیاب)، پرونده داوطلبان ورود به دانشگاه علوم انتظامی امین و مراکز آموزش درجه‌داری در ۵ ایستگاه نظارت‌پذیر ردیابی می‌شود:
        </p>
        <ol class="list-decimal list-inside space-y-1 text-xs text-slate-700">
          <li><strong>مرحله ۱ — ثبت‌نام و احراز شرایط عمومی:</strong> پایش سوابق تحصیلی، شرط سنی، وضعیت نظام‌وظیفه و بومی‌گزینی استانی.</li>
          <li><strong>مرحله ۲ — معاینات بهداری و روانپزشکی تخصصی:</strong> سنجش سلامت جسمی، بینایی، شنوایی و تست‌های بالینی MMPI و ثبات شخصیت.</li>
          <li><strong>مرحله ۳ — آزمون آمادگی جسمانی و علمی:</strong> ثبت رکوردهای دو، بارفیکس، شنا و نمره آزمون هوش و استعداد شغلی.</li>
          <li><strong>مرحله ۴ — مصاحبه عقیدتی، سیاسی و تحقیقات حفاظت اطلاعات:</strong> ارزیابی صلاحیت اخلاقی، اعتقادی و امانت‌داری.</li>
          <li><strong>مرحله ۵ — کمیسیون نهایی جذب و تطابق شغل-شاغل:</strong> اختصاص رسته پیشنهادی (انتظامی، آگاهی، راهور، مرزبانی، فاوا) بر پایه بیشترین درصد تطابق استعداد داوطلب و صدور امریه اعزام.</li>
        </ol>

        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
          <strong>راهنمای ضوابط و معیارهای گزینش:</strong> در صفحه جذب، تب اختصاصی راهنمای معیارهای جسمانی، علمی و عقیدتی و تحلیل نرخ تبدیل هر مرحله قیف برای مدیران گزینش در دسترس است.
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۲۶: سامانه هوشمند جذب و گزینش ۵ مرحله‌ای (/recruitment)
قیف پنج‌مرحله‌ای جذب از ثبت‌نام و بهداری تخصصی تا آزمون ورزشی، مصاحبه عقیدتی-حفاظتی و کمیسیون نهایی تطابق شغل-شاغل همراه با راهنمای ضوابط گزینش.`
  },

  // =========================================================================
  // MESSAGE 6: CHAPTER 6 - COMMAND CENTER, PERFORMANCE REPORTS & DSS (PAGES 27 - 30)
  // =========================================================================
  {
    pageNumber: 27,
    messageNumber: 6,
    chapterId: 'manager',
    chapterTitle: 'فصل ششم: سطح فرماندهی، مرکز کنترل ۳۶۰ درجه و DSS انتقالات',
    pageTitle: 'مرکز فرماندهی و تصمیم‌یار ۳۶۰ درجه یگان (/manager/command-center)',
    pageSubtitle: 'پایش بلادرنگ آمادگی رزمی، سرعت واکنش ۱۱۰، نبض ۱۹۷، ورودی اکسل و پیشنهادهای هوش مصنوعی فرماندهی',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. دیدبان کلان فرماندهی یگان (<code dir="ltr">/manager/command-center</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          مرکز فرماندهی ۳۶۰ درجه، تابلوی هدایت یکپارچه فرماندهان کلانتری، سرکلانتران و مدیران نیروی انسانی است که ۴ رکن حیاتی یگان را به صورت لحظه‌ای پایش می‌کند:
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <span class="font-bold text-slate-900">۱. آمادگی رزمی و حضور کادر گشت</span>
            <p class="text-[11px] text-slate-600">درصد پرشدگی شیفت‌های فعال گشت خودرویی/موتوری، وضعیت تحویل سلاح و پوشش دوربین‌های البسه.</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <span class="font-bold text-slate-900">۲. نبض بهره‌وری ۱۱۰ و کشف جرم</span>
            <p class="text-[11px] text-slate-600">روند هفتگی زمان واکنش به تماس‌های فوریتی، نرخ کشف و مقایسه کلانتری در سطح سرکلانتری.</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <span class="font-bold text-slate-900">۳. مانیتورینگ مردمی سامانه ۱۹۷ و فرهنگ</span>
            <p class="text-[11px] text-slate-600">نسبت تقدیرنامه‌ها به شکایات مردمی، تراز فرهنگ ۴ سطحی یگان و وضعیت فرم‌های بینش ارسالی به هادی.</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <span class="font-bold text-slate-900">۴. تصمیم‌یار هوشمند اقدامات (DSS)</span>
            <p class="text-[11px] text-slate-600">پیشنهاد بسته‌های اقدام اصلاحی، تشویقی و آموزشی با قابلیت تایید یک‌کلیکی فرمانده و ورود داده از اکسل.</p>
          </div>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۲۷: مرکز فرماندهی و تصمیم‌یار ۳۶۰ درجه یگان (/manager/command-center)
پایش هم‌زمان آمادگی رزمی گشت‌ها، سرعت واکنش ۱۱۰ و بهره‌وری TFP، رضایت مردمی ۱۹۷ و فرهنگ یگان همراه با موتور تصمیم‌یار اقدام و ورود داده اکسل.`
  },

  {
    pageNumber: 28,
    messageNumber: 6,
    chapterId: 'manager',
    chapterTitle: 'فصل ششم: سطح فرماندهی، مرکز کنترل ۳۶۰ درجه و DSS انتقالات',
    pageTitle: 'پایش نیروهای برتر، نیروهای نیازمند بهبود و مقایسه تطبیقی دو نیرو',
    pageSubtitle: 'مدیریت تشویق و پاداش (/manager/performance/good)، توانمندسازی (/needs-improvement) و تحلیل زوجی (/manager/performance)',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. کارتابل نیروهای با عملکرد خوب و خیلی خوب (<code dir="ltr">/manager/performance/good</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          مشاهده کل نیروهای دارای کارنامه بالای حدنصاب (۶۲٪ تیم در رتبه خوب و خیلی خوب)، مشاهده کارنامه تفصیلی، تخصیص فوری پاداش مالی یا مرخصی تشویقی از طریق مودال اختصاصی و دریافت نسخه قابل چاپ لیست منتخبان.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. کارتابل نیروهای نیازمند بهبود و هدایت مربی (<code dir="ltr">/manager/performance/needs-improvement</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          تمرکز مدیریتی بر نیروهای دارای نمره زیر ۶۰ با دو اقدام سازنده: (الف) ثبت بازخورد مربی‌گری و تعیین مأموریت بهبود زمان‌بندی‌شده، و (ب) معرفی مستقیم فرد به دوره‌های آموزشی جبرانی متناسب با شاخص دارای شکاف.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۳. مقایسه تطبیقی دو نیرو (<code dir="ltr">/manager/performance</code>)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          ابزار تصمیم‌گیری برای انتصاب، انتخاب سرپرست شیفت یا تخصیص پاداش ویژه؛ فرمانده می‌تواند دو پرسنل را انتخاب کرده و تک‌تک شاخص‌های آن‌ها (حضور سیستمی، تعداد اهداف، سرعت رسیدن سر صحنه ۱۱۰، میانگین سازمان، اثرگذاری، نمره نهایی و روند ادوار گذشته) را به صورت ستون‌به‌ستون با مسیر و نسخه قابل چاپ مقایسه نماید.
        </p>
      </div>
    `,
    markdownContent: `### صفحه ۲۸: پایش نیروهای برتر، نیازمند بهبود و مقایسه دو نیرو
- **نیروهای برتر (/manager/performance/good):** ثبت مستقیم پاداش و تشویقی.
- **نیروهای نیازمند بهبود (/manager/performance/needs-improvement):** ثبت بازخورد مأموریتی و معرفی آموزش جبرانی.
- **مقایسه دو نیرو (/manager/performance):** مقایسه شاخص‌به‌شاخص و روند فصلی دو کادر با نسخه قابل چاپ.`
  },

  {
    pageNumber: 29,
    messageNumber: 6,
    chapterId: 'manager',
    chapterTitle: 'فصل ششم: سطح فرماندهی، مرکز کنترل ۳۶۰ درجه و DSS انتقالات',
    pageTitle: 'کارتابل درخواست‌ها، ماتریس شایستگی یگان، آموزش‌های مدیریتی و جانشین‌پروری',
    pageSubtitle: 'مدیریت متمرکز تایید مرخصی و ماموریت، ماتریس ۹ بخشی استعدادها و معرفی دوره‌های آموزشی',
    contentHtml: `
      <div class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <h4 class="font-black text-slate-900">۱. کارتابل تجمیعی درخواست‌ها (<code dir="ltr">/manager/requests</code>)</h4>
            <p class="text-[11px] text-slate-700">بررسی، تایید یا عودت درخواست‌های مرخصی، ماموریت اداری، گواهی کسر از حقوق و تسهیلات کارکنان زیرمجموعه در یک میز کار واحد.</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <h4 class="font-black text-slate-900">۲. ماتریس شایستگی کل یگان (<code dir="ltr">/manager/matrix</code>)</h4>
            <p class="text-[11px] text-slate-700">ماتریس ۹ بخشی استعدادها (عملکرد فعلی در برابر پتانسیل رشد) و شناسایی کاندیداهای آماده تصدی برای پست‌های کلیدی کلانتری.</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <h4 class="font-black text-slate-900">۳. مدیریت آموزش‌های یگان (<code dir="ltr">/manager/training</code>)</h4>
            <p class="text-[11px] text-slate-700">رصد سرانه ساعت آموزش هر دایره، معرفی گروهی پرسنل به دوره‌های تخصصی دانشگاه امین و سامانه سجا و پیگیری قبولی‌ها.</p>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <h4 class="font-black text-slate-900">۴. مرکز اعلان‌ها و پشتیبانی (<code dir="ltr">/notifications</code> و <code dir="ltr">/support</code>)</h4>
            <p class="text-[11px] text-slate-700">دریافت هشدارهای فوری کمیسیون، ابلاغ‌های سامانه هادی، پیام‌های رسانه هفتگی و ثبت تیکت پشتیبانی فنی.</p>
          </div>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۲۹: کارتابل درخواست‌ها، ماتریس شایستگی یگان، آموزش و جانشین‌پروری
کارتابل متمرکز تایید درخواست‌های پرسنل (/manager/requests)، ماتریس ۹ بخشی استعدادها (/manager/matrix)، مدیریت آموزش یگان (/manager/training) و سیستم اعلان‌ها (/notifications).`
  },

  {
    pageNumber: 30,
    messageNumber: 6,
    chapterId: 'manager',
    chapterTitle: 'فصل ششم: سطح فرماندهی، مرکز کنترل ۳۶۰ درجه و DSS انتقالات',
    pageTitle: 'سامانه تصمیم‌سازی هوشمند انتقالات جفتی هم‌تراز (DSS Transfers)',
    pageSubtitle: 'مکانیزم Pair-Matching بدون افت چارت، کنترل تراز استانی و واگذاری خودکار منزل سازمانی',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. مکانیزم جابجایی جفتی هم‌تراز (<code dir="ltr">/transfers</code> — Pair-Matching Engine)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          انتقالات سنتی اغلب باعث خالی شدن چارت عملیاتی یک کلانتری و تراکم بیش از حد در یگان دیگر می‌شد. موتور تصمیم‌یار انتقالات در سامانه معیار (DSS) متقاضیان انتقالی را با در نظر گرفتن <strong>درجه نظامی، رسته تخصصی، سطح شایستگی، امتیاز EWS فرسودگی و مبدا/مقصد معکوس</strong> به صورت جفتی تطبیق می‌دهد.
        </p>

        <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs space-y-1.5 text-indigo-950">
          <div><strong>۱. حفظ ۱۰۰٪ توازن چارت:</strong> جابجایی دو مأمور هم‌تراز بدون ایجاد هیچ‌گونه کسری در رده عملیاتی مبدا و مقصد تایید می‌شود.</div>
          <div><strong>۲. چرخه رهگیری ۵ مرحله‌ای متقاضی:</strong> ثبت درخواست و انتخاب ۳ مقصد ⬅️ اعتبارسنجی مدارک تکفل ⬅️ امتیازدهی EWS ⬅️ تطبیق جفتی در DSS ⬅️ صدور حکم و واگذاری منزل خالی.</div>
          <div><strong>۳. تخصیص هوشمند مسکن تخلیه‌شده:</strong> هم‌زمان با تایید انتقال، وضعیت مسکن سازمانی تخلیه‌شده آزاد شده و به نفر اول صف مسکن در همان شهر تحویل می‌گردد.</div>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۳۰: سامانه تصمیم‌سازی هوشمند انتقالات جفتی (DSS Transfers - /transfers)
موتور جابجایی جفتی هم‌تراز (Pair-Matching) بر پایه درجه، رسته، شایستگی و امتیاز فرسودگی EWS جهت حفظ ۱۰۰٪ تعادل چارت سازمانی و آزادسازی خودکار منازل سازمانی.`
  },

  // =========================================================================
  // MESSAGE 7: CHAPTER 7 - GIS 31 PROVINCES (PAGES 31 - 32)
  // =========================================================================
  {
    pageNumber: 31,
    messageNumber: 7,
    chapterId: 'gis',
    chapterTitle: 'فصل هفتم: سند آمایش سرزمینی فراجا بر اساس GIS',
    pageTitle: 'سامانه تحلیل جغرافیایی سرمایه انسانی (/geographic-analysis) — مصوبه بند ۳-۷',
    pageSubtitle: 'نقشه تعاملی ۳۱ استان کشور و هفت لایه حرارتی چوروپلت برای تعادل‌بخشی منابع انسانی',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. هفت لایه اطلاعاتی حرارتی نقشه GIS ۳۱ استان کشور</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          در اجرای مصوبه بند ۳-۷ سند تحول سرمایه انسانی فراجا، نقشه تعاملی کشور (<code dir="ltr">/geographic-analysis</code>) داده‌های کلان منابع انسانی، عملکرد، آموزش و فرهنگ ۳۱ استان را در قالب ۷ لایه حرارتی چوروپلت (Choropleth) تحلیل می‌کند:
        </p>

        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-1.5 border border-slate-300 w-24">شماره لایه</th>
                <th class="p-1.5 border border-slate-300 w-48">عنوان لایه حرارتی GIS</th>
                <th class="p-1.5 border border-slate-300">شاخص تحلیلی و کاربرد ستادی</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr><td class="p-1.5 border font-bold">لایه ۱</td><td class="p-1.5 border font-bold">تراکم پرسنل و پرشدگی چارت</td><td class="p-1.5 border">نسبت نیروی موجود به چارت مصوب استانی جهت کشف مناطق دارای کسری یا مازاد.</td></tr>
              <tr><td class="p-1.5 border font-bold">لایه ۲</td><td class="p-1.5 border font-bold">عملکرد پلیسی و رضایت ۱۹۷</td><td class="p-1.5 border">پراکندگی استانی نمرات کارنامه عملیاتی، سرعت واکنش ۱۱۰ و رضایت‌مندی شهروندان.</td></tr>
              <tr><td class="p-1.5 border font-bold">لایه ۳</td><td class="p-1.5 border font-bold">شایستگی و مهارت تیراندازی</td><td class="p-1.5 border">میانگین نمرات کانون ارزیابی و شبیه‌ساز فاتح در سطح استان‌ها.</td></tr>
              <tr><td class="p-1.5 border font-bold">لایه ۴</td><td class="p-1.5 border font-bold">سهم بومی‌گزینی</td><td class="p-1.5 border">درصد نیروی بومی هر استان برای مدیریت پایداری خدمت و کاهش هزینه انتقال.</td></tr>
              <tr><td class="p-1.5 border font-bold">لایه ۵</td><td class="p-1.5 border font-bold">تراز جابجایی سرزمینی</td><td class="p-1.5 border">مقایسه ورودی و خروجی انتقالی‌ها از موتور DSS برای جلوگیری از تخلیه استان‌های محروم.</td></tr>
              <tr><td class="p-1.5 border font-bold">لایه ۶</td><td class="p-1.5 border font-bold">سرانه آموزش سجا و تراز هادی</td><td class="p-1.5 border">پایش استان‌ها بر اساس ساعات آموزش تکمیل‌شده و تراز فرهنگ سازمانی ۴ سطحی.</td></tr>
              <tr><td class="p-1.5 border font-bold">لایه ۷</td><td class="p-1.5 border font-bold">ضریب سختی مناطق (الف تا د)</td><td class="p-1.5 border">پوشش تسهیلات ویژه و ضرایب سختی معیشتی جهت تنظیم عادلانه پاداش و مسکن.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۳۱: سامانه تحلیل جغرافیایی سرمایه انسانی (/geographic-analysis)
هفت لایه حرارتی چوروپلت برای ۳۱ استان کشور: ۱. پرشدگی چارت، ۲. عملکرد و رضایت ۱۹۷، ۳. شایستگی و تیراندازی، ۴. بومی‌گزینی، ۵. تراز جابجایی DSS، ۶. سرانه آموزش سجا و هادی، ۷. ضریب سختی مناطق.`
  },

  {
    pageNumber: 32,
    messageNumber: 7,
    chapterId: 'gis',
    chapterTitle: 'فصل هفتم: سند آمایش سرزمینی فراجا بر اساس GIS',
    pageTitle: 'داشبورد عمیق استانی، هرم درجات، توزیع رسته‌ها و پروتکل هشدار مرزهای رده الف',
    pageSubtitle: 'کالبدشکافی داده‌های استانی با کلیک بر نقشه و سازوکار حفاظتی پایداری پاسگاه‌های مرزی',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. داشبورد عمیق استانی (Provincial Drill-Down Dashboard)</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          با انتخاب هر یک از ۳۱ استان بر روی نقشه GIS، پنل تحلیلی اختصاصی آن استان گشوده شده و ۴ نمای زیر را نمایش می‌دهد: (۱) <strong>هرم سنی و درجات نظامی</strong> (از سرباز و درجه‌دار تا افسران ارشد)، (۲) <strong>سهم رسته‌های عملیاتی</strong> (انتظامی، مرزبانی، آگاهی، راهور، یگان ویژه)، (۳) <strong>شاخص‌های بهره‌وری، آموزش و فرهنگ آن استان</strong>، و (۴) <strong>مقایسه جایگاه استان در مناطق پنج‌گانه آمایش کشور</strong>.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-rose-700 pr-2">۲. پروتکل هشدار قرمز و صیانت از مرزهای رده الف</h3>
        <div class="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs space-y-1.5 text-rose-950">
          <p><strong>حد آستانه امنیتی (۸۵٪ چارت):</strong> به محض آنکه نرخ پرشدگی کادر عملیاتی در پاسگاه‌های مرزی یا مناطق رده الف استانی به زیر ۸۵٪ کاهش یابد، سامانه معیار هشدار قرمز ستادی صادر می‌کند.</p>
          <p><strong>اقدام خودکار متقابل:</strong> موتور DSS موقتاً خروج داوطلبانه هم‌تراز از آن استان را تا زمان جایگزینی تعلیق کرده و هم‌زمان بسته تشویقی (ضریب ۱.۴۰ مرزی + امتیاز ۸۰ مسکن سازمانی + ارشدیت تشویقی) برای اعزام داوطلبانه یا فارغ‌التحصیلان جدید قیف گزینش فعال می‌شود.</p>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۳۲: داشبورد عمیق استانی و پروتکل هشدار مرزهای رده الف
تحلیل هرم درجات، توزیع رسته‌ها و مقایسه ۵ منطقه سرزمینی با کلیک روی هر استان؛ به علاوه پروتکل هشدار قرمز در صورت افت پرشدگی پاسگاه‌های مرزی رده الف به زیر ۸۵٪.`
  },

  // =========================================================================
  // MESSAGE 8: CHAPTER 8 - DATA SYNERGY, SECURITY & VISION 1410 (PAGES 33 - 35)
  // =========================================================================
  {
    pageNumber: 33,
    messageNumber: 8,
    chapterId: 'synergy',
    chapterTitle: 'فصل هشتم: چرخه هم‌افزایی، امنیت RBAC و افق ۱۴۱۰',
    pageTitle: 'چرخه بسته ۷ مرحله‌ای هم‌افزایی داده‌ها (Data Synergy Loop) و تبادل سجا و هادی',
    pageSubtitle: 'معماری جریان یکپارچه اطلاعات از گزینش تا کارنامه، فرهنگ، پاداش، انتقالات و آمایش سرزمینی',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. چرخه بسته ۷ مرحله‌ای هم‌افزایی داده‌ها در نسخه ۵.۰.۰ سامانه معیار</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          در معماری نسخه ۵.۰.۰، تمامی بخش‌های سامانه در یک حلقه خوداصلاح‌گر متصل هستند و هیچ زیرسامانه‌ای به صورت جزیره‌ای کار نمی‌کند:
        </p>

        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2 text-slate-700">
          <div><strong>گام ۱ چرخه (گزینش ⬅️ پرونده هویتی):</strong> خروجی قیف ۵ مرحله‌ای جذب مستقیماً کارت پاسداری هوشمند و پروفایل اولیه مأمور را می‌سازد.</div>
          <div><strong>گام ۲ چرخه (شرح شغل ⬅️ شایستگی ⬅️ KPI):</strong> وظایف مصوب ۴۶ شغل به شایستگی‌های ۵×۴ و شاخص‌های کمّی ارزیابی عملکرد متصل می‌شوند.</div>
          <div><strong>گام ۳ چرخه (عملکرد میدانی ⬅️ TFP):</strong> داده‌های گشت ۱۱۰، کشف سرقت و رضایت ۱۹۷ نمره کارنامه و شاخص بهره‌وری کل عوامل را محاسبه می‌کنند.</div>
          <div><strong>گام ۴ چرخه (فرهنگ ۴ سطحی + منشور مشاغل ⬅️ سجا و فرم بینش هادی):</strong> رفتار مأمور در تراز ۴ سطحی و منشور شغلی سنجیده شده، کانون‌های توانمندسازی به LMS سجا متصل و فرم بینش ۵ بخشی بی‌نام به سامانه هادی ارسال می‌شود.</div>
          <div><strong>گام ۵ چرخه (کارنامه و فرهنگ ⬅️ پاداش، مسکن و جانشین‌پروری):</strong> امتیازات عینی مستقیماً ردیف پاداش فیش حقوقی، نوبت مسکن و پرونده انتصاب و ترفیع را رقم می‌زنند.</div>
          <div><strong>گام ۶ چرخه (طب کار، هوش هیجانی و EWS ⬅️ انتقالات DSS):</strong> ریسک فرسودگی شغلی غربالگری و در موتور جابجایی جفتی هم‌تراز پردازش می‌شود.</div>
          <div><strong>گام ۷ چرخه (تجمیع استانی ⬅️ نقشه GIS و چرخه مجدد):</strong> کل تغییرات منابع انسانی روی نقشه ۳۱ استان GIS منعکس و نیازسنجی جدید جذب را آغاز می‌کند.</div>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۳۳: چرخه بسته ۷ مرحله‌ای هم‌افزایی داده‌ها (Data Synergy Loop)
جریان پیوسته از گزینش تا کارت پاسداری ⬅️ زنجیره شرح شغل-شایستگی-KPI ⬅️ کارنامه و TFP ⬅️ فرهنگ ۴ سطحی و فرم بینش هادی ⬅️ پاداش حقوق و مسکن ⬅️ غربالگری EWS و انتقالات DSS ⬅️ نقشه آمایش GIS.`
  },

  {
    pageNumber: 34,
    messageNumber: 8,
    chapterId: 'synergy',
    chapterTitle: 'فصل هشتم: چرخه هم‌افزایی، امنیت RBAC و افق ۱۴۱۰',
    pageTitle: 'ماتریس امنیت، کنترل دسترسی RBAC، مرزهای صیانتی داده و راهنمای عیب‌یابی چاپ/PDF',
    pageSubtitle: 'استانداردهای پدافند غیرعامل، صیانت داده‌های بی‌نام هادی و تضمین کیفیت چاپ در محیط سازمانی',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. معماری امنیت، کنترل دسترسی (RBAC) و مرزهای ممنوعه</h3>
        <ul class="list-disc list-inside space-y-1 text-xs text-slate-700">
          <li><strong>تفکیک مجوزهای سه‌سطحی (RBAC):</strong> محدودسازی تغییر نمرات کارشناسی صرفاً به نقش ارزیاب، دسترسی کلان یگان و ابلاغ به نقش فرمانده، و محدودیت فرم‌های فردی و صندوق مشارکت ناشناس به پرسنل.</li>
          <li><strong>مرزهای ممنوعه سه‌گانه در ارتباط با سامانه هادی:</strong> جلوگیری از ارسال اطلاعات هویتی شخص یا مکان ریز در فرم بینش گام ۱، منع جعل مشارکت در نظرسنجی‌ها و پرهیز از رویکردهای ایجادکننده ترس بی‌پشتوانه.</li>
          <li><strong>ثبت لاگ‌های امنیتی غیرقابل تغییر (Audit Trail):</strong> ثبت زمان دقیق، کد نقش و کد رهگیری کلیه ابلاغ‌ها، اعتراضات ماده ۱۶۴، ارزیابی‌های میدانی و احکام صادره.</li>
        </ul>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. راهنمای استاندارد گرفتن خروجی چاپ و PDF بدون هم‌پوشانی</h3>
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs space-y-1 text-emerald-950">
          <div>• <strong>برای کارنامه‌ها و جداول عملکرد:</strong> از دکمه «نسخه قابل چاپ (Print Preview)» در بالای صفحه استفاده کرده، جهت برگه (عمودی یا افقی برای جداول عریض) و فاصله کارت‌ها را تنظیم و سپس چاپ/ذخیره PDF را بزنید.</div>
          <div>• <strong>برای دستورالعمل فرهنگ یا این سند ۳۵ صفحه‌ای:</strong> در پنجره چاپ مرورگر، گزینه <code dir="ltr">Background graphics</code> را فعال و حاشیه‌ها را روی پیش‌فرض (<code dir="ltr">Default / 12mm</code>) بگذارید؛ فونت وزیرمتن و قوانین <code dir="ltr">unicode-bidi: isolate</code> به صورت خودکار تراز راست‌چین و شکست صفحات را تضمین می‌کنند.</div>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۳۴: ماتریس امنیت، کنترل دسترسی RBAC و راهنمای چاپ/PDF استاندارد
- تفکیک دسترسی نقش‌های سه‌گانه و ثبت ممیزی غیرقابل تغییر تراکنش‌ها.
- رعایت مرزهای ممنوعه سه‌گانه در تبادل با سامانه هادی.
- استفاده از «نسخه قابل چاپ (Print Preview)» و گزینه Background Graphics برای خروجی A4 بدون هم‌پوشانی و بهم‌ریختگی راست‌چین.`
  },

  {
    pageNumber: 35,
    messageNumber: 8,
    chapterId: 'synergy',
    chapterTitle: 'فصل هشتم: چرخه هم‌افزایی، امنیت RBAC و افق ۱۴۱۰',
    pageTitle: 'سند چشم‌انداز افق ۱۴۱۰، نقشه استقرار سراسری و تاییدیه نهایی ستاد کل فراجا',
    pageSubtitle: 'چشم‌انداز پلیس هوشمند، مردم‌پناه و شایسته‌سالار در گام دوم انقلاب و شناسنامه تصویب نهایی نسخه ۵.۰.۰',
    contentHtml: `
      <div class="space-y-4">
        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۱. چشم‌انداز راهبردی افق ۱۴۱۰ فراجا</h3>
        <p class="text-xs text-slate-700 leading-relaxed text-justify">
          در افق ۱۴۱۰، سامانه جامع «معیار» در پیوند ارگانیک با سامانه آموزش مجازی «سجا» و سامانه هدایت و صیانت فرهنگی «هادی»، فراجا را به الگوی تراز سازمان‌های انتظامی هوشمند تبدیل خواهد کرد؛ سازمانی که در آن هر مأمور با شفافیت کامل می‌داند در شغل خود چه شایستگی‌هایی دارد، شاخص‌های عملکردی‌اش چگونه سنجیده می‌شوند، از نظر فرهنگی چگونه باید رفتار کند و چگونه ثمره تلاش او بدون واسطه در کارنامه، پاداش، مسکن، ترفیع و امنیت پایدار جامعه تجلی می‌یابد.
        </p>

        <h3 class="text-sm font-black text-slate-900 border-r-4 border-emerald-800 pr-2">۲. برنامه فازبندی استقرار در کلانتری‌ها و رده‌های سراسر کشور</h3>
        <div class="overflow-x-auto">
          <table class="w-full text-xs border-collapse border border-slate-300">
            <thead>
              <tr class="bg-slate-100 text-slate-900 font-bold">
                <th class="p-1.5 border border-slate-300">فاز استقرار</th>
                <th class="p-1.5 border border-slate-300">دامنه جغرافیایی و یگانی</th>
                <th class="p-1.5 border border-slate-300">محور عملیاتی اصلی</th>
              </tr>
            </thead>
            <tbody class="text-slate-700">
              <tr><td class="p-1.5 border font-bold">فاز ۱ (پایه و پایلوت)</td><td class="p-1.5 border">کلانتری‌های منتخب فاتب (از جمله کلانتری ۱۰۳ گاندی)</td><td class="p-1.5 border">استقرار کارنامه KPI، TFP، منشور ۴۶ شغل و ارزیابی ۴ سطحی فرهنگ</td></tr>
              <tr><td class="p-1.5 border font-bold">فاز ۲ (توسعه تخصصی)</td><td class="p-1.5 border">پلیس پیشگیری، راهور و پلیس‌های تخصصی ۳۱ استان</td><td class="p-1.5 border">اتصال برخط سجا و فرم بینش هادی، DSS انتقالات جفتی و مرکز فرماندهی</td></tr>
              <tr><td class="p-1.5 border font-bold">فاز ۳ (سراسری افق ۱۴۱۰)</td><td class="p-1.5 border">تمامی کلانتری‌ها، پاسگاه‌ها و یگان‌های مرزبانی کشور</td><td class="p-1.5 border">حاکمیت کامل چرخه ۷ مرحله‌ای هم‌افزایی و آمایش هوشمند برخط GIS</td></tr>
            </tbody>
          </table>
        </div>

        <div class="mt-6 pt-4 border-t-2 border-slate-900 flex justify-between items-end text-xs text-slate-800">
          <div>
            <p class="font-bold">ستاد کل فراجا - معاونت نیروی انسانی و پلیس پیشگیری</p>
            <p class="text-[11px] text-slate-600 mt-1">اداره کل تحول، ارزیابی شایستگی، بهره‌وری و مهندسی فرهنگ (سامانه معیار و هادی)</p>
          </div>
          <div class="text-center">
            <div class="w-32 h-12 border border-dashed border-slate-400 rounded flex items-center justify-center text-[10px] text-slate-500 font-serif">
              [مهر رسمی ستاد کل فراجا]
            </div>
          </div>
          <div class="text-left">
            <p class="font-bold font-mono" dir="ltr">FRJ-MEYAR-1405-500</p>
            <p class="text-[11px] text-slate-600 mt-1">نسخه ۵.۰.۰ (۳۵ صفحه رسمی) - آبان ۱۴۰۵</p>
          </div>
        </div>
      </div>
    `,
    markdownContent: `### صفحه ۳۵: سند چشم‌انداز افق ۱۴۱۰، نقشه استقرار سراسری و تاییدیه نهایی
چشم‌انداز پلیس هوشمند، مردم‌پناه و شایسته‌سالار در افق ۱۴۱۰، استقرار ۳ فازی از کلانتری‌های پایلوت تا پوشش کامل ۳۱ استان و تاییدیه نهایی ستاد کل فراجا (نسخه ۵.۰.۰ - ۳۵ صفحه رسمی).`
  },
];

export const FARAJA_FULL_35_PAGES = FARAJA_FULL_24_PAGES;

export const FULL_COMBINED_MARKDOWN = `# سند راهنما و شناسنامه جامع ۳۵ صفحه‌ای سامانه معیار فراجا (نسخه ۵.۰.۰ نهایی - آبان ۱۴۰۵)

**عنوان سند:** شناسنامه جامع معماری، راهنمای کامل کاربری (Walkthrough)، آیین‌نامه‌های مالی و مسکن، زیست‌بوم ۸ بخشی فرهنگ سازمانی، منشور رفتاری ۴۶ شغل، فرم بینش سامانه هادی، زنجیره سه‌گانه شایستگی-KPI، داشبورد بهره‌وری کل عوامل (TFP)، نسخه قابل چاپ (Print Preview) و آمایش سرزمینی GIS
**سازمان متبوع:** ستاد کل نیروهای مسلح - فرماندهی انتظامی جمهوری اسلامی ایران (فراجا)
**معاونت‌های مجری:** معاونت نیروی انسانی، پلیس پیشگیری، تربیت و آموزش و بازرسی کل فراجا
**نسخه سند:** ۵.۰.۰ نهایی جامع
**حجم متنی مستند:** ۳۵ صفحه رسمی ستاد کل (تفکیک‌شده در ۸ بسته پیام)
**تاریخ نگارش و به‌روزرسانی:** آبان ۱۴۰۵

---

## جدول تفکیک ۳۵ صفحه در ۸ پیام هوش مصنوعی Gemini:
${WALKTHROUGH_PAGES_META.map(item => `- **پیام ${item.message} (${item.chapter})**: صفحات ${item.pages} (${item.count} صفحه) | دستور ارسالی: \`${item.trigger}\``).join('\n')}

---

## مسترپرامپت مهندسی‌شده سیستمی Gemini:
\`\`\`text
${MASTER_GEMINI_PROMPT}
\`\`\`

---

${FARAJA_FULL_24_PAGES.map(page => `## [صفحه ${page.pageNumber} از ۳۵] ${page.chapterTitle}\n### ${page.pageTitle}\n*${page.pageSubtitle}*\n\n${page.markdownContent}\n\n---`).join('\n\n')}
`;
