import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  PROVINCES_GIS_DATA,
  NATIONAL_GIS_SUMMARY,
  ProvinceGISData,
  GISMapLayer,
} from '../data/geographicAnalyticsData';
import { IranInteractiveMap } from '../components/gis/IranInteractiveMap';
import { ProvinceDashboard } from '../components/gis/ProvinceDashboard';
import { RegionalComparisonMatrix } from '../components/gis/RegionalComparisonMatrix';
import { StrategicGISAlerts } from '../components/gis/StrategicGISAlerts';
import {
  Compass,
  Search,
  Printer,
  Scale,
  AlertTriangle,
  Users,
  Award,
  Target,
  Home,
  Activity,
  CheckCircle2,
} from 'lucide-react';

export const GeographicAnalysisPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [selectedProvince, setSelectedProvince] = useState<ProvinceGISData>(PROVINCES_GIS_DATA[0]);
  const [activeLayer, setActiveLayer] = useState<GISMapLayer>('headcount');
  const [activeMainTab, setActiveMainTab] = useState<'map_dashboard' | 'comparison' | 'alerts'>('map_dashboard');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [exportNotification, setExportNotification] = useState<string | null>(null);

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'map_dashboard' || tabParam === 'comparison' || tabParam === 'alerts') {
      setActiveMainTab(tabParam);
    }
  }, [searchParams]);

  const filteredProvinces = useMemo(() => {
    return PROVINCES_GIS_DATA.filter(p => {
      const matchSearch = p.persianName.includes(searchQuery) || p.centerCity.includes(searchQuery);
      if (regionFilter === 'all') return matchSearch;
      if (regionFilter === 'border_alpha') return matchSearch && p.operationalTier.includes('رده الف');
      return matchSearch && p.region.includes(regionFilter);
    });
  }, [searchQuery, regionFilter]);

  const handleExportNationalReport = () => {
    setExportNotification('گزارش جامع آمایش سرزمینی و توزیع سرمایه انسانی فراجا صادر شد.');
    setTimeout(() => setExportNotification(null), 4000);
    window.print();
  };

  const handleSelectProvinceForCompare = (prov: ProvinceGISData) => {
    setSelectedProvince(prov);
    setActiveMainTab('comparison');
  };

  return (
    <div className="max-w-6xl mx-auto py-2 sm:py-4 space-y-5 text-right animate-in fade-in duration-200" dir="rtl">
      {/* Calm Header */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/90 space-y-4">
        <div className="flex flex-wrap items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs text-slate-500 font-medium">
              بند ۳-۷ مصوب ستاد کل · سطح دسترسی: مدیریت ارشد
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              سامانه تحلیل جغرافیایی سرمایه انسانی (GIS)
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-3xl leading-relaxed">
              پایش یکپارچه توزیع استانی نیروی انسانی، عملکرد سازمانی، شایستگی‌ها، موازنه جابجایی و نیازهای مسکن در سطح فرماندهی استان‌ها
            </p>
          </div>

          <button
            onClick={handleExportNationalReport}
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Printer className="w-4 h-4" />
            صدور گزارش آمایشی کشوری
          </button>
        </div>

        {exportNotification && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            {exportNotification}
          </div>
        )}

        {/* Main Navigation Tabs */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl overflow-x-auto">
            {[
              { id: 'map_dashboard', label: 'نقشه تعاملی و داشبورد استانی', icon: Compass },
              { id: 'comparison', label: 'تحلیل منطقه‌ای و مقایسه تطبیقی', icon: Scale },
              { id: 'alerts', label: 'هشدارهای سرزمینی و پایش مرزها', icon: AlertTriangle },
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeMainTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveMainTab(tab.id as any)}
                  className={`px-3.5 py-2 rounded-lg text-xs transition flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-slate-900 font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-slate-500">
            استان انتخاب‌شده: <strong className="text-emerald-700">{selectedProvince.persianName}</strong>
          </div>
        </div>
      </div>

      {/* National KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>کل پرسنل</span>
            <Users className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono tabular-nums mt-1.5">
            {NATIONAL_GIS_SUMMARY.totalPersonnelFaraja.toLocaleString('fa-IR')}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5 font-mono tabular-nums">
            مصوب: {NATIONAL_GIS_SUMMARY.sanctionedPostsTotal.toLocaleString('fa-IR')}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>پرشدگی چارت ملی</span>
            <Activity className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-lg font-bold text-emerald-600 font-mono tabular-nums mt-1.5">
            {NATIONAL_GIS_SUMMARY.nationalFillRate}٪
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">تراز مطلوب کشوری</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>عملکرد استان‌ها</span>
            <Award className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono tabular-nums mt-1.5">
            {NATIONAL_GIS_SUMMARY.nationalAvgPerformance} / ۱۰۰
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5 font-mono tabular-nums">
            رضایت ۱۹۷: {NATIONAL_GIS_SUMMARY.nationalPublicSatisfaction}٪
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>شایستگی ملی</span>
            <Target className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-lg font-bold text-amber-600 font-mono tabular-nums mt-1.5">
            {NATIONAL_GIS_SUMMARY.nationalCompetencyAvg} / ۱۰۰
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">تیراندازی و رزم</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>مرزی ویژه الف</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-lg font-bold text-rose-600 font-mono tabular-nums mt-1.5">
            {NATIONAL_GIS_SUMMARY.highHardshipBorderProvinces} استان
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">پایش و چرخش نیرو</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>مسکن سازمانی</span>
            <Home className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono tabular-nums mt-1.5">
            {NATIONAL_GIS_SUMMARY.housingCoverageAvg}٪
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">نیاز فوری: ۲۴,۸۰۰ واحد</div>
        </div>
      </div>

      {/* TAB 1 */}
      {activeMainTab === 'map_dashboard' && (
        <div className="space-y-5">
          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 flex-1">
              <div className="relative min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="جستجوی استان یا مرکز استان..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-3 pr-9 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center gap-1 overflow-x-auto py-0.5">
                {[
                  { id: 'all', label: 'همه استان‌ها' },
                  { id: 'منطقه ۱', label: 'منطقه ۱ (شمال)' },
                  { id: 'منطقه ۲', label: 'منطقه ۲ (مرکز)' },
                  { id: 'منطقه ۳', label: 'منطقه ۳ (غرب)' },
                  { id: 'منطقه ۴', label: 'منطقه ۴ (شرق)' },
                  { id: 'منطقه ۵', label: 'منطقه ۵ (جنوب)' },
                  { id: 'border_alpha', label: 'فقط مرزی ویژه (الف)' },
                ].map(rf => (
                  <button
                    key={rf.id}
                    onClick={() => setRegionFilter(rf.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs transition whitespace-nowrap cursor-pointer ${
                      regionFilter === rf.id
                        ? 'bg-emerald-600 text-white font-bold'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {rf.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 whitespace-nowrap">پرش به استان:</span>
              <select
                value={selectedProvince.id}
                onChange={e => {
                  const target = PROVINCES_GIS_DATA.find(p => p.id === e.target.value);
                  if (target) setSelectedProvince(target);
                }}
                className="text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:border-emerald-500"
              >
                {PROVINCES_GIS_DATA.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.persianName} ({p.operationalTier})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-7">
              <IranInteractiveMap
                provinces={filteredProvinces}
                selectedProvince={selectedProvince}
                onSelectProvince={setSelectedProvince}
                activeLayer={activeLayer}
                onChangeLayer={setActiveLayer}
              />
            </div>

            <div className="xl:col-span-5">
              <div className="p-5 rounded-2xl bg-white border border-slate-200/90">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-bold text-base text-slate-900">
                      خلاصه آمایشی: {selectedProvince.persianName}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      مرکز: {selectedProvince.centerCity} · {selectedProvince.region}
                    </p>
                  </div>
                  <button
                    onClick={() => handleSelectProvinceForCompare(selectedProvince)}
                    className="text-xs px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Scale className="w-3.5 h-3.5" />
                    ارسال به مقایسه
                  </button>
                </div>

                <div className="mt-4 divide-y divide-slate-100 text-xs">
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-slate-500">نیروی انسانی مستقر</span>
                    <span className="font-mono tabular-nums font-bold text-slate-900">
                      {selectedProvince.personnel.totalPersonnel.toLocaleString('fa-IR')} نفر
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-slate-500">درصد پرشدگی چارت مصوب</span>
                    <span className="font-mono tabular-nums font-bold text-slate-900">
                      {selectedProvince.personnel.fillRate}٪ ({selectedProvince.personnel.balanceStatus})
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-slate-500">نمره عملکرد سازمانی</span>
                    <span className="font-mono tabular-nums font-bold text-emerald-600">
                      {selectedProvince.performance.overallScore.toFixed(1)} / ۱۰۰
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-slate-500">رضایت مردمی سامانه ۱۹۷</span>
                    <span className="font-mono tabular-nums font-bold text-emerald-600">
                      {selectedProvince.performance.publicSatisfaction197}٪
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-slate-500">تراز انتقالات و موازنه</span>
                    <span className={`font-mono tabular-nums font-bold ${selectedProvince.transfers.netBalance < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {selectedProvince.transfers.netBalance > 0 ? `+${selectedProvince.transfers.netBalance}` : selectedProvince.transfers.netBalance} نفر
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-slate-500">پوشش منازل سازمانی</span>
                    <span className="font-mono tabular-nums font-bold text-slate-900">
                      {selectedProvince.transfers.housingCoverageRate}٪
                    </span>
                  </div>
                </div>

                <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 text-xs leading-relaxed">
                  <strong className="text-slate-900">نکته کلیدی استان:</strong> {selectedProvince.strategicNotes}
                </div>
              </div>
            </div>
          </div>

          <ProvinceDashboard
            province={selectedProvince}
            onCompareWithOthers={handleSelectProvinceForCompare}
          />
        </div>
      )}

      {activeMainTab === 'comparison' && (
        <RegionalComparisonMatrix
          provinces={PROVINCES_GIS_DATA}
          initialSelectedIds={[selectedProvince.id, 'sistan_baluchestan', 'khuzestan'].filter((v, i, a) => a.indexOf(v) === i)}
          onSelectProvince={setSelectedProvince}
        />
      )}

      {activeMainTab === 'alerts' && (
        <StrategicGISAlerts
          provinces={PROVINCES_GIS_DATA}
          onSelectProvince={(prov) => {
            setSelectedProvince(prov);
            setActiveMainTab('map_dashboard');
          }}
        />
      )}
    </div>
  );
};
