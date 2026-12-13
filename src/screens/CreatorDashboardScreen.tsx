import React, { useState } from 'react';
import { useMinbar } from '../store/MinbarContext';
import { InvoiceItem } from '../types/minbar';

const CHART_DATASETS: Record<
  '7' | '30' | '90',
  { heights: string[]; labels: string[]; newFollowers: string }
> = {
  '7': {
    heights: ['45%', '62%', '55%', '78%', '85%', '70%', '96%'],
    labels: ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
    newFollowers: '+142 متابعاً جديداً',
  },
  '30': {
    heights: ['60%', '52%', '74%', '88%', '65%', '92%', '84%'],
    labels: ['أسبوع 1', 'أسبوع 2', 'أسبوع 3', 'أسبوع 4', 'أسبوع 5', 'أسبوع 6', 'الحالي'],
    newFollowers: '+580 متابعاً جديداً',
  },
  '90': {
    heights: ['35%', '48%', '64%', '72%', '80%', '88%', '95%'],
    labels: ['آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول'],
    newFollowers: '+1,490 متابعاً جديداً',
  },
};

export const CreatorDashboardScreen: React.FC = () => {
  const {
    activeCampaigns,
    invoices,
    subscriptionPaid,
    payCreatorSubscription,
    navigate,
    session,
  } = useMinbar();

  const [chartPeriod, setChartPeriod] = useState<'7' | '30' | '90'>('7');
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceItem | null>(null);

  const currentDataset = CHART_DATASETS[chartPeriod];

  return (
    <main className="max-w-7xl mx-auto px-margin pt-6 pb-28 md:pb-12 space-y-6">
      {/* Quick View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('profile', { journalistId: 'tariq_alobaidi' })}
            className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
          >
            الصفحة العامة للإعلامي
          </button>
          <button
            type="button"
            onClick={() => navigate('creator-dashboard')}
            className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary-container font-label-md text-label-md font-bold"
          >
            لوحة تحكم الإعلامي والاشتراكات
          </button>
        </div>
        <button
          type="button"
          onClick={() => navigate('admin-dashboard')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high border border-primary/30 text-primary font-label-md text-label-md transition-colors"
        >
          <span className="material-symbols-outlined text-[16px] icon-filled">
            workspace_premium
          </span>
          <span>لوحة مالك المنصة</span>
        </button>
      </div>

      {/* Creator Identity & Page Header */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-surface-container-high border border-primary-container/40 flex items-center justify-center overflow-hidden shrink-0">
            <span className="material-symbols-outlined text-primary text-3xl">
              person
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-headline-md text-headline-md text-on-surface">
                لوحة تحكم الإعلامي والاشتراكات
              </h1>
              <span
                className="material-symbols-outlined text-primary text-xl icon-filled"
                title="حساب إعلامي موثق"
              >
                verified
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">
              مرحباً، {session.mediaName || 'د. طارق العزاوي'} — إحصائيات الأداء، العضوية، والحملات الترويجية
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/30 font-label-md text-label-md text-on-surface-variant">
            <span className="w-2 h-2 rounded-full bg-primary" />
            العضوية الإعلامية الاحترافية
          </span>
        </div>
      </section>

      {/* 1. بطاقة حالة العضوية الإعلامية */}
      <section className="relative overflow-hidden rounded-xl bg-surface-container-low border border-primary-container/40 p-space-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              {subscriptionPaid ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container/20 text-primary font-label-md text-label-md border border-primary/30">
                  <span className="material-symbols-outlined text-sm icon-filled">
                    check_circle
                  </span>
                  العضوية مفعلة ومدفوعة لهذا الشهر
                </span>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container/60 text-error font-label-md text-label-md border border-error/30">
                    <span className="material-symbols-outlined text-sm">
                      schedule
                    </span>
                    مهلة 7 أيام للاشتراك
                  </span>
                  <span className="font-label-md text-label-md text-primary">
                    المتبقي: 5 أيام و 14 ساعة
                  </span>
                </>
              )}
            </div>

            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              حالة العضوية الإعلامية — تجاوزت عتبة 1,000 متابع
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              الحساب مجاني حتى{' '}
              <span className="text-on-surface font-semibold">999 متابعاً</span>
              ، وعند بلوغ{' '}
              <span className="text-primary font-semibold">1,000 متابع</span>{' '}
              يصبح الاشتراك الشهري{' '}
              <span className="text-primary font-bold">15,000 دينار عراقي</span>{' '}
              للاستمرار في النشر الموثق والوصول الكامل لأدوات التحليل.
            </p>

            {/* Progress Indicator */}
            <div className="pt-2 space-y-2">
              <div className="flex justify-between items-center font-label-md text-label-md">
                <span className="text-on-surface-variant">
                  تقدم المتابعين نحو التفعيل
                </span>
                <span className="text-primary font-semibold tabular-nums">
                  1,042 / 1,000 متابع (104%)
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-container-highest overflow-hidden">
                <div
                  className="h-full bg-primary-container rounded-full transition-all duration-500"
                  style={{ width: '100%' }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-center gap-3 shrink-0">
            <div className="text-right lg:text-left">
              <p className="font-label-md text-label-md text-on-surface-variant">
                قيمة الاشتراك الشهري
              </p>
              <p className="font-headline-md text-headline-md text-primary tabular-nums">
                15,000 د.ع{' '}
                <span className="font-label-md text-label-md text-on-surface-variant">
                  / شهرياً
                </span>
              </p>
            </div>
            <button
              type="button"
              disabled={subscriptionPaid}
              onClick={() => setPayModalOpen(true)}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-label-lg text-label-lg font-bold transition-all duration-200 ${
                subscriptionPaid
                  ? 'bg-surface-container-high text-primary border border-primary/30 cursor-default'
                  : 'bg-primary-container text-on-primary-container hover:bg-primary active:scale-95'
              }`}
            >
              <span className="material-symbols-outlined text-xl">
                {subscriptionPaid ? 'verified' : 'credit_card'}
              </span>
              {subscriptionPaid
                ? 'الاشتراك مفعّل حالياً'
                : 'تجديد / دفع الاشتراك الآن'}
            </button>
          </div>
        </div>
      </section>

      {/* 2. بطاقات الإحصائيات السريعة */}
      <section
        aria-label="الإحصائيات السريعة"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter"
      >
        {[
          {
            label: 'المتابعون الحقيقيون',
            value: '1,042',
            trend: '+12.4% هذا الشهر',
            icon: 'group',
            highlight: true,
          },
          {
            label: 'إجمالي المشاهدات',
            value: '148.5K',
            trend: '+24.1% هذا الشهر',
            icon: 'visibility',
            highlight: true,
          },
          {
            label: 'الإعجابات',
            value: '12,480',
            trend: '+8.7% هذا الشهر',
            icon: 'favorite',
            highlight: true,
          },
          {
            label: 'التعليقات',
            value: '1,890',
            trend: '+5.2% هذا الشهر',
            icon: 'chat_bubble',
            highlight: false,
          },
          {
            label: 'المشاركات',
            value: '3,420',
            trend: '+18.9% هذا الشهر',
            icon: 'share',
            highlight: true,
            spanFullOnMobile: true,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`${
              stat.spanFullOnMobile ? 'col-span-2 sm:col-span-1' : ''
            } rounded-xl bg-surface-container-low border border-outline-variant/20 p-space-md hover:border-primary-container/40 transition-colors`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-md text-label-md text-on-surface-variant">
                {stat.label}
              </span>
              <span className="material-symbols-outlined text-primary text-xl">
                {stat.icon}
              </span>
            </div>
            <p className="font-headline-md text-headline-md text-on-surface tabular-nums">
              {stat.value}
            </p>
            <p
              className={`font-label-sm text-label-sm mt-1 ${
                stat.highlight ? 'text-primary' : 'text-secondary'
              }`}
            >
              {stat.trend}
            </p>
          </div>
        ))}
      </section>

      {/* Bento Grid: Chart & Promotional Campaigns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 3. رسم بياني لنمو المتابعين وأداء المنشورات */}
        <section className="lg:col-span-7 rounded-xl bg-surface-container-low border border-outline-variant/20 p-space-lg flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                نمو المتابعين وأداء المنشورات
              </h2>
              <p className="font-label-md text-label-md text-on-surface-variant">
                مقارنة تفاعل الجمهور ونمو القاعدة الجماهيرية
              </p>
            </div>
            <div className="inline-flex rounded-lg bg-surface-container p-1 border border-outline-variant/20 self-start">
              {(
                [
                  { id: '7', label: '7 أيام' },
                  { id: '30', label: '30 يوماً' },
                  { id: '90', label: '90 يوماً' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setChartPeriod(t.id)}
                  className={`px-3 py-1 rounded-md font-label-md text-label-md transition-all ${
                    chartPeriod === t.id
                      ? 'bg-primary-container text-on-primary-container font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-end justify-between gap-2 sm:gap-4 h-48 pt-4 border-b border-outline-variant/20">
              {currentDataset.heights.map((height, idx) => {
                const isLast = idx === currentDataset.heights.length - 1;
                return (
                  <div
                    key={currentDataset.labels[idx]}
                    className="flex-1 flex flex-col items-center gap-2 group"
                  >
                    <div className="w-full max-w-[36px] bg-surface-container-highest rounded-t-md relative overflow-hidden h-36 group-hover:bg-surface-bright transition-all">
                      <div
                        className={`absolute bottom-0 inset-x-0 transition-all duration-300 rounded-t-md ${
                          isLast
                            ? 'bg-primary'
                            : 'bg-primary-container/80 group-hover:bg-primary'
                        }`}
                        style={{ height }}
                        title={`${currentDataset.labels[idx]}: ${height}`}
                      />
                    </div>
                    <span
                      className={`font-label-sm text-label-sm ${
                        isLast
                          ? 'text-primary font-semibold'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {currentDataset.labels[idx]}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm bg-primary" />
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    نمو المتابعين
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm bg-surface-container-highest" />
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    معدل الوصول
                  </span>
                </div>
              </div>
              <span className="font-label-md text-label-md text-primary tabular-nums">
                {currentDataset.newFollowers}
              </span>
            </div>
          </div>
        </section>

        {/* 4. قسم «حملاتي الترويجية» */}
        <section className="lg:col-span-5 rounded-xl bg-surface-container-low border border-outline-variant/20 p-space-lg flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                حملاتي الترويجية
              </h2>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container/20 text-primary font-label-sm text-label-sm border border-primary-container/30">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                {activeCampaigns.length} حملة نشطة
              </span>
            </div>

            <div className="space-y-3 max-h-64 overflow-y-auto no-scrollbar">
              {activeCampaigns.map((camp) => (
                <div
                  key={camp.id}
                  className="rounded-lg bg-surface-container p-space-md border border-outline-variant/20 space-y-4"
                >
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      {camp.categoryLabel}
                    </p>
                    <h3 className="font-title-md text-title-md text-on-surface mt-0.5 line-clamp-1">
                      {camp.title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-outline-variant/20">
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">
                        المشاهدات
                      </p>
                      <p className="font-title-md text-title-md text-on-surface tabular-nums">
                        {camp.views.toLocaleString('en-US')}
                      </p>
                    </div>
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">
                        الوصول
                      </p>
                      <p className="font-title-md text-title-md text-on-surface tabular-nums">
                        {camp.reach.toLocaleString('en-US')}
                      </p>
                    </div>
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">
                        المبلغ المتبقي
                      </p>
                      <p className="font-title-md text-title-md text-primary tabular-nums">
                        {camp.remainingBudgetIqd.toLocaleString('en-US')} د.ع
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant">
                      <span>استهلاك الميزانية</span>
                      <span className="tabular-nums">{camp.consumedPercent}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
                      <div
                        className="h-full bg-primary-container rounded-full"
                        style={{ width: `${camp.consumedPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('publish')}
            className="mt-4 w-full py-2.5 px-4 rounded-xl border border-primary-container/40 text-primary font-label-lg text-label-lg hover:bg-primary-container/10 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-xl">campaign</span>
            إنشاء حملة ترويجية جديدة
          </button>
        </section>
      </div>

      {/* 5. سجل المدفوعات والفواتير الإلكترونية وتواريخ التجديد */}
      <section className="rounded-xl bg-surface-container-low border border-outline-variant/20 p-space-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              سجل المدفوعات والفواتير الإلكترونية
            </h2>
            <p className="font-label-md text-label-md text-on-surface-variant">
              تواريخ التجديد، حالة الفواتير، والتحميل المباشر
            </p>
          </div>
          <span className="font-label-md text-label-md text-on-surface-variant">
            تاريخ التجديد القادم:{' '}
            <strong className="text-primary">24 مايو 2025</strong>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-outline-variant/20 font-label-md text-label-md text-on-surface-variant">
                <th className="py-3 px-2 font-medium">رقم الفاتورة</th>
                <th className="py-3 px-2 font-medium">التاريخ</th>
                <th className="py-3 px-2 font-medium">البيان</th>
                <th className="py-3 px-2 font-medium">المبلغ</th>
                <th className="py-3 px-2 font-medium">الحالة</th>
                <th className="py-3 px-2 font-medium text-left">الفاتورة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20 font-body-md text-body-md">
              {invoices.map((inv) => (
                <tr
                  key={inv.id}
                  className="hover:bg-surface-container/60 transition-colors"
                >
                  <td className="py-3.5 px-2 text-on-surface font-medium tabular-nums">
                    {inv.id}
                  </td>
                  <td className="py-3.5 px-2 text-on-surface-variant">
                    {inv.date}
                  </td>
                  <td className="py-3.5 px-2 text-on-surface">
                    {inv.description}
                  </td>
                  <td
                    className={`py-3.5 px-2 font-semibold tabular-nums ${
                      inv.status === 'pending' ? 'text-primary' : 'text-on-surface'
                    }`}
                  >
                    {inv.amountIqd.toLocaleString('en-US')} د.ع
                  </td>
                  <td className="py-3.5 px-2">
                    {inv.status === 'pending' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-error-container/50 text-error font-label-sm text-label-sm">
                        قيد الانتظار
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container/20 text-primary font-label-sm text-label-sm">
                        مدفوعة
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-2 text-left">
                    <button
                      type="button"
                      aria-label="عرض وتحميل الفاتورة"
                      onClick={() => setSelectedInvoice(inv)}
                      className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors"
                    >
                      <span className="material-symbols-outlined text-xl">
                        download
                      </span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Subscription Payment Modal */}
      {payModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-xl bg-surface-container-low border border-primary/40 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                تجديد العضوية الإعلامية
              </h3>
              <button
                type="button"
                onClick={() => setPayModalOpen(false)}
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">
              سداد رسم العضوية الشهرية (15,000 د.ع) يضمن استمرار النشر الموثق والوصول لإحصائيات الأداء الكاملة.
            </p>
            <div className="rounded-xl bg-surface-container p-4 border border-outline-variant/20 flex justify-between items-center">
              <span className="font-label-lg text-on-surface">المبلغ المستحق</span>
              <span className="font-headline-sm text-primary tabular-nums">
                15,000 د.ع
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                payCreatorSubscription();
                setPayModalOpen(false);
              }}
              className="w-full py-3 rounded-xl bg-primary-container hover:bg-primary text-on-primary-container font-title-md font-bold transition-colors"
            >
              إتمام الدفع عبر بوابة مِنبر
            </button>
          </div>
        </div>
      )}

      {/* Electronic Invoice Receipt Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-xl bg-surface-container-low border border-primary/30 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  فاتورة إلكترونية — مِنبر
                </h3>
                <p className="font-label-sm text-label-sm text-outline tabular-nums">
                  {selectedInvoice.id}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-2 font-body-md text-body-md">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">التاريخ</span>
                <span className="text-on-surface">{selectedInvoice.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">البيان</span>
                <span className="text-on-surface text-left">
                  {selectedInvoice.description}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">الحالة</span>
                <span className="text-primary font-semibold">
                  {selectedInvoice.status === 'paid' ? 'مدفوعة' : 'قيد الانتظار'}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-outline-variant/20 font-title-md">
                <span className="text-on-surface">المجموع</span>
                <span className="text-primary tabular-nums">
                  {selectedInvoice.amountIqd.toLocaleString('en-US')} د.ع
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const text = `منصة مِنبر | فاتورة إلكترونية\nرقم الفاتورة: ${selectedInvoice.id}\nالتاريخ: ${selectedInvoice.date}\nالبيان: ${selectedInvoice.description}\nالمبلغ: ${selectedInvoice.amountIqd.toLocaleString('en-US')} د.ع\nالحالة: ${selectedInvoice.status === 'paid' ? 'مدفوعة' : 'قيد الانتظار'}`;
                const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `minbar-invoice-${selectedInvoice.id.replace('#', '')}.txt`;
                a.click();
                URL.revokeObjectURL(url);
                setSelectedInvoice(null);
              }}
              className="w-full py-2.5 rounded-xl bg-primary-container hover:bg-primary text-on-primary-container font-title-md font-bold transition-colors flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">
                download
              </span>
              <span>تنزيل نسخة الفاتورة</span>
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
