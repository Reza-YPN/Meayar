import React, { useState, useEffect } from 'react';
import {
  Brain,
  Shield,
  Heart,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Award,
  Zap,
  Play,
  RotateCcw,
  FileCheck,
  Download,
  Printer,
  ChevronLeft,
  ChevronDown,
  Info,
  Sparkles,
  Users,
  Smile,
  ShieldAlert,
  HelpCircle,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useRole } from '../../context/RoleContext';

// EQ Dimensions for Police Personnel
interface EQDimension {
  id: string;
  title: string;
  subtitle: string;
  score: number;
  badge: string;
  badgeColor: string;
  description: string;
  tacticalImpact: string;
  recommendations: string[];
}

const EQ_DIMENSIONS: EQDimension[] = [
  {
    id: 'self-awareness',
    title: 'خودآگاهی و اشراف هیجانی در صحنه',
    subtitle: 'Self-Awareness & Physiological Monitoring',
    score: 92,
    badge: 'سطح عالی (۹۲٪)',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    description: 'توانایی رصد ضربان قلب، انقباض عضلانی و تنفس در لحظات شوک و خطر، و بازشناسی فوری ترس یا خشم پیش از اتخاذ تصمیمات تیراندازی و دستگیری.',
    tacticalImpact: 'کاهش چشمگیر شلیک‌های غیرضروری و خطاهای تشخیصی در گشت‌های شبانه.',
    recommendations: [
      'تمرین اسکن بدنی سریع ۳۰ ثانیه‌ای پیش از ورود به موقعیت‌های تنش‌زا',
      'ثبت وقایع پرفشار در دفترچه ثبت تجارب شیفت جهت تحلیل الگوهای ذهنی'
    ]
  },
  {
    id: 'anger-regulation',
    title: 'خودکنترلی و مهار خشم در تحریکات کلامی',
    subtitle: 'Anger Management & Verbal De-escalation',
    score: 85,
    badge: 'سطح مطلوب (۸۵٪)',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    description: 'ظرفیت روانی مأمور در تفکیک توهین‌های کلامی اراذل یا شهروندان عصبی از هویت شخصی خود، و اعمال اقتدار سازمانی صرفاً بر مبنای ضوابط قانونی.',
    tacticalImpact: 'حفظ آبروی پلیس، ممانعت از تشکیل پرونده‌های شکایت در بازرسی و سامانه ۱۹۷.',
    recommendations: [
      'اجرای قاعده مکث ۳ ثانیه‌ای پیش از هر پاسخ کلامی در منازعات',
      'بکارگیری فنون جودوی زبانی جهت مهار پرخاشگری طرف مقابل'
    ]
  },
  {
    id: 'stress-resilience',
    title: 'تاب‌آوری عملیاتی و مهار فرسودگی شغلی',
    subtitle: 'Operational Stress Resilience & Stamina',
    score: 94,
    badge: 'سطح ممتاز (۹۴٪)',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    description: 'توانایی بازیابی تعادل روانی پس از مواجهه با صحنه‌های دلخراش تصادفات جاده‌ای، نزاع‌های خشن و شیفت‌های طولانی ۲۴-۴۸ پاسگاهی.',
    tacticalImpact: 'پیشگیری از فرسودگی عاطفی (PTSD) و حفظ توان رزمی و عملیاتی کادر در درازمدت.',
    recommendations: [
      'رعایت چرخه بهداشت خواب پس از شیفت‌های شبانه',
      'استفاده مستمر از مربی تنفس تاکتیکی ۴-۴-۴'
    ]
  },
  {
    id: 'empathy',
    title: 'همدلی تاکتیکی و تکریم شهروندان',
    subtitle: 'Tactical Empathy & Citizen Engagement',
    score: 88,
    badge: 'سطح عالی (۸۸٪)',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    description: 'درک اضطراب مالباختگان، آسیب‌دیدگان جرایم خشن و همراهی کلامی تسکین‌بخش با خانواده‌ها به منظور جلب همکاری اطلاعاتی و آرامش جامعه.',
    tacticalImpact: 'افزایش نرخ کشف سرقت با اتکا به همکاری صمیمانه مردم و تقویت سرمایه اجتماعی فراجا.',
    recommendations: [
      'بازگویی نگرانی‌های مراجع با لحن محترمانه و اطمینان‌بخش',
      'توضیح شفاف مراحل اداری پرونده برای کاستن از سردرگمی شاکیان'
    ]
  },
  {
    id: 'conflict-resolution',
    title: 'مهارت‌های اقناعی و مدیریت صحنه بحران',
    subtitle: 'Persuasion, Influence & Scene Negotiation',
    score: 82,
    badge: 'سطح مطلوب (۸۲٪)',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    description: 'تسلط بر فن بیان، زبان بدن مقتدرانه و توانایی مذاکره در محل حادثه برای متفرق‌سازی تجمعات بدون نیاز به بکارگیری تجهیزات قهری.',
    tacticalImpact: 'حل‌وفصل ۸۰ درصد منازعات محلی با کمترین خسارت مالی و جانی.',
    recommendations: [
      'شرکت در کارگاه تخصصی اصول مذاکره انتظامی',
      'استفاده از متدهای روان‌شناختی کنترل جمعیت و معابر'
    ]
  }
];

// Assessment Scenarios (SJT)
interface ScenarioQuestion {
  id: number;
  scenario: string;
  options: {
    text: string;
    score: number;
    feedback: string;
    dimension: string;
  }[];
}

const ASSESSMENT_SCENARIOS: ScenarioQuestion[] = [
  {
    id: 1,
    scenario: 'در یک صحنه تصادف سنگین، راننده مقصر به شدت فریاد می‌زند و با ادعای نفوذ خانوادگی، شما و پلیس را مقصر جلوه داده و به شما توهین می‌کند. بهترین اقدام چیست؟',
    options: [
      {
        text: 'حفظ خونسردی کامل، دعوت به آرامش با لحن قاطع و رسمی، و یادآوری این که توهین به مأمور حین خدمت جرم مشهود است.',
        score: 10,
        feedback: 'پاسخ حرفه‌ای و استاندارد: تفکیک خشم شخصی از وظیفه قانونی بدون افتادن در دام تحریک.',
        dimension: 'خودکنترلی و مهار خشم'
      },
      {
        text: 'پاسخ کلامی محکم با همان لحن تند تا حساب کار دستش بیاید و از قدرت پلیس حساب ببرد.',
        score: 2,
        feedback: 'نادرست: تقابل کلامی خشم طرف مقابل را تشدید کرده و صحنه را متشنج‌تر می‌سازد.',
        dimension: 'خودکنترلی و مهار خشم'
      },
      {
        text: 'سکوت کامل و کشیدن سلاح جهت ترساندن وی و خاتمه دادن به سر و صدا.',
        score: 0,
        feedback: 'خطای خطرناک: نقض صریح قانون بکارگیری سلاح و تشدید بحران.',
        dimension: 'خودکنترلی و مهار خشم'
      }
    ]
  },
  {
    id: 2,
    scenario: 'پس از پایان یک شیفت خسته‌کننده ۱۴ ساعته، تماس ۱۱۰ جدیدی پیرامون نزاع همسایگی گزارش می‌شود. چگونه انگیزه و خلق‌وخوی خود را مدیریت می‌کنید؟',
    options: [
      {
        text: 'تنفس عمیق تاکتیکی ۳۰ ثانیه‌ای، یادآوری رسالت پاسداری از آسایش مردم و ورود با آرامش به صحنه.',
        score: 10,
        feedback: 'نشان‌دهنده تاب‌آوری بالا و تعهد اخلاقی به سوگند پاسداری.',
        dimension: 'تاب‌آوری عملیاتی'
      },
      {
        text: 'رفتن به صحنه با بی‌میلی و غر زدن به همکار در خودرو در تمام مسیر.',
        score: 4,
        feedback: 'فرسودگی عاطفی؛ نیازمند بازسازی تاب‌آوری و تکنیک‌های ذهنی شارژ مجدد.',
        dimension: 'تاب‌آوری عملیاتی'
      },
      {
        text: 'اعلام خرابی خودرو به مرکز بی‌سیم تا گشت دیگری اعزام شود.',
        score: 0,
        feedback: 'تخلف انضباطی و فرار از مأموریت ناشی از افت انگیزه سازمانی.',
        dimension: 'تاب‌آوری عملیاتی'
      }
    ]
  },
  {
    id: 3,
    scenario: 'یک خانم مسن مالباخته با گریه شدید به کلانتری مراجعه کرده و به دلیل سرقت کل طلاهایش به شدت پریشان و ناامید است. برخورد اولیه صحیح چیست؟',
    options: [
      {
        text: 'دعوت به نشستن، تعارف یک لیوان آب، گوش دادن صبورانه به شرح ماجرا و دادن اطمینان خاطر از پیگیری سریع تیم تجسس کلانتری.',
        score: 10,
        feedback: 'همدلی عالی و تکریم شهروند؛ این رفتار بالاترین نمره ۱۹۷ را کسب می‌کند.',
        dimension: 'همدلی تاکتیکی'
      },
      {
        text: 'ارائه فرم خشک شکواییه و گفتن این که سریع بنویسد چون سرمان شلوغ است.',
        score: 3,
        feedback: 'فقدان همدلی و برخورد ماشینی که موجب نارضایتی و تشدید غم مراجع می‌شود.',
        dimension: 'همدلی تاکتیکی'
      },
      {
        text: 'سرزنش کردن وی که چرا طلا را در خانه گذاشته و اصول ایمنی را رعایت نکرده است.',
        score: 1,
        feedback: 'سرزنش قربانی (Victim Blaming) آسیب روحی مضاعف ایجاد می‌کند.',
        dimension: 'همدلی تاکتیکی'
      }
    ]
  },
  {
    id: 4,
    scenario: 'در یک مأموریت دستگیری، همکار گشت شما به شدت عصبانی شده و می‌خواهد متهم دست‌بند زده را تنبیه کند. مداخله شما چگونه خواهد بود؟',
    options: [
      {
        text: 'قرار گرفتن میان همکار و متهم، دست گذاشتن روی شانه همکار و گفتن: «برادر، مأموریت تموم شد؛ قانون کارش رو می‌کنه، آب بخور و صحنه رو بسپار به من».',
        score: 10,
        feedback: 'مدیریت بحران عاطفی تیم و صیانت از همکار در برابر تخلف انتظامی.',
        dimension: 'مهارت‌های اقناعی'
      },
      {
        text: 'بی‌تفاوتی و نگاه به اطراف چون به من ربطی ندارد و مسئولیت با خودش است.',
        score: 2,
        feedback: 'ضعف مسئولیت‌پذیری تیمی و آسیب‌پذیری یگان.',
        dimension: 'مهارت‌های اقناعی'
      },
      {
        text: 'تشویق همکار برای اعمال ضرب و شتم شدیدتر.',
        score: 0,
        feedback: 'مشارکت در تخلف کیفری و نقض حقوق شهروندی مصوب ستاد کل.',
        dimension: 'مهارت‌های اقناعی'
      }
    ]
  }
];

export function PoliceEmotionalIntelligenceTab() {
  const { role } = useRole();
  const isManager = role === 'manager';

  // Sub-sections inside EQ Tab
  const [activeSection, setActiveSection] = useState<'overview' | 'assessment' | 'tactical_breathing' | 'de_escalation' | 'certificate'>('overview');

  // Breathing Coach State (Tactical 4-4-4 Box Breathing)
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold1' | 'exhale' | 'hold2'>('inhale');
  const [breathingTimer, setBreathingTimer] = useState(4);
  const [completedCycles, setCompletedCycles] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isBreathingActive) {
      interval = setInterval(() => {
        setBreathingTimer((prev) => {
          if (prev > 1) return prev - 1;
          // Switch Phase
          setBreathingPhase((curr) => {
            if (curr === 'inhale') return 'hold1';
            if (curr === 'hold1') return 'exhale';
            if (curr === 'exhale') return 'hold2';
            setCompletedCycles((c) => c + 1);
            return 'inhale';
          });
          return 4;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isBreathingActive]);

  // Assessment Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [assessmentCompleted, setAssessmentCompleted] = useState(false);
  const [assessmentScore, setAssessmentScore] = useState<number | null>(null);

  const handleSelectOption = (qId: number, score: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: score }));
  };

  const calculateAssessmentScore = () => {
    const total = Object.values(selectedAnswers).reduce((a, b) => a + b, 0);
    const maxScore = ASSESSMENT_SCENARIOS.length * 10;
    const finalScore = Math.round((total / maxScore) * 100);
    setAssessmentScore(finalScore);
    setAssessmentCompleted(true);
  };

  const resetAssessment = () => {
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setAssessmentCompleted(false);
    setAssessmentScore(null);
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Top Header */}
      <div className="bg-white text-slate-900 rounded-2xl p-6 border border-slate-200/90">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-bold">
              <Brain className="w-4 h-4 text-emerald-700" />
              <span>سند مصوب روان‌شناسی عملیاتی و طب کار فراجا · صلاحیت روانی حمل سلاح</span>
            </div>
            <h2 className="text-xl font-black text-slate-900 leading-tight">
              سامانه پایش هوش هیجانی، سلامت روان و مهار خشم پلیس (Police EQ)
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">
              سنجش علمی ابعاد ۵‌گانه هوش هیجانی مأمور، پروتکل‌های تنش‌زدایی کلامی در مأموریت‌های فوریت‌های ۱۱۰، تمرینات تنفس تاکتیکی و صدور گواهی رسمی روان‌سنجی یگانی.
            </p>
          </div>

          {/* Quick Score Badge Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 shrink-0 flex items-center gap-4 text-center">
            <div className="w-14 h-14 rounded-xl bg-emerald-600 flex flex-col items-center justify-center text-white">
              <span className="text-xl font-black font-mono tabular-nums leading-none">۸۸</span>
              <span className="text-[9px] font-bold mt-0.5">از ۱۰۰</span>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-emerald-700 font-black block">سطح ممتاز و پایدار</span>
              <span className="text-xs font-black text-slate-900 block mt-0.5">گواهی روان‌شناسی سبز</span>
              <span className="text-[10px] text-slate-500 block mt-1 font-mono tabular-nums">تاییدیه بهداری تا ۱۴۰۵/۱۲</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Bar inside EQ */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
          {[
            { id: 'overview', label: '۱. ابعاد پنج‌گانه هوش هیجانی', icon: Brain },
            { id: 'assessment', label: '۲. آزمون سناریویی خودسنجی (SJT)', icon: HelpCircle },
            { id: 'tactical_breathing', label: '۳. مربی تنفس تاکتیکی ۴-۴-۴', icon: Activity },
            { id: 'de_escalation', label: '۴. پروتکل جودوی کلامی در ۱۱۰', icon: Shield },
            { id: 'certificate', label: '۵. گواهی صلاحیت روانی بکارگیری سلاح', icon: FileCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border ${
                  isActive
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 1: OVERVIEW & 5 EQ DIMENSIONS */}
      {activeSection === 'overview' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                <Brain className="w-5 h-5 text-indigo-600" />
                کارنامه مهارتی ابعاد پنج‌گانه هوش هیجانی سرکار ستوان محمدرضا یزدان‌پناه
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                استخراج‌شده بر پایه آزمون‌های دوره‌ای بهداری کل، بازخوردهای سامانه ۱۹۷ و ارزیابی میدانی فرمانده کلانتری
              </p>
            </div>
            <span className="text-xs font-black text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-xl">
              میانگین کلانتری: ۸۱٪
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {EQ_DIMENSIONS.map((dim) => (
              <div
                key={dim.id}
                className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-black text-slate-900 text-xs leading-relaxed">{dim.title}</h4>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-md border shrink-0 ${dim.badgeColor}`}>
                      {dim.score}٪
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 block">{dim.subtitle}</span>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-2">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        dim.score >= 90 ? 'bg-emerald-500' : dim.score >= 80 ? 'bg-indigo-600' : 'bg-amber-500'
                      }`}
                      style={{ width: `${dim.score}%` }}
                    ></div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed pt-2">{dim.description}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-[11px]">
                    <span className="font-bold text-slate-700 block mb-1">اثر مستقیم عملیاتی:</span>
                    <span className="text-slate-600 leading-normal">{dim.tacticalImpact}</span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-indigo-700 block">توصیه تقویت بهداری:</span>
                    <ul className="text-[10px] text-slate-500 space-y-0.5 list-disc list-inside">
                      {dim.recommendations.map((rec, rIdx) => (
                        <li key={rIdx}>{rec}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}

            {/* Quick Action Card: Start Breathing or Quiz */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl border border-indigo-200/80 p-6 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
                  <Zap className="w-6 h-6" />
                </div>
                <h4 className="font-black text-slate-900 text-sm">آمادگی ذهنی پیش از اعزام به گشت ۱۱۰</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  پیش از سوار شدن بر موتورسیکلت یا خودروی گشت، ۳ دقیقه تمرین تنفس تاکتیکی ۴-۴-۴ سطح آدرنالین خون را به حد بهینه می‌رساند و خطای قضاوت را تا ۴۰٪ کاهش می‌دهد.
                </p>
              </div>

              <button
                onClick={() => setActiveSection('tactical_breathing')}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs py-3 rounded-2xl transition shadow-md flex items-center justify-center gap-2 mt-4 cursor-pointer"
              >
                <span>شروع مربی هوشمند تنفس تاکتیکی</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* SECTION 2: SITUATIONAL JUDGMENT ASSESSMENT (SJT) */}
      {activeSection === 'assessment' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-indigo-600" />
                  آزمون تعاملی روان‌سنجی و سناریوهای مهار خشم در صحنه مأموریت
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  پاسخگویی به سناریوهای میدانی ملموس؛ این آزمون به طور مستقیم نمره هوش هیجانی و مهارت ارتباطی شما را به‌روز می‌کند.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500 font-mono">
                  پرسش {currentQuestionIndex + 1} از {ASSESSMENT_SCENARIOS.length}
                </span>
                <button
                  onClick={resetAssessment}
                  className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition"
                  title="آزمون مجدد"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!assessmentCompleted ? (
              <div className="space-y-6">
                {/* Scenario Text Card */}
                <div className="bg-indigo-50/60 border border-indigo-100 rounded-2xl p-5">
                  <span className="text-[11px] font-black text-indigo-700 block mb-1">
                    سناریوی عملیاتی شماره {currentQuestionIndex + 1}:
                  </span>
                  <p className="text-sm font-black text-slate-800 leading-relaxed">
                    {ASSESSMENT_SCENARIOS[currentQuestionIndex].scenario}
                  </p>
                </div>

                {/* Options List */}
                <div className="space-y-3">
                  {ASSESSMENT_SCENARIOS[currentQuestionIndex].options.map((opt, oIdx) => {
                    const isSelected = selectedAnswers[ASSESSMENT_SCENARIOS[currentQuestionIndex].id] === opt.score;
                    return (
                      <div
                        key={oIdx}
                        onClick={() => handleSelectOption(ASSESSMENT_SCENARIOS[currentQuestionIndex].id, opt.score)}
                        className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start gap-3 text-right ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/40 text-slate-900 shadow-xs'
                            : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'
                          }`}
                        >
                          {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                        <div className="space-y-1">
                          <span className="text-xs font-bold leading-relaxed">{opt.text}</span>
                          {isSelected && (
                            <span className="block text-[11px] text-indigo-700 font-medium pt-1">
                              {opt.feedback}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Pagination Controls */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <button
                    disabled={currentQuestionIndex === 0}
                    onClick={() => setCurrentQuestionIndex((c) => c - 1)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    پرسش قبلی
                  </button>

                  {currentQuestionIndex < ASSESSMENT_SCENARIOS.length - 1 ? (
                    <button
                      disabled={selectedAnswers[ASSESSMENT_SCENARIOS[currentQuestionIndex].id] === undefined}
                      onClick={() => setCurrentQuestionIndex((c) => c + 1)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs px-6 py-2.5 rounded-xl transition disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      پرسش بعدی
                    </button>
                  ) : (
                    <button
                      disabled={Object.keys(selectedAnswers).length < ASSESSMENT_SCENARIOS.length}
                      onClick={calculateAssessmentScore}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-6 py-2.5 rounded-xl transition disabled:opacity-40 shadow-sm"
                    >
                      ثبت نهایی و صدور کارنامه آزمون
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 text-center py-6">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-3xl mx-auto flex items-center justify-center shadow-lg">
                  <Award className="w-10 h-10" />
                </div>
                <div>
                  <span className="text-xs font-black text-slate-400 block mb-1">نتیجه ارزیابی هوش هیجانی میدانی شما:</span>
                  <div className="text-4xl font-black font-mono text-emerald-600">{assessmentScore} از ۱۰۰</div>
                  <span className="inline-block mt-2 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-black px-4 py-1.5 rounded-full">
                    سطح مهارت: ممتاز و واجد صلاحیت روانی عالی
                  </span>
                </div>

                <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
                  پاسخ‌های شما نشان‌دهنده توانایی عالی در مهار خشم هنگام توهین شهروندان، روحیه همدلانه با مالباختگان و صیانت از آبروی همکاران در شرایط بحرانی است. این نتیجه در پرونده طب کار شما ثبت گردید.
                </p>

                <div className="flex items-center justify-center gap-3 pt-4">
                  <button
                    onClick={() => setActiveSection('certificate')}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-black text-xs px-6 py-3 rounded-2xl transition flex items-center gap-2"
                  >
                    <FileCheck className="w-4 h-4 text-emerald-400" />
                    <span>مشاهده و چاپ گواهی صلاحیت روانی</span>
                  </button>
                  <button
                    onClick={resetAssessment}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-5 py-3 rounded-2xl transition"
                  >
                    تکرار آزمون
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}

      {/* SECTION 3: TACTICAL BOX BREATHING COACH (4-4-4-4) */}
      {activeSection === 'tactical_breathing' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs text-center">
            <div className="max-w-xl mx-auto space-y-4">
              <span className="bg-indigo-50 text-indigo-700 text-xs font-black px-3.5 py-1 rounded-full border border-indigo-100 inline-block">
                پروتکل رسمی آرام‌سازی و تنفس تاکتیکی ۴-۴-۴ (Box Breathing)
              </span>
              <h3 className="text-xl font-black text-slate-900">
                مربی هوشمند تنفس جعبه‌ای جهت کنترل نبض و آدرنالین
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                این تکنیک توسط نیروهای ویژه نوپو و گشت‌های ۱۱۰ برای کاهش سریع کورتیزول و ضربان قلب پیش از ورود به عملیات‌های درگیری مسلحانه استفاده می‌شود.
              </p>
            </div>

            {/* Interactive Breathing Visualizer */}
            <div className="my-10 flex flex-col items-center justify-center">
              <div className="relative w-64 h-64 flex items-center justify-center">
                {/* Outer Breathing Animation Ring */}
                <motion.div
                  animate={{
                    scale: breathingPhase === 'inhale' ? 1.25 : breathingPhase === 'exhale' ? 0.85 : 1.1,
                    borderColor:
                      breathingPhase === 'inhale'
                        ? '#059669'
                        : breathingPhase === 'exhale'
                        ? '#475569'
                        : '#d97706',
                  }}
                  transition={{ duration: 4, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-full border-4 border-dashed border-emerald-400 opacity-60"
                ></motion.div>

                {/* Central Circle */}
                <div className="w-48 h-48 rounded-full bg-slate-50 border-2 border-emerald-500/40 text-slate-900 flex flex-col items-center justify-center relative z-10 p-4">
                  <span className="text-[11px] font-bold text-slate-600 mb-1">
                    {breathingPhase === 'inhale'
                      ? 'دم عمیق شکمی (بکشید به درون)'
                      : breathingPhase === 'hold1'
                      ? 'حبس نفس (ثابت بمانید)'
                      : breathingPhase === 'exhale'
                      ? 'بازدم آرام از دهان (تخلیه کنید)'
                      : 'حبس نفس در پایان بازدم'}
                  </span>
                  <span className="text-5xl font-black font-mono tabular-nums my-1 text-emerald-700">
                    {breathingTimer}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">ثانیه</span>
                </div>
              </div>

              {/* Cycle Counter */}
              <div className="mt-6 flex items-center gap-4 text-xs font-bold text-slate-600">
                <span>تعداد چرخه‌های کامل‌شده:</span>
                <span className="bg-emerald-100 text-emerald-800 font-mono px-3 py-0.5 rounded-full font-black">
                  {completedCycles} چرخه
                </span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-3">
              {!isBreathingActive ? (
                <button
                  onClick={() => setIsBreathingActive(true)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-8 py-3 rounded-2xl transition shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>شروع تمرین آرام‌سازی</span>
                </button>
              ) : (
                <button
                  onClick={() => setIsBreathingActive(false)}
                  className="bg-rose-500 hover:bg-rose-600 text-white font-black text-xs px-8 py-3 rounded-2xl transition shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <span>توقف موقت تمرین</span>
                </button>
              )}

              <button
                onClick={() => {
                  setIsBreathingActive(false);
                  setBreathingPhase('inhale');
                  setBreathingTimer(4);
                  setCompletedCycles(0);
                }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-3 rounded-2xl transition"
              >
                بازنشانی
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* SECTION 4: VERBAL JUDO & DE-ESCALATION PROTOCOLS */}
      {activeSection === 'de_escalation' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-6">
            <div>
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-600" />
                پروتکل اجرایی جودوی کلامی و خنثی‌سازی تنش در فوریت‌های پلیسی ۱۱۰
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                ۵ تکنیک مکالمه طلایی برای تبدیل یک فرد پرخاشگر و هتاک به یک شهروند مطیع و همکار
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  step: '۱. اصل خوشامد و سلام با اقتدار',
                  desc: 'ورود به صحنه با زبان بدن باز، دست‌ها خارج از جیب، نگاه چشمی مستقیم و سلام محترمانه جهت خلع سلاح روانی اولیه.',
                  example: '«سلام علیکم جناب محترم، پلیس در خدمت شماست؛ بفرمایید چه اتفاقی افتاده تا موضوع رو حل کنیم.»'
                },
                {
                  step: '۲. تکنیک بازگویی کلامی (Paraphrasing)',
                  desc: 'تکرار خلاصه خشم طرف مقابل با ادبیات آرام تا وی احساس کند صدایش شنیده شده و نیازی به داد زدن بیشتر نیست.',
                  example: '«پس اگر درست متوجه شدم، شما ناراحتید چون ایشون بدون راهنما پیچیده جلوی شما؛ درسته؟»'
                },
                {
                  step: '۳. تفکیک توهین از مأموریت (Strip Phrases)',
                  desc: 'نادیده گرفتن متلک‌ها و توهین‌های شخصی و بازگرداندن فوری موضوع به بستر قانونی پرونده.',
                  example: '«متوجه عصبانیت شما هستم، اما مدارک شناسایی‌تون رو ارائه بفرمایید تا خسارت قانونی رسیدگی بشه.»'
                },
                {
                  step: '۴. ارائه دو گزینه شفاف قانونی (Giving Options)',
                  desc: 'دادن حق انتخاب بین همکاری مسالمت‌آمیز یا ثبت پرونده تمرد و مقاومت در برابر مأمور رسمی دولت.',
                  example: '«دو تا راه داریم: یا با آرامش با ما بیایید تا در کلانتری حقوقتون ثبت بشه، یا با تمرد بار پرونده سنگین‌تر بشه؛ انتخاب با شماست.»'
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                  <span className="font-black text-xs text-indigo-900 block">{item.step}</span>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  <div className="bg-white p-3 rounded-xl border border-slate-200/80 text-[11px] text-slate-800 font-medium">
                    <span className="text-indigo-600 font-black block text-[10px] mb-0.5">نمونه دیالوگ استاندارد ۱۱۰:</span>
                    {item.example}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* SECTION 5: PSYCHOLOGICAL FITNESS CERTIFICATE */}
      {activeSection === 'certificate' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-white rounded-3xl border-2 border-indigo-200 p-8 shadow-lg max-w-3xl mx-auto relative overflow-hidden">
            {/* Watermark / Badge */}
            <div className="absolute top-4 left-4 bg-emerald-50 text-emerald-800 border border-emerald-300 text-[10px] font-black px-3 py-1 rounded-full">
              شناسه اصالت سند: FARAJA-PSYCH-884920
            </div>

            <div className="text-center space-y-2 pb-6 border-b border-slate-200">
              <span className="text-xs font-black text-slate-500 block">
                فرماندهی انتظامی جمهوری اسلامی ایران (فراجا)
              </span>
              <span className="text-xs text-slate-400 block">
                معاونت بهداشت، امداد و درمان - کمیسیون عالی روان‌سنجی و طب کار
              </span>
              <h3 className="text-lg font-black text-slate-900 pt-2">
                تأییدیه سلامت روان، هوش هیجانی و صلاحیت بکارگیری سلاح سازمانی
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                موضوع: ماده ۳ قانون بکارگیری سلاح توسط مأمورین نیروهای مسلح در موارد ضروری
              </p>
            </div>

            <div className="py-6 space-y-4 text-xs text-slate-700 leading-relaxed">
              <p>
                بدین‌وسیله گواهی می‌شود که سرکار ستوان‌دوم <span className="font-black text-slate-900">محمدرضا یزدان‌پناه</span>، به شماره پرسنلی <span className="font-mono font-bold text-slate-900">۹۸۱۴۰۲۸۹</span>، جمعی کلانتری ۱۰۳ گاندی تهران بزرگ، در آزمون‌های ادواری روان‌شناسی، سنجش هوش هیجانی (EQ)، تاب‌آوری در شرایط بحران و مهار خشم میدانی شرکت نموده و با نمره کل <span className="font-mono font-black text-emerald-700 text-sm">۸۸ از ۱۰۰</span> در رتبه <span className="font-black text-emerald-800">«ممتاز و پایدار»</span> ارزیابی گردیده‌اند.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold">مهار خشم</span>
                  <span className="font-black font-mono text-slate-800 text-sm">۸۵٪</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold">تاب‌آوری عملیاتی</span>
                  <span className="font-black font-mono text-slate-800 text-sm">۹۴٪</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold">همدلی با شهروندان</span>
                  <span className="font-black font-mono text-slate-800 text-sm">۸۸٪</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold">خودآگاهی در صحنه</span>
                  <span className="font-black font-mono text-slate-800 text-sm">۹۲٪</span>
                </div>
              </div>

              <div className="bg-emerald-50/70 border border-emerald-200 p-4 rounded-2xl text-emerald-900">
                <span className="font-black block mb-1">نتیجه نهایی کمیسیون بهداری:</span>
                نامبرده فاقد هرگونه اختلال انطباقی، پرخاشگری تکانشی یا فرسودگی شغلی حاد بوده و صلاحیت روانی و هیجانی کامل جهت حمل و بکارگیری سلاح کمری و سازمانی کلاشینکف را در مأموریت‌های گشت فوریت‌های ۱۱۰ دارا می‌باشد.
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-right text-[11px] text-slate-500 space-y-0.5">
                <div><span className="font-bold">تاریخ صدور:</span> ۱۶ شهریور ۱۴۰۵</div>
                <div><span className="font-bold">مدت اعتبار:</span> یک سال تمام (تا پایان شهریور ۱۴۰۶)</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-black text-xs px-5 py-2.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Printer className="w-4 h-4" />
                  <span>چاپ گواهی رسمی</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
