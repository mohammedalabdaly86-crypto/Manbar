import React, { useMemo, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { QRCodeSVG } from 'qrcode.react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [modalOpen, setModalOpen] = useState(false);
  const [guideTab, setGuideTab] = useState<'android' | 'ios' | 'apk'>(
    isIOS ? 'ios' : 'android'
  );
  const [copied, setCopied] = useState(false);

  const installUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return window.location.origin;
  }, []);

  const isInIframe = useMemo(() => {
    try {
      return typeof window !== 'undefined' && window.self !== window.top;
    } catch {
      return true;
    }
  }, []);

  if (isInstalled || Capacitor.isNativePlatform()) {
    return null;
  }

  const handlePrimaryClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setGuideTab(isIOS ? 'ios' : 'android');
    setModalOpen(true);
  };

  const handleCopyLink = () => {
    if (navigator.clipboard && installUrl) {
      navigator.clipboard.writeText(installUrl).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handlePrimaryClick}
        className={`inline-flex items-center gap-1.5 rounded-xl bg-primary-container hover:bg-primary text-on-primary-container font-label-md text-label-md font-bold transition-all active:scale-95 whitespace-nowrap shrink-0 ${
          compact ? 'px-2.5 py-1.5' : 'px-3.5 py-2'
        }`}
      >
        <span className="material-symbols-outlined text-[18px]">
          install_mobile
        </span>
        <span className={compact ? 'hidden sm:inline' : ''}>تثبيت التطبيق</span>
      </button>

      {modalOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-xl bg-surface-container-low border border-primary/35 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-outline-variant/25">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="أيقونة مِنبر"
                  className="w-12 h-12 rounded-xl border border-primary/40 object-cover shrink-0"
                />
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    تثبيت تطبيق مِنبر بالصور خطوة بخطوة
                  </h3>
                  <p className="font-label-sm text-label-sm text-primary">
                    يعمل كتطبيق مستقل على الجوال + ملف APK و Google Play
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="إغلاق"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="p-5 space-y-5 max-h-[78vh] overflow-y-auto">
              {/* Native 1-tap button if prompt is available */}
              {isInstallable && (
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await install();
                    if (ok) setModalOpen(false);
                  }}
                  className="w-full py-3 rounded-xl bg-primary-container hover:bg-primary text-on-primary-container font-title-md font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <span className="material-symbols-outlined">download</span>
                  <span>تثبيت فوري بنقرة واحدة</span>
                </button>
              )}

              {/* Platform Switcher */}
              <div className="grid grid-cols-3 bg-surface-container-lowest p-1 rounded-xl border border-outline-variant/30 gap-1">
                <button
                  type="button"
                  onClick={() => setGuideTab('android')}
                  className={`py-2 px-2 rounded-lg font-label-md text-label-md transition-all whitespace-nowrap ${
                    guideTab === 'android'
                      ? 'bg-surface-container-high text-primary font-bold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  تثبيت على أندرويد
                </button>
                <button
                  type="button"
                  onClick={() => setGuideTab('ios')}
                  className={`py-2 px-2 rounded-lg font-label-md text-label-md transition-all whitespace-nowrap ${
                    guideTab === 'ios'
                      ? 'bg-surface-container-high text-primary font-bold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  تثبيت على آيفون
                </button>
                <button
                  type="button"
                  onClick={() => setGuideTab('apk')}
                  className={`py-2 px-2 rounded-lg font-label-md text-label-md transition-all whitespace-nowrap ${
                    guideTab === 'apk'
                      ? 'bg-surface-container-high text-primary font-bold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  ملف APK والمتجر
                </button>
              </div>

              {guideTab !== 'apk' ? (
                <div className="space-y-4">
                  {/* Visual Step-by-Step Image 1 */}
                  <div className="rounded-xl overflow-hidden border border-primary/30 bg-surface-container-lowest">
                    <img
                      src="/guides/step-1.jpg"
                      alt="شرح تثبيت تطبيق مِنبر على الجوال خطوة بخطوة"
                      className="w-full h-auto object-cover"
                    />
                  </div>

                  {/* QR Code + Copy Link */}
                  {installUrl && (
                    <div className="rounded-xl bg-surface-container border border-outline-variant/25 p-4 flex flex-col sm:flex-row items-center gap-4">
                      <div className="p-2.5 rounded-xl bg-white shrink-0">
                        <QRCodeSVG
                          value={installUrl}
                          size={124}
                          bgColor="#ffffff"
                          fgColor="#11131a"
                          level="M"
                        />
                      </div>
                      <div className="flex-1 space-y-2 text-center sm:text-right w-full overflow-hidden">
                        <p className="font-title-md text-title-md text-on-surface">
                          امسح رمز QR بكاميرا جوالك
                        </p>
                        <p className="font-label-md text-label-md text-on-surface-variant">
                          أو انسخ الرابط التالي وافتحه مباشرة في متصفح جوالك:
                        </p>
                        <div className="flex items-center gap-2">
                          <div
                            dir="ltr"
                            className="flex-1 truncate rounded-lg bg-surface-container-lowest border border-outline-variant/30 px-2.5 py-2 font-label-sm text-label-sm text-on-surface-variant text-left"
                          >
                            {installUrl}
                          </div>
                          <button
                            type="button"
                            onClick={handleCopyLink}
                            className="shrink-0 px-3 py-2 rounded-lg bg-primary-container hover:bg-primary text-on-primary-container font-label-md text-label-md font-bold transition-colors"
                          >
                            {copied ? 'تم النسخ' : 'نسخ'}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {isInIframe && (
                    <p className="font-label-md text-label-md text-primary bg-primary-container/10 border border-primary/25 rounded-lg p-3 leading-relaxed">
                      ملاحظة: لأنك داخل نافذة المعاينة، انسخ الرابط وافتحه في متصفح جوالك مباشرة ليظهر لك زر التثبيت الفوري.
                    </p>
                  )}

                  {guideTab === 'android' ? (
                    <ol className="space-y-2 font-body-md text-body-md text-on-surface-variant list-decimal list-inside">
                      <li>
                        افتح الرابط في متصفح <strong className="text-on-surface">Google Chrome</strong> على جوالك الأندرويد.
                      </li>
                      <li>
                        اضغط على <strong className="text-primary">تثبيت التطبيق</strong> أو القائمة (⋮) ثم <strong className="text-on-surface">الإضافة إلى الشاشة الرئيسية</strong>.
                      </li>
                      <li>
                        ستظهر أيقونة <strong className="text-on-surface">مِنبر</strong> فوراً بين تطبيقاتك ويعمل بملء الشاشة.
                      </li>
                    </ol>
                  ) : (
                    <ol className="space-y-2 font-body-md text-body-md text-on-surface-variant list-decimal list-inside">
                      <li>
                        افتح الرابط في متصفح <strong className="text-on-surface">Safari</strong> على الآيفون.
                      </li>
                      <li>
                        اضغط زر <strong className="text-on-surface">المشاركة (Share)</strong> أسفل الشاشة.
                      </li>
                      <li>
                        اختر <strong className="text-primary">إضافة إلى الشاشة الرئيسية</strong> ثم اضغط إضافة.
                      </li>
                    </ol>
                  )}
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <p className="font-title-md text-title-md text-primary">
                      المرحلة الأولى: رفع المشروع إلى GitHub من أعلى الشاشة
                    </p>
                    <div className="rounded-xl overflow-hidden border border-primary/30 bg-surface-container-lowest">
                      <img
                        src="/guides/step-2.jpg"
                        alt="رفع مشروع مِنبر إلى GitHub لبناء تطبيق أندرويد تلقائياً"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                    <ol className="space-y-1.5 font-body-md text-body-md text-on-surface-variant list-decimal list-inside">
                      <li>
                        اضغط على أيقونة <strong className="text-on-surface">GitHub</strong> في الشريط العلوي لـ Google AI Studio.
                      </li>
                      <li>
                        أنشئ مستودعاً جديداً (Repository) واضغط <strong className="text-on-surface">Push / رفع</strong>.
                      </li>
                      <li>
                        سيبدأ GitHub تلقائياً بتحويل المشروع إلى ملف APK وملف AAB خلال دقيقتين.
                      </li>
                    </ol>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-outline-variant/25">
                    <p className="font-title-md text-title-md text-primary">
                      المرحلة الثانية: تنزيل ملف APK وتثبيته على الجوال
                    </p>
                    <div className="rounded-xl overflow-hidden border border-primary/30 bg-surface-container-lowest">
                      <img
                        src="/guides/step-3.jpg"
                        alt="تنزيل ملف APK وملف Google Play AAB من GitHub Actions"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                    <ol className="space-y-1.5 font-body-md text-body-md text-on-surface-variant list-decimal list-inside">
                      <li>
                        في صفحتك على GitHub اضغط على تبويب <strong className="text-on-surface">Actions</strong> من الأعلى.
                      </li>
                      <li>
                        افتح العملية التي بجانبها علامة صح خضراء، ثم انزل لقسم <strong className="text-primary">Artifacts</strong>.
                      </li>
                      <li>
                        حمّل <strong className="text-on-surface">minbar-android-apk</strong> وثبّته مباشرة على جوالك، أو حمّل <strong className="text-on-surface">minbar-play-store-aab</strong> لرفعه على متجر Google Play.
                      </li>
                    </ol>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 z-[75] flex items-center gap-2 rounded-xl bg-surface-container-highest border border-primary/40 px-3.5 py-2 font-label-md text-label-md text-primary shadow-xl">
      <span className="material-symbols-outlined text-[18px]">wifi_off</span>
      <span>وضع عدم الاتصال — يتم عرض البيانات المحفوظة</span>
    </div>
  );
};
