import React, { useState } from 'react';
import { useMinbar } from '../store/MinbarContext';

type ReviewTab = 'verification' | 'reports' | 'campaigns';
type AdminModal = 'moderators' | 'categories' | 'broadcast' | 'audit' | null;

export const OwnerAdminDashboardScreen: React.FC = () => {
  const {
    navigate,
    setSearchOpen,
    setNotificationsOpen,
    notifications,
    verificationRequests,
    reportedPosts,
    campaignReviews,
    moderators,
    categories,
    auditLogs,
    subscriptionPaid,
    activeCampaigns,
    handleVerificationDecision,
    handleReportDecision,
    handleCampaignReviewDecision,
    toggleModeratorStatus,
    addCategory,
    broadcastNotification,
    showToast,
  } = useMinbar();

  const [activeTab, setActiveTab] = useState<ReviewTab>('verification');
  const [activeModal, setActiveModal] = useState<AdminModal>(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastBody, setBroadcastBody] = useState('');
  const [lastRefreshed, setLastRefreshed] = useState('الآن');

  const unreadCount = notifications.filter((n) => !n.read).length;
  const pendingVerifications = verificationRequests.filter(
    (r) => r.status === 'pending'
  ).length;
  const pendingReports = reportedPosts.filter(
    (r) => r.status === 'pending'
  ).length;
  const pendingCampaigns = campaignReviews.filter(
    (c) => c.status === 'pending'
  ).length;

  const approvedCount = verificationRequests.filter(
    (r) => r.status === 'approved'
  ).length;
  const extraCampaignBudget = activeCampaigns
    .slice(0, Math.max(0, activeCampaigns.length - 1))
    .reduce((acc, c) => acc + c.totalBudgetIqd, 0);

  const subRevenue = 48600000 + (subscriptionPaid ? 15000 : 0);
  const promoRevenue = 19450000 + extraCampaignBudget;

  const handleExportReport = () => {
    const report = [
      'التقرير التنفيذي الشامل — منصة مِنبر (MINBAR)',
      `تاريخ التصدير: ${new Date().toLocaleDateString('ar-IQ')}`,
      '----------------------------------------',
      `إجمالي المستخدمين: 148,920`,
      `الحسابات الإعلامية: ${3412 + approvedCount}`,
      `المؤسسات الإعلامية: 284`,
      `الإعلاميون فوق 1000 متابع: 1,890`,
      `إيرادات الاشتراكات الشهرية: ${subRevenue.toLocaleString('en-US')} د.ع`,
      `إيرادات حملات الترويج: ${promoRevenue.toLocaleString('en-US')} د.ع`,
      `طلبات التوثيق قيد المراجعة: ${pendingVerifications}`,
      `البلاغات قيد المراجعة: ${pendingReports}`,
      `الحملات قيد المراجعة: ${pendingCampaigns}`,
    ].join('\n');

    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'minbar-executive-report.txt';
    a.click();
    URL.revokeObjectURL(url);
    showToast('تم تصدير التقرير التنفيذي الشامل بنجاح');
  };

  return (
    <div className="bg-surface-dim text-on-surface antialiased min-h-screen">
      {/* TopAppBar (Shared Admin Header matching Stitch) */}
      <header className="sticky top-0 z-50 flex justify-between items-center w-full px-margin py-space-sm bg-surface-dim/80 backdrop-blur-md border-b border-outline-variant/15">
        <div className="flex items-center gap-space-md">
          <button
            aria-label="بحث"
            type="button"
            onClick={() => setSearchOpen(true)}
            className="p-space-sm rounded-xl text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200"
          >
            <span className="material-symbols-outlined">search</span>
          </button>

          <div className="flex items-center gap-space-sm">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-extrabold tracking-tight"
            >
              مِنبر
            </button>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-container/20 border border-primary/30 text-primary font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[14px] icon-filled">
                verified
              </span>
              المالك الرئيسي
            </span>
          </div>
        </div>

        <div className="flex items-center gap-space-sm">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 font-label-md text-label-md text-on-surface transition-colors"
          >
            <span className="material-symbols-outlined text-[16px] text-primary">
              home
            </span>
            <span>العودة للمنصة</span>
          </button>

          <div className="hidden lg:flex items-center gap-space-xs px-3 py-1.5 rounded-xl bg-surface-container-low border border-outline-variant/30">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="font-label-md text-label-md text-on-surface-variant">
              النظام مستقر • آخر تحديث: {lastRefreshed}
            </span>
          </div>

          <button
            aria-label="الإشعارات"
            type="button"
            onClick={() => setNotificationsOpen(true)}
            className="relative p-space-sm rounded-xl text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200"
          >
            <span className="material-symbols-outlined">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate('creator-dashboard')}
            title="الانتقال إلى لوحة الإعلامي"
            className="flex items-center gap-space-xs pr-space-xs"
          >
            <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-title-md text-title-md font-bold border border-primary/40">
              م
            </div>
          </button>
        </div>
      </header>

      {/* Main Admin Container */}
      <main className="max-w-[1280px] mx-auto px-margin py-space-lg space-y-space-lg pb-16">
        {/* 1. ترويسة الإدارة العليا مع شارة «المالك الرئيسي» */}
        <section className="relative overflow-hidden rounded-xl bg-surface-container-low border border-primary/25 p-space-lg">
          <div className="absolute inset-0 bg-gradient-to-l from-primary/10 via-transparent to-transparent pointer-events-none" />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-space-md">
            <div className="space-y-space-xs">
              <div className="flex flex-wrap items-center gap-space-sm">
                <h1 className="font-headline-md text-headline-md md:font-headline-lg md:text-headline-lg text-on-surface">
                  لوحة تحكم مالك المنصة
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label-md text-label-md font-bold">
                  <span className="material-symbols-outlined text-[16px] icon-filled">
                    workspace_premium
                  </span>
                  المالك الرئيسي
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                المركز التنفيذي لإدارة منصة «مِنبر» الإعلامية — متابعة النمو، الإيرادات، توثيق المؤسسات، والرقابة التحريرية الفورية.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-space-sm">
              <button
                type="button"
                onClick={() => {
                  setLastRefreshed(
                    new Date().toLocaleTimeString('ar-IQ', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  );
                  showToast('تم تحديث البيانات الإحصائية بنجاح');
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container-high border border-outline-variant/40 text-on-surface font-label-lg text-label-lg hover:bg-surface-variant active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">
                  refresh
                </span>
                تحديث فوري
              </button>
              <button
                type="button"
                onClick={handleExportReport}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-container text-on-primary-container font-label-lg text-label-lg font-bold hover:bg-primary active:scale-95 transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
                تصدير التقرير الشامل
              </button>
            </div>
          </div>
        </section>

        {/* 2. إحصائيات المنصة الشاملة (Bento Grid) */}
        <section aria-labelledby="stats-heading" className="space-y-space-md">
          <div className="flex items-center justify-between">
            <h2
              id="stats-heading"
              className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-2"
            >
              <span className="w-1.5 h-6 rounded-full bg-primary" />
              إحصائيات المنصة الشاملة
            </h2>
            <span className="font-label-md text-label-md text-on-surface-variant">
              بيانات حية • آخر 30 يوماً
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            <div className="rounded-xl bg-surface-container-low border border-outline-variant/30 p-space-lg hover:border-primary/40 transition-colors">
              <div className="flex items-start justify-between mb-space-md">
                <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">group</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/15 text-primary font-label-sm text-label-sm">
                  +14.2%
                </span>
              </div>
              <p className="font-label-lg text-label-lg text-on-surface-variant mb-1">
                إجمالي المستخدمين
              </p>
              <p className="font-display-lg-mobile text-display-lg-mobile text-on-surface tabular-nums">
                148,920
              </p>
              <p className="font-label-md text-label-md text-on-surface-variant mt-2">
                نشط يومياً: 42,150 مستخدم
              </p>
            </div>

            <div className="rounded-xl bg-surface-container-low border border-outline-variant/30 p-space-lg hover:border-primary/40 transition-colors">
              <div className="flex items-start justify-between mb-space-md">
                <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">mic</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/15 text-primary font-label-sm text-label-sm">
                  +8.6%
                </span>
              </div>
              <p className="font-label-lg text-label-lg text-on-surface-variant mb-1">
                الحسابات الإعلامية
              </p>
              <p className="font-display-lg-mobile text-display-lg-mobile text-on-surface tabular-nums">
                {(3412 + approvedCount).toLocaleString('en-US')}
              </p>
              <p className="font-label-md text-label-md text-on-surface-variant mt-2">
                موثق بالشارة الذهبية:{' '}
                {(2180 + approvedCount).toLocaleString('en-US')}
              </p>
            </div>

            <div className="rounded-xl bg-surface-container-low border border-outline-variant/30 p-space-lg hover:border-primary/40 transition-colors">
              <div className="flex items-start justify-between mb-space-md">
                <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">apartment</span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/15 text-primary font-label-sm text-label-sm">
                  +5.4%
                </span>
              </div>
              <p className="font-label-lg text-label-lg text-on-surface-variant mb-1">
                المؤسسات الإعلامية
              </p>
              <p className="font-display-lg-mobile text-display-lg-mobile text-on-surface tabular-nums">
                284
              </p>
              <p className="font-label-md text-label-md text-on-surface-variant mt-2">
                وكالات أنباء وقنوات رسمية
              </p>
            </div>

            <div className="rounded-xl bg-surface-container-low border border-primary/25 p-space-lg hover:border-primary/50 transition-colors">
              <div className="flex items-start justify-between mb-space-md">
                <div className="w-11 h-11 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined icon-filled">
                    stars
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/15 text-primary font-label-sm text-label-sm">
                  نخبة التأثير
                </span>
              </div>
              <p className="font-label-lg text-label-lg text-on-surface-variant mb-1">
                الإعلاميون فوق 1000 متابع
              </p>
              <p className="font-display-lg-mobile text-display-lg-mobile text-primary tabular-nums">
                1,890
              </p>
              <p className="font-label-md text-label-md text-on-surface-variant mt-2">
                يمثلون 55.4% من إجمالي الإعلاميين
              </p>
            </div>
          </div>
        </section>

        {/* 3. تقارير الإيرادات المنفصلة */}
        <section aria-labelledby="revenue-heading" className="space-y-space-md">
          <div className="flex items-center justify-between">
            <h2
              id="revenue-heading"
              className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-2"
            >
              <span className="w-1.5 h-6 rounded-full bg-primary" />
              تقارير الإيرادات المنفصلة
            </h2>
            <span className="font-label-md text-label-md text-on-surface-variant">
              العملة المعتمدة: الدينار العراقي (د.ع)
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
            {/* إيرادات الاشتراكات الشهرية */}
            <div className="rounded-xl bg-surface-container-low border border-outline-variant/30 p-space-lg flex flex-col justify-between gap-space-md">
              <div className="flex items-start justify-between gap-space-sm">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      card_membership
                    </span>
                    <h3 className="font-title-lg text-title-lg text-on-surface">
                      إيرادات الاشتراكات الشهرية
                    </h3>
                  </div>
                  <p className="font-label-md text-label-md text-on-surface-variant">
                    باقة التوثيق والمزايا الاحترافية (15,000 د.ع / شهرياً)
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-primary-container/20 text-primary font-label-md text-label-md font-semibold shrink-0">
                  +18.4% نمو
                </span>
              </div>

              <div className="flex items-baseline gap-2 py-space-sm border-y border-outline-variant/20">
                <span className="font-display-lg-mobile text-display-lg-mobile text-on-surface tabular-nums">
                  {subRevenue.toLocaleString('en-US')}
                </span>
                <span className="font-title-md text-title-md text-primary">
                  د.ع
                </span>
              </div>

              <div className="grid grid-cols-3 gap-space-sm text-center">
                <div className="p-space-sm rounded-lg bg-surface-container">
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    المشتركون النشطون
                  </p>
                  <p className="font-title-md text-title-md text-on-surface mt-0.5 tabular-nums">
                    {(3240 + (subscriptionPaid ? 1 : 0)).toLocaleString('en-US')}
                  </p>
                </div>
                <div className="p-space-sm rounded-lg bg-surface-container">
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    تجديد تلقائي
                  </p>
                  <p className="font-title-md text-title-md text-primary mt-0.5 tabular-nums">
                    91.5%
                  </p>
                </div>
                <div className="p-space-sm rounded-lg bg-surface-container">
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    اشتراكات جديدة
                  </p>
                  <p className="font-title-md text-title-md text-on-surface mt-0.5 tabular-nums">
                    +214
                  </p>
                </div>
              </div>
            </div>

            {/* إيرادات حملات الترويج */}
            <div className="rounded-xl bg-surface-container-low border border-outline-variant/30 p-space-lg flex flex-col justify-between gap-space-md">
              <div className="flex items-start justify-between gap-space-sm">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      campaign
                    </span>
                    <h3 className="font-title-lg text-title-lg text-on-surface">
                      إيرادات حملات الترويج
                    </h3>
                  </div>
                  <p className="font-label-md text-label-md text-on-surface-variant">
                    ترويج الأخبار والتقارير (تبدأ من 5,000 د.ع للحملة)
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-primary-container/20 text-primary font-label-md text-label-md font-semibold shrink-0">
                  +24.1% نمو
                </span>
              </div>

              <div className="flex items-baseline gap-2 py-space-sm border-y border-outline-variant/20">
                <span className="font-display-lg-mobile text-display-lg-mobile text-on-surface tabular-nums">
                  {promoRevenue.toLocaleString('en-US')}
                </span>
                <span className="font-title-md text-title-md text-primary">
                  د.ع
                </span>
              </div>

              <div className="grid grid-cols-3 gap-space-sm text-center">
                <div className="p-space-sm rounded-lg bg-surface-container">
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    الحملات النشطة
                  </p>
                  <p className="font-title-md text-title-md text-on-surface mt-0.5 tabular-nums">
                    {141 + activeCampaigns.length}
                  </p>
                </div>
                <div className="p-space-sm rounded-lg bg-surface-container">
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    متوسط الإنفاق
                  </p>
                  <p className="font-title-md text-title-md text-primary mt-0.5 tabular-nums">
                    35,000 د.ع
                  </p>
                </div>
                <div className="p-space-sm rounded-lg bg-surface-container">
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    قيد المراجعة
                  </p>
                  <p className="font-title-md text-title-md text-on-surface mt-0.5 tabular-nums">
                    {16 + pendingCampaigns}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. قوائم المراجعة السريعة + 5. أزرار إدارة سريعة */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* قوائم المراجعة السريعة (8 أعمدة) */}
          <section className="lg:col-span-8 rounded-xl bg-surface-container-low border border-outline-variant/30 p-space-lg space-y-space-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm border-b border-outline-variant/20 pb-space-md">
              <h2 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-2">
                <span className="w-1.5 h-6 rounded-full bg-primary" />
                قوائم المراجعة السريعة
              </h2>

              <div className="flex flex-wrap gap-space-xs">
                <button
                  type="button"
                  onClick={() => setActiveTab('verification')}
                  className={`px-3 py-1.5 rounded-lg font-label-md text-label-md transition-all ${
                    activeTab === 'verification'
                      ? 'bg-primary-container text-on-primary-container font-bold'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  طلبات التوثيق ({pendingVerifications})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('reports')}
                  className={`px-3 py-1.5 rounded-lg font-label-md text-label-md transition-all ${
                    activeTab === 'reports'
                      ? 'bg-primary-container text-on-primary-container font-bold'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  المنشورات المبلغ عنها ({pendingReports})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('campaigns')}
                  className={`px-3 py-1.5 rounded-lg font-label-md text-label-md transition-all ${
                    activeTab === 'campaigns'
                      ? 'bg-primary-container text-on-primary-container font-bold'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  حملات الترويج ({pendingCampaigns})
                </button>
              </div>
            </div>

            {/* Tab 1: طلبات التوثيق */}
            {activeTab === 'verification' && (
              <div className="space-y-space-sm">
                {verificationRequests.map((req) => (
                  <div
                    key={req.id}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-space-md p-space-md rounded-xl bg-surface-container border border-outline-variant/20 transition-opacity ${
                      req.status !== 'pending' ? 'opacity-50' : ''
                    }`}
                  >
                    <div className="flex items-start gap-space-md">
                      <div className="w-11 h-11 rounded-full bg-primary-container/20 text-primary flex items-center justify-center shrink-0 font-title-md text-title-md font-bold">
                        {req.initial}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-title-md text-title-md text-on-surface">
                            {req.name}
                          </h4>
                          <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm">
                            {req.type}
                          </span>
                        </div>
                        <p className="font-label-md text-label-md text-on-surface-variant mt-0.5">
                          {req.details}
                        </p>
                      </div>
                    </div>

                    {req.status === 'pending' ? (
                      <div className="flex items-center gap-space-xs shrink-0">
                        <button
                          type="button"
                          onClick={() => handleVerificationDecision(req.id, true)}
                          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-primary-container text-on-primary-container font-label-md text-label-md font-bold hover:bg-primary active:scale-95 transition-all"
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            check_circle
                          </span>
                          قبول
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleVerificationDecision(req.id, false)
                          }
                          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-surface-container-high text-error border border-error/30 font-label-md text-label-md hover:bg-error-container/30 active:scale-95 transition-all"
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            cancel
                          </span>
                          رفض
                        </button>
                      </div>
                    ) : (
                      <span
                        className={`font-label-md text-label-md font-semibold ${
                          req.status === 'approved' ? 'text-primary' : 'text-error'
                        }`}
                      >
                        {req.status === 'approved' ? 'تم القبول' : 'تم الرفض'}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Tab 2: المنشورات المبلغ عنها */}
            {activeTab === 'reports' && (
              <div className="space-y-space-sm">
                {reportedPosts.map((rep) => (
                  <div
                    key={rep.id}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-space-md p-space-md rounded-xl bg-surface-container border border-error/25 transition-opacity ${
                      rep.status !== 'pending' ? 'opacity-50' : ''
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-error text-[18px]">
                          report
                        </span>
                        <h4 className="font-title-md text-title-md text-on-surface">
                          {rep.title}
                        </h4>
                      </div>
                      <p className="font-label-md text-label-md text-on-surface-variant">
                        الحساب: {rep.accountHandle} • عدد البلاغات:{' '}
                        {rep.reportsCount} بلاغاً
                      </p>
                    </div>

                    {rep.status === 'pending' ? (
                      <div className="flex items-center gap-space-xs shrink-0">
                        <button
                          type="button"
                          onClick={() => handleReportDecision(rep.id, true)}
                          className="px-3.5 py-2 rounded-lg bg-error-container text-on-error-container font-label-md text-label-md font-bold active:scale-95 transition-all"
                        >
                          حذف المنشور
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReportDecision(rep.id, false)}
                          className="px-3.5 py-2 rounded-lg bg-surface-container-high text-on-surface-variant font-label-md text-label-md active:scale-95 transition-all"
                        >
                          تجاهل
                        </button>
                      </div>
                    ) : (
                      <span className="font-label-md text-label-md text-on-surface-variant">
                        {rep.status === 'deleted' ? 'تم الحذف' : 'تم التجاهل'}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Tab 3: حملات الترويج قيد المراجعة */}
            {activeTab === 'campaigns' && (
              <div className="space-y-space-sm">
                {campaignReviews.map((camp) => (
                  <div
                    key={camp.id}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-space-md p-space-md rounded-xl bg-surface-container border border-primary/25 transition-opacity ${
                      camp.status !== 'pending' ? 'opacity-50' : ''
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px]">
                          campaign
                        </span>
                        <h4 className="font-title-md text-title-md text-on-surface">
                          {camp.title}
                        </h4>
                      </div>
                      <p className="font-label-md text-label-md text-on-surface-variant">
                        الميزانية: {camp.budgetIqd.toLocaleString('en-US')} د.ع •
                        المدة: {camp.durationDays} أيام
                      </p>
                    </div>

                    {camp.status === 'pending' ? (
                      <div className="flex items-center gap-space-xs shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            handleCampaignReviewDecision(camp.id, true)
                          }
                          className="px-3.5 py-2 rounded-lg bg-primary-container text-on-primary-container font-label-md text-label-md font-bold active:scale-95 transition-all"
                        >
                          اعتماد
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleCampaignReviewDecision(camp.id, false)
                          }
                          className="px-3.5 py-2 rounded-lg bg-surface-container-high text-error border border-error/30 font-label-md text-label-md active:scale-95 transition-all"
                        >
                          رفض
                        </button>
                      </div>
                    ) : (
                      <span
                        className={`font-label-md text-label-md font-semibold ${
                          camp.status === 'approved'
                            ? 'text-primary'
                            : 'text-error'
                        }`}
                      >
                        {camp.status === 'approved' ? 'تم الاعتماد' : 'تم الإيقاف'}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 5. أزرار إدارة سريعة (4 أعمدة) */}
          <aside className="lg:col-span-4 rounded-xl bg-surface-container-low border border-outline-variant/30 p-space-lg space-y-space-md">
            <h2 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-2">
              <span className="w-1.5 h-6 rounded-full bg-primary" />
              أدوات الإدارة السريعة
            </h2>

            <div className="grid grid-cols-1 gap-space-sm">
              <button
                type="button"
                onClick={() => setActiveModal('moderators')}
                className="flex items-center justify-between p-space-md rounded-xl bg-surface-container border border-outline-variant/20 hover:border-primary/40 hover:bg-surface-container-high active:scale-[0.99] transition-all text-right"
              >
                <div className="flex items-center gap-space-md">
                  <div className="w-10 h-10 rounded-lg bg-primary-container/15 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined">
                      admin_panel_settings
                    </span>
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      إدارة المشرفين والصلاحيات
                    </p>
                    <p className="font-label-md text-label-md text-on-surface-variant">
                      {moderators.filter((m) => m.active).length} مشرفين نشطين حالياً
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">
                  chevron_left
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModal('categories')}
                className="flex items-center justify-between p-space-md rounded-xl bg-surface-container border border-outline-variant/20 hover:border-primary/40 hover:bg-surface-container-high active:scale-[0.99] transition-all text-right"
              >
                <div className="flex items-center gap-space-md">
                  <div className="w-10 h-10 rounded-lg bg-primary-container/15 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined">category</span>
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      التصنيفات
                    </p>
                    <p className="font-label-md text-label-md text-on-surface-variant">
                      سياسة، اقتصاد، ثقافة، تكنولوجيا ({categories.length})
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">
                  chevron_left
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModal('broadcast')}
                className="flex items-center justify-between p-space-md rounded-xl bg-surface-container border border-outline-variant/20 hover:border-primary/40 hover:bg-surface-container-high active:scale-[0.99] transition-all text-right"
              >
                <div className="flex items-center gap-space-md">
                  <div className="w-10 h-10 rounded-lg bg-primary-container/15 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined">
                      notifications_active
                    </span>
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      إرسال إشعارات عامة
                    </p>
                    <p className="font-label-md text-label-md text-on-surface-variant">
                      بث تنبيهات فورية لجميع المشتركين
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">
                  chevron_left
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModal('audit')}
                className="flex items-center justify-between p-space-md rounded-xl bg-surface-container border border-outline-variant/20 hover:border-primary/40 hover:bg-surface-container-high active:scale-[0.99] transition-all text-right"
              >
                <div className="flex items-center gap-space-md">
                  <div className="w-10 h-10 rounded-lg bg-primary-container/15 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined">history</span>
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      سجل الإجراءات الإدارية
                    </p>
                    <p className="font-label-md text-label-md text-on-surface-variant">
                      توثيق كامل لقرارات الإدارة ({auditLogs.length})
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">
                  chevron_left
                </span>
              </button>
            </div>
          </aside>
        </div>
      </main>

      {/* Admin Tools Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-xl bg-surface-container-low border border-primary/30 p-6 space-y-4 max-h-[82vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                {activeModal === 'moderators' && 'إدارة المشرفين والصلاحيات'}
                {activeModal === 'categories' && 'إدارة التصنيفات التحريرية'}
                {activeModal === 'broadcast' && 'إرسال إشعار عام للمشتركين'}
                {activeModal === 'audit' && 'سجل الإجراءات الإدارية والرقابية'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {activeModal === 'moderators' && (
              <div className="space-y-3">
                {moderators.map((mod) => (
                  <div
                    key={mod.id}
                    className="p-3.5 rounded-xl bg-surface-container border border-outline-variant/25 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-title-md text-title-md text-on-surface">
                        {mod.name}
                      </p>
                      <p className="font-label-sm text-label-sm text-primary">
                        {mod.role}
                      </p>
                      <p className="font-label-sm text-label-sm text-outline mt-1">
                        {mod.permissions.join(' • ')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleModeratorStatus(mod.id)}
                      className={`px-3 py-1.5 rounded-lg font-label-md text-label-md shrink-0 ${
                        mod.active
                          ? 'bg-primary-container text-on-primary-container font-bold'
                          : 'bg-surface-container-high text-on-surface-variant'
                      }`}
                    >
                      {mod.active ? 'نشط' : 'مجمّد'}
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeModal === 'categories' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-3 py-1.5 rounded-lg bg-surface-container border border-outline-variant/30 font-label-md text-on-surface"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    addCategory(newCategoryName);
                    setNewCategoryName('');
                  }}
                  className="flex gap-2 pt-2 border-t border-outline-variant/20"
                >
                  <input
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="أضف تصنيفاً جديداً (مثال: التحقيقات)..."
                    className="flex-1 bg-surface-container border border-outline-variant/40 rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:border-primary"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-label-lg font-bold"
                  >
                    إضافة
                  </button>
                </form>
              </div>
            )}

            {activeModal === 'broadcast' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  broadcastNotification(broadcastTitle, broadcastBody);
                  setBroadcastTitle('');
                  setBroadcastBody('');
                  setActiveModal(null);
                }}
                className="space-y-3"
              >
                <div>
                  <label className="block font-label-md text-on-surface-variant mb-1">
                    عنوان الإشعار
                  </label>
                  <input
                    type="text"
                    value={broadcastTitle}
                    onChange={(e) => setBroadcastTitle(e.target.value)}
                    placeholder="مثال: تحديث سياسة التوثيق الجديدة"
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-label-md text-on-surface-variant mb-1">
                    نص التنبيه
                  </label>
                  <textarea
                    rows={3}
                    value={broadcastBody}
                    onChange={(e) => setBroadcastBody(e.target.value)}
                    placeholder="اكتب نص الإشعار المرسل لجميع مستخدمي مِنبر..."
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-lg px-3 py-2 text-on-surface focus:outline-none focus:border-primary resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-primary-container text-on-primary-container font-title-md font-bold hover:bg-primary transition-colors"
                >
                  بث الإشعار العام الآن
                </button>
              </form>
            )}

            {activeModal === 'audit' && (
              <div className="space-y-2.5">
                {auditLogs.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-3 rounded-xl bg-surface-container border border-outline-variant/20 space-y-1"
                  >
                    <p className="font-body-md text-body-md text-on-surface">
                      {entry.action}
                    </p>
                    <p className="font-label-sm text-label-sm text-outline">
                      {entry.actor} • {entry.timestamp}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
