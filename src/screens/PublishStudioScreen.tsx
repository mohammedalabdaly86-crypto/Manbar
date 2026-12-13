import React, { useEffect, useRef, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useMinbar } from '../store/MinbarContext';

const PREVIEW_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBtp3OjVvt-LLIlN1GKc-47YH2zCag3xzaRC3V3W4vyElnJz6nYd8yTIWe7Zg76fViKnUCIsMk3egdyEf6IGHRn0XDlxh3HLUgOYfYOpZOggGpu_RS26zAEO20QQWq4XeCIL2Wbxcf9Ui2ImOSwboXZqkyfLEuIi8BQHJ6SPytv9Wl5CiNzmr3YN1022eRGtZgtJJFAO4X93trm3TZW6tmLS2CsN2s2WMgEDd-MmdzI';

export const PublishStudioScreen: React.FC = () => {
  const {
    posts,
    promoteDraftPostId,
    setPromoteDraftPostId,
    publishPost,
    navigate,
    showToast,
  } = useMinbar();

  const [contentType, setContentType] = useState('خبر عاجل');
  const [title, setTitle] = useState(
    'تحولات الاقتصاد الرقمي في العراق: فرص الاستثمار في البنية التحتية لعام 2025'
  );
  const [body, setBody] = useState(
    'تشهد الساحة الاقتصادية العراقية حراكاً متسارعاً نحو تبني التقنيات المالية الحديثة وتطوير شبكات الدفع الإلكتروني، مما يفتح آفاقاً واسعة أمام رواد الأعمال والمؤسسات.'
  );
  const [category, setCategory] = useState('الاقتصاد');
  const [privacy, setPrivacy] = useState<'public' | 'followers'>('public');
  const [scheduled, setScheduled] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | undefined>(undefined);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  // Promotion controls
  const [budget, setBudget] = useState(25000);
  const [durationDays, setDurationDays] = useState<number | 'custom'>(3);
  const [customDays, setCustomDays] = useState('10');
  const [objective, setObjective] = useState('زيادة المشاهدات');
  const [targetCity, setTargetCity] = useState('بغداد');
  const [targetAge, setTargetAge] = useState('25 - 44 سنة');
  const [targetInterests, setTargetInterests] = useState(
    'الاقتصاد، التحليل السياسي، ريادة الأعمال'
  );

  // Payment modal
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'zaincash' | 'qicard' | 'visa'>(
    'zaincash'
  );

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const bodyTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Pre-fill if user clicked "روّج منشورك" on an existing post
  useEffect(() => {
    if (!promoteDraftPostId) return;
    const target = posts.find((p) => p.id === promoteDraftPostId);
    if (target) {
      setContentType(target.contentType || 'خبر عاجل');
      setTitle(target.title);
      setBody(target.body);
      setCategory(target.category || 'الاقتصاد');
      if (target.image) setUploadedImage(target.image);
    }
    setPromoteDraftPostId(null);
  }, [promoteDraftPostId, posts, setPromoteDraftPostId]);

  const contentTypes = [
    { label: 'خبر عاجل', icon: 'breaking_news' },
    { label: 'مقال', icon: 'article' },
    { label: 'فيديو', icon: 'videocam' },
    { label: 'بودكاست', icon: 'podcasts' },
    { label: 'بث مباشر', icon: 'live_tv' },
  ];

  const objectives = [
    { label: 'زيادة المشاهدات', icon: 'visibility' },
    { label: 'التفاعل', icon: 'thumb_up' },
    { label: 'المتابعين', icon: 'person_add' },
    { label: 'زيارات الصفحة', icon: 'ads_click' },
  ];

  const updateBudget = (val: number) => {
    const clamped = Math.max(5000, Math.min(500000, val));
    setBudget(clamped);
  };

  const minReach = Math.round(budget * 0.5).toLocaleString('en-US');
  const maxReach = Math.round(budget * 0.72).toLocaleString('en-US');

  const applyFormat = (wrapper: string, suffix = wrapper) => {
    const el = bodyTextareaRef.current;
    if (!el) return;
    const start = el.selectionStart || 0;
    const end = el.selectionEnd || 0;
    const selected = body.slice(start, end) || 'نص مميز';
    const next = body.slice(0, start) + wrapper + selected + suffix + body.slice(end);
    setBody(next);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setUploadedImage(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
    showToast(`تم إرفاق الملف: ${file.name}`);
  };

  const handleSaveDraft = () => {
    localStorage.setItem(
      'minbar_post_draft',
      JSON.stringify({ contentType, title, body, category, privacy })
    );
    showToast('تم حفظ المسودة بنجاح');
  };

  const handlePublishNow = () => {
    if (!title.trim() || !body.trim()) {
      showToast('يرجى كتابة عنوان ونص المنشور قبل النشر');
      return;
    }
    publishPost({
      contentType,
      title: title.trim(),
      body: body.trim(),
      category,
      privacy,
      image: uploadedImage,
      scheduled,
      scheduleDate,
      scheduleTime,
    });
    showToast('تم نشر المنشور على منصة مِنبر بنجاح!');
    navigate('home');
  };

  const handleConfirmCampaignLaunch = () => {
    if (!title.trim() || !body.trim()) {
      showToast('يرجى كتابة عنوان ونص المنشور قبل إطلاق الحملة');
      setPaymentModalOpen(false);
      return;
    }
    const resolvedDays =
      durationDays === 'custom' ? Math.max(1, Number(customDays) || 7) : durationDays;

    publishPost({
      contentType,
      title: title.trim(),
      body: body.trim(),
      category,
      privacy,
      image: uploadedImage,
      scheduled,
      scheduleDate,
      scheduleTime,
      promote: {
        budgetIqd: budget,
        durationDays: resolvedDays,
        objective,
        governorate: targetCity === 'كل العراق' ? 'بغداد' : targetCity,
      },
    });
    setPaymentModalOpen(false);
    showToast('تم إتمام الدفع وإطلاق الحملة الترويجية بنجاح!');
    navigate('creator-dashboard');
  };

  return (
    <main className="max-w-[1280px] mx-auto px-margin py-space-lg pb-28 md:pb-space-xl">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
        <div>
          <div className="flex items-center gap-space-sm mb-space-xs">
            <span className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-primary-container/20 text-primary font-label-sm text-label-sm border border-primary/30">
              <span className="material-symbols-outlined text-[14px] icon-filled">
                verified
              </span>
              <span>استوديو مِنبر الاحترافي</span>
            </span>
          </div>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
            إنشاء منشور جديد وترويجه
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
            صُغ رسالتك الإعلامية بأعلى معايير الدقة، وأطلق حملتك الترويجية للوصول إلى الجمهور المستهدف.
          </p>
        </div>

        <div className="flex items-center gap-space-sm">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="px-space-md py-space-sm rounded-xl border border-outline-variant/40 text-on-surface-variant font-label-lg text-label-lg hover:bg-surface-container-high hover:text-on-surface transition-all whitespace-nowrap"
          >
            حفظ كمسودة
          </button>
          <button
            type="button"
            onClick={handlePublishNow}
            className="px-space-lg py-space-sm rounded-xl bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-surface-bright transition-all flex items-center gap-space-xs whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]">send</span>
            <span>نشر فوري</span>
          </button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        {/* Section 1: Create New Post (7 Columns) */}
        <section className="lg:col-span-7 bg-surface-container-low rounded-xl border border-outline-variant/25 p-space-lg space-y-space-lg">
          <div className="flex items-center justify-between pb-space-md border-b border-outline-variant/20">
            <div className="flex items-center gap-space-sm">
              <span className="w-8 h-8 rounded-lg bg-primary-container/20 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  edit_document
                </span>
              </span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                1. إنشاء منشور جديد
              </h2>
            </div>
            <span className="font-label-md text-label-md text-on-surface-variant">
              الخطوة الأولى
            </span>
          </div>

          {/* Content Type Selector */}
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-space-sm">
              نوع المحتوى
            </label>
            <div className="flex flex-wrap gap-space-sm">
              {contentTypes.map((ct) => {
                const active = contentType === ct.label;
                return (
                  <button
                    key={ct.label}
                    type="button"
                    onClick={() => setContentType(ct.label)}
                    className={`flex items-center gap-space-xs px-space-md py-space-sm rounded-xl font-label-lg text-label-lg transition-all ${
                      active
                        ? 'bg-primary-container text-on-primary-container font-semibold'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface border border-outline-variant/20'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[18px] ${
                        active ? 'icon-filled' : ''
                      }`}
                    >
                      {ct.icon}
                    </span>
                    <span>{ct.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title & Body */}
          <div className="space-y-space-md">
            <div>
              <label
                className="block font-label-lg text-label-lg text-on-surface mb-space-xs"
                htmlFor="post-title"
              >
                عنوان المنشور
              </label>
              <input
                id="post-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="اكتب عنواناً صحفياً جذاباً..."
                className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-space-md py-space-sm text-on-surface font-title-md text-title-md placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-space-xs">
                <label
                  className="font-label-lg text-label-lg text-on-surface"
                  htmlFor="post-body"
                >
                  نص المنشور
                </label>
                <span className="font-label-md text-label-md text-on-surface-variant tabular-nums">
                  {body.length} / 2000 حرف
                </span>
              </div>

              <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-lg overflow-hidden focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                <div className="flex items-center gap-space-xs px-space-sm py-space-xs bg-surface-container border-b border-outline-variant/20 text-on-surface-variant">
                  <button
                    type="button"
                    title="عريض"
                    onClick={() => applyFormat('**')}
                    className="p-space-xs hover:text-primary rounded"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      format_bold
                    </span>
                  </button>
                  <button
                    type="button"
                    title="مائل"
                    onClick={() => applyFormat('_')}
                    className="p-space-xs hover:text-primary rounded"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      format_italic
                    </span>
                  </button>
                  <button
                    type="button"
                    title="اقتباس"
                    onClick={() => applyFormat('«', '»')}
                    className="p-space-xs hover:text-primary rounded"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      format_quote
                    </span>
                  </button>
                  <button
                    type="button"
                    title="رابط"
                    onClick={() => applyFormat(' [', '](https://minbar.media) ')}
                    className="p-space-xs hover:text-primary rounded"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      link
                    </span>
                  </button>
                </div>

                <textarea
                  ref={bodyTextareaRef}
                  id="post-body"
                  rows={4}
                  maxLength={2000}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="اكتب تفاصيل الخبر أو المقال هنا..."
                  className="w-full bg-transparent border-0 px-space-md py-space-sm text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-0 resize-none"
                />
              </div>
            </div>
          </div>

          {/* Media Upload */}
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-space-sm">
              رفع الوسائط (صور، فيديو، أو ملف صوتي)
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*,audio/*"
              onChange={handleFileChange}
              className="hidden"
            />
            {uploadedImage ? (
              <div className="relative rounded-xl overflow-hidden border border-primary/40">
                <img
                  src={uploadedImage}
                  alt="معاينة الوسائط المرفوعة"
                  className="w-full h-48 object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setUploadedImage(undefined);
                    setUploadedFileName(null);
                  }}
                  className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-surface-dim/85 text-error border border-error/40 font-label-sm text-label-sm"
                >
                  إزالة الصورة
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-outline-variant/50 hover:border-primary/70 rounded-xl p-space-lg bg-surface-container-lowest/60 text-center transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-full bg-surface-container mx-auto flex items-center justify-center text-primary mb-space-sm group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-[26px]">
                    cloud_upload
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-surface">
                  اسحب وأفلت الملفات هنا، أو{' '}
                  <span className="text-primary underline">تصفح جهازك</span>
                </p>
                <p className="font-label-md text-label-md text-on-surface-variant mt-space-xs">
                  {uploadedFileName
                    ? `الملف المرفق: ${uploadedFileName}`
                    : 'يدعم PNG, JPG, MP4, MP3 بحد أقصى 250 ميجابايت'}
                </p>
              </button>
            )}
          </div>

          {/* Category & Privacy */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
            <div>
              <label
                className="block font-label-lg text-label-lg text-on-surface mb-space-xs"
                htmlFor="post-category"
              >
                التصنيف
              </label>
              <select
                id="post-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-space-md py-space-sm text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="الاقتصاد">اقتصاد وأعمال</option>
                <option value="السياسة">سياسة وشؤون دولية</option>
                <option value="التكنولوجيا">تكنولوجيا وابتكار</option>
                <option value="الثقافة">ثقافة وفنون</option>
                <option value="الرياضة">رياضة</option>
              </select>
            </div>

            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-space-xs">
                الخصوصية
              </label>
              <div className="grid grid-cols-2 gap-space-xs bg-surface-container-lowest p-space-xs rounded-lg border border-outline-variant/40">
                <button
                  type="button"
                  onClick={() => setPrivacy('public')}
                  className={`py-space-xs px-space-sm rounded-lg font-label-md text-label-md flex items-center justify-center gap-space-xs transition-all ${
                    privacy === 'public'
                      ? 'bg-primary-container text-on-primary-container font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">
                    public
                  </span>
                  <span>عام</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPrivacy('followers')}
                  className={`py-space-xs px-space-sm rounded-lg font-label-md text-label-md flex items-center justify-center gap-space-xs transition-all ${
                    privacy === 'followers'
                      ? 'bg-primary-container text-on-primary-container font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">
                    group
                  </span>
                  <span>للمتابعين</span>
                </button>
              </div>
            </div>
          </div>

          {/* Schedule Post */}
          <div className="bg-surface-container rounded-xl p-space-md border border-outline-variant/25">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary">
                  schedule_send
                </span>
                <div>
                  <p className="font-title-md text-title-md text-on-surface">
                    جدولة النشر
                  </p>
                  <p className="font-label-md text-label-md text-on-surface-variant">
                    تحديد تاريخ ووقت محددين لنشر المحتوى تلقائياً
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={scheduled}
                  onChange={(e) => setScheduled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-[-20px] after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-on-surface after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container" />
              </label>
            </div>

            {scheduled && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md mt-space-md pt-space-md border-t border-outline-variant/20">
                <div>
                  <label
                    className="block font-label-md text-label-md text-on-surface-variant mb-space-xs"
                    htmlFor="schedule-date"
                  >
                    التاريخ
                  </label>
                  <input
                    id="schedule-date"
                    type="date"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-space-md py-space-sm text-on-surface font-body-md text-body-md focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div>
                  <label
                    className="block font-label-md text-label-md text-on-surface-variant mb-space-xs"
                    htmlFor="schedule-time"
                  >
                    الوقت
                  </label>
                  <input
                    id="schedule-time"
                    type="time"
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-space-md py-space-sm text-on-surface font-body-md text-body-md focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Promote Your Post (5 Columns) */}
        <section className="lg:col-span-5 bg-surface-container-low rounded-xl border border-primary/30 p-space-lg space-y-space-lg">
          <div className="flex items-center justify-between pb-space-md border-b border-outline-variant/20">
            <div className="flex items-center gap-space-sm">
              <span className="w-8 h-8 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px] icon-filled">
                  campaign
                </span>
              </span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                2. روّج منشورك
              </h2>
            </div>
            <span className="font-label-sm text-label-sm text-primary bg-primary-container/15 px-space-sm py-space-xs rounded-full border border-primary/30">
              حملة إعلانية
            </span>
          </div>

          {/* Budget in IQD */}
          <div className="bg-surface-container rounded-xl p-space-md border border-outline-variant/20 space-y-space-sm">
            <div className="flex items-center justify-between">
              <label
                className="font-label-lg text-label-lg text-on-surface"
                htmlFor="budget-slider"
              >
                الميزانية (بالدينار العراقي)
              </label>
              <div className="flex items-center gap-space-xs">
                <button
                  type="button"
                  aria-label="إنقاص الميزانية"
                  onClick={() => updateBudget(budget - 5000)}
                  className="w-7 h-7 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface flex items-center justify-center transition-all"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    remove
                  </span>
                </button>
                <span className="font-headline-sm text-headline-sm text-primary min-w-[110px] text-center tabular-nums">
                  {budget.toLocaleString('en-US')} د.ع
                </span>
                <button
                  type="button"
                  aria-label="زيادة الميزانية"
                  onClick={() => updateBudget(budget + 5000)}
                  className="w-7 h-7 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface flex items-center justify-center transition-all"
                >
                  <span className="material-symbols-outlined text-[16px]">add</span>
                </button>
              </div>
            </div>

            <input
              id="budget-slider"
              type="range"
              min={5000}
              max={500000}
              step={5000}
              value={budget}
              onChange={(e) => updateBudget(Number(e.target.value))}
              className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer minbar-range"
            />

            <div className="flex items-center justify-between font-label-md text-label-md text-on-surface-variant">
              <span>الحد الأدنى: 5,000 د.ع</span>
              <span className="text-primary tabular-nums">
                الوصول المتوقع: <strong>{minReach} - {maxReach}</strong>
              </span>
            </div>
          </div>

          {/* Campaign Duration */}
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-space-sm">
              مدة الحملة
            </label>
            <div className="flex flex-wrap gap-space-xs">
              {(
                [
                  { value: 1, label: 'يوم واحد' },
                  { value: 3, label: '3 أيام' },
                  { value: 7, label: '7 أيام' },
                  { value: 14, label: '14 يوماً' },
                  { value: 'custom', label: 'مدة مخصصة' },
                ] as const
              ).map((d) => {
                const active = durationDays === d.value;
                return (
                  <button
                    key={String(d.value)}
                    type="button"
                    onClick={() => setDurationDays(d.value)}
                    className={`px-space-md py-space-xs rounded-lg font-label-md text-label-md transition-all ${
                      active
                        ? 'bg-primary-container text-on-primary-container font-bold'
                        : 'bg-surface-container text-on-surface-variant border border-outline-variant/30 hover:text-on-surface'
                    }`}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
            {durationDays === 'custom' && (
              <div className="mt-space-sm">
                <input
                  type="number"
                  min={1}
                  max={90}
                  value={customDays}
                  onChange={(e) => setCustomDays(e.target.value)}
                  placeholder="أدخل عدد الأيام (مثال: 10)"
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-space-md py-space-xs text-on-surface font-body-md text-body-md focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
            )}
          </div>

          {/* Campaign Objective */}
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-space-sm">
              هدف الحملة
            </label>
            <div className="grid grid-cols-2 gap-space-sm">
              {objectives.map((obj) => {
                const active = objective === obj.label;
                return (
                  <button
                    key={obj.label}
                    type="button"
                    onClick={() => setObjective(obj.label)}
                    className={`p-space-sm rounded-xl text-right flex items-center gap-space-sm transition-all ${
                      active
                        ? 'bg-primary-container/15 border border-primary text-on-surface'
                        : 'bg-surface-container border border-outline-variant/25 text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        active ? 'text-primary' : ''
                      }`}
                    >
                      {obj.icon}
                    </span>
                    <span className="font-label-md text-label-md">{obj.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Audience Targeting */}
          <div className="space-y-space-sm">
            <label className="block font-label-lg text-label-lg text-on-surface">
              استهداف الجمهور
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
              <div>
                <label
                  className="block font-label-md text-label-md text-on-surface-variant mb-space-xs"
                  htmlFor="target-city"
                >
                  المحافظة / المدينة
                </label>
                <select
                  id="target-city"
                  value={targetCity}
                  onChange={(e) => setTargetCity(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-space-sm py-space-xs text-on-surface font-body-md text-body-md focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option>كل العراق</option>
                  <option>بغداد</option>
                  <option>البصرة</option>
                  <option>أربيل</option>
                  <option>النجف الأشرف</option>
                  <option>كربلاء المقدسة</option>
                  <option>نينوى (الموصل)</option>
                </select>
              </div>
              <div>
                <label
                  className="block font-label-md text-label-md text-on-surface-variant mb-space-xs"
                  htmlFor="target-age"
                >
                  الفئة العمرية
                </label>
                <select
                  id="target-age"
                  value={targetAge}
                  onChange={(e) => setTargetAge(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-space-sm py-space-xs text-on-surface font-body-md text-body-md focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option>الجميع (18 - 65+)</option>
                  <option>25 - 44 سنة</option>
                  <option>18 - 24 سنة</option>
                  <option>45+ سنة</option>
                </select>
              </div>
            </div>
            <div>
              <label
                className="block font-label-md text-label-md text-on-surface-variant mb-space-xs"
                htmlFor="target-interests"
              >
                الاهتمامات
              </label>
              <input
                id="target-interests"
                type="text"
                value={targetInterests}
                onChange={(e) => setTargetInterests(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-space-sm py-space-xs text-on-surface font-body-md text-body-md focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Mini Sponsored Post Preview */}
          <div className="pt-space-sm">
            <div className="flex items-center justify-between mb-space-xs">
              <span className="font-label-md text-label-md text-on-surface-variant">
                معاينة مصغرة للمنشور
              </span>
              <span className="font-label-sm text-label-sm text-primary">مباشر</span>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-space-md border border-primary/25 space-y-space-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <SafeImage
                    src={PREVIEW_AVATAR}
                    alt="د. طارق المنصور"
                    className="w-9 h-9 rounded-full object-cover border border-primary/40"
                    fallbackIcon="person"
                  />
                  <div>
                    <div className="flex items-center gap-space-xs">
                      <span className="font-title-md text-title-md text-on-surface">
                        د. طارق المنصور
                      </span>
                      <span className="material-symbols-outlined text-primary text-[16px] icon-filled">
                        verified
                      </span>
                    </div>
                    <div className="flex items-center gap-space-xs">
                      <span className="inline-flex items-center px-space-xs py-[1px] rounded bg-primary-container/20 text-primary font-label-sm text-label-sm border border-primary/30">
                        ممول
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        • {contentType}
                      </span>
                    </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                  more_horiz
                </span>
              </div>

              <h3 className="font-headline-sm text-headline-sm text-on-surface line-clamp-2">
                {title || 'عنوان المنشور سيظهر هنا...'}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                {body || 'نص المنشور سيظهر هنا...'}
              </p>
            </div>
          </div>

          {/* Primary Gold CTA */}
          <button
            type="button"
            onClick={() => setPaymentModalOpen(true)}
            className="w-full py-space-md px-space-lg rounded-xl bg-primary-container hover:bg-primary text-on-primary-container font-title-md text-title-md font-bold flex items-center justify-center gap-space-sm active:scale-95 transition-all duration-200"
          >
            <span className="material-symbols-outlined icon-filled">
              rocket_launch
            </span>
            <span>دفع وإطلاق الحملة إلكترونياً</span>
          </button>
        </section>
      </div>

      {/* Electronic Payment Modal */}
      {paymentModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-xl bg-surface-container-low border border-primary/40 p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                بوابة الدفع الإلكتروني — مِنبر
              </h3>
              <button
                type="button"
                onClick={() => setPaymentModalOpen(false)}
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="rounded-xl bg-surface-container p-4 border border-outline-variant/25 space-y-2">
              <div className="flex justify-between font-label-md text-on-surface-variant">
                <span>نوع الحملة</span>
                <span className="text-on-surface">{objective}</span>
              </div>
              <div className="flex justify-between font-label-md text-on-surface-variant">
                <span>النطاق الجغرافي</span>
                <span className="text-on-surface">{targetCity}</span>
              </div>
              <div className="flex justify-between font-title-md text-primary pt-2 border-t border-outline-variant/20">
                <span>المبلغ الإجمالي</span>
                <span className="tabular-nums">{budget.toLocaleString('en-US')} د.ع</span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-label-md text-label-md text-on-surface-variant">
                اختر وسيلة الدفع
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'zaincash', label: 'ZainCash' },
                    { id: 'qicard', label: 'QiCard' },
                    { id: 'visa', label: 'Visa / Master' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`py-2.5 px-2 rounded-lg border font-label-md text-label-md transition-all ${
                      paymentMethod === m.id
                        ? 'bg-primary-container/20 border-primary text-primary font-bold'
                        : 'bg-surface-container border-outline-variant/30 text-on-surface-variant'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmCampaignLaunch}
              className="w-full py-3 rounded-xl bg-primary-container hover:bg-primary text-on-primary-container font-title-md font-bold transition-colors"
            >
              تأكيد الدفع وإطلاق الحملة الآن
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
