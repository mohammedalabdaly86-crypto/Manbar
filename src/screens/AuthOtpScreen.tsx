import React, { useEffect, useRef, useState } from 'react';
import { useMinbar } from '../store/MinbarContext';
import { AccountType } from '../types/minbar';

export const AuthOtpScreen: React.FC = () => {
  const { loginOrRegister, logoutToGuest, showToast } = useMinbar();

  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [accountType, setAccountType] = useState<AccountType>('user');

  // Register fields
  const [fullName, setFullName] = useState('');
  const [mediaName, setMediaName] = useState('');
  const [phone, setPhone] = useState('');
  const [handle, setHandle] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Login fields
  const [loginPhone, setLoginPhone] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // OTP state
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(59);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Recovery modal
  const [recoverOpen, setRecoverOpen] = useState(false);
  const [recoverPhone, setRecoverPhone] = useState('');

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleOtpChange = (idx: number, raw: string) => {
    const val = raw.replace(/[^0-9]/g, '').slice(-1);
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    if (val && idx < 5) {
      otpRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const handleResetTimer = () => {
    setTimeLeft(59);
    showToast('تم إرسال رمز التحقق الجديد إلى هاتفك');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      showToast('يرجى إدخال الاسم الكامل ورقم الهاتف العراقي');
      return;
    }
    const code = otp.join('');
    if (code.length < 6) {
      showToast('يرجى إدخال رمز التحقق OTP المكون من 6 أرقام');
      return;
    }
    loginOrRegister({
      accountType,
      fullName: fullName.trim(),
      mediaName: mediaName.trim() || fullName.trim(),
      handle: handle.trim() || 'ali_alkadhimi',
      phone: phone.trim(),
      email: email.trim(),
    });
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginPhone.trim() || !loginPassword.trim()) {
      showToast('يرجى إدخال رقم الهاتف وكلمة المرور');
      return;
    }
    loginOrRegister({
      accountType: 'journalist',
      fullName: 'طارق العبيدي',
      mediaName: 'طارق العبيدي',
      handle: loginPhone.startsWith('@') ? loginPhone : '@tariq_alobaidi',
      phone: loginPhone.trim(),
    });
  };

  const accountCards: {
    id: AccountType;
    title: string;
    subtitle: string;
    icon: string;
  }[] = [
    {
      id: 'user',
      title: 'مستخدم عادي',
      subtitle: 'متابعة الأخبار والتفاعل',
      icon: 'person',
    },
    {
      id: 'journalist',
      title: 'إعلامي أو صحفي',
      subtitle: 'تقارير موثقة وتحليلات',
      icon: 'mic',
    },
    {
      id: 'creator',
      title: 'صانع محتوى',
      subtitle: 'بث مرئي ومقالات رأي',
      icon: 'videocam',
    },
    {
      id: 'institution',
      title: 'مؤسسة إعلامية',
      subtitle: 'حساب رسمي للوكالات',
      icon: 'apartment',
    },
  ];

  const formattedTime = timeLeft < 10 ? `00:0${timeLeft}` : `00:${timeLeft}`;

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col justify-between relative">
      {/* Ambient Luxury Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 right-1/4 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-tertiary-container/5 rounded-full blur-3xl" />
      </div>

      {/* Top Transactional Header */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-margin py-space-lg flex items-center justify-between">
        <div className="flex items-center gap-space-md">
          <div className="w-11 h-11 rounded-xl bg-surface-container-low border border-primary/30 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary icon-filled">
              campaign
            </span>
          </div>
          <div>
            <div className="flex items-center gap-space-sm">
              <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tight">
                مِنبر
              </span>
              <span className="font-label-sm text-label-sm text-primary-fixed-dim border border-primary/25 rounded-lg px-space-xs py-0.5">
                MINBAR
              </span>
            </div>
            <p className="font-label-md text-label-md text-on-surface-variant">
              صوتك يستحق أن يُسمع
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={logoutToGuest}
          className="flex items-center gap-space-xs font-label-lg text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-200 px-space-sm py-space-xs rounded-lg hover:bg-surface-container-low"
        >
          <span>تصفح كزائر مجاناً</span>
          <span className="material-symbols-outlined text-[18px]">chevron_left</span>
        </button>
      </header>

      {/* Main Auth & Onboarding Container */}
      <main className="relative z-10 w-full max-w-2xl mx-auto px-margin py-space-md flex-1 flex flex-col justify-center">
        <div className="bg-surface-container-low/90 backdrop-blur-md border border-outline-variant/40 rounded-xl p-space-lg md:p-space-xl">
          {/* Editorial Intro */}
          <div className="text-center mb-space-lg">
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-space-xs">
              انضم إلى نخبة الإعلاميين وصنّاع المحتوى
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              منصة النشر الحر والتحليلات المعمّقة للعالم العربي
            </p>
          </div>

          {/* Auth Mode Switcher */}
          <div className="grid grid-cols-2 bg-surface-container-lowest p-1 rounded-xl border border-outline-variant/30 mb-space-lg">
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`py-space-sm rounded-lg font-title-md text-title-md transition-all duration-200 ${
                mode === 'register'
                  ? 'bg-surface-container-high text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              إنشاء حساب جديد
            </button>
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-space-sm rounded-lg font-title-md text-title-md transition-all duration-200 ${
                mode === 'login'
                  ? 'bg-surface-container-high text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              تسجيل الدخول
            </button>
          </div>

          {mode === 'register' ? (
            <form className="space-y-space-lg" onSubmit={handleRegisterSubmit}>
              {/* 1. Account Type Selection */}
              <div>
                <label className="block font-label-lg text-label-lg text-on-surface mb-space-sm">
                  اختر نوع الحساب
                </label>
                <div className="grid grid-cols-2 gap-space-md">
                  {accountCards.map((card) => {
                    const selected = accountType === card.id;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setAccountType(card.id)}
                        className={`group relative text-right p-space-md rounded-xl border transition-all duration-200 ${
                          selected
                            ? 'border-primary bg-surface-container-high'
                            : 'border-outline-variant/40 bg-surface-container hover:border-primary/40'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-space-xs">
                          <span
                            className={`material-symbols-outlined transition-colors ${
                              selected
                                ? 'text-primary'
                                : 'text-on-surface-variant group-hover:text-primary'
                            }`}
                          >
                            {card.icon}
                          </span>
                          {selected && (
                            <span className="material-symbols-outlined text-primary text-[18px] icon-filled">
                              check_circle
                            </span>
                          )}
                        </div>
                        <div className="font-title-md text-title-md text-on-surface">
                          {card.title}
                        </div>
                        <div className="font-label-md text-label-md text-on-surface-variant mt-0.5">
                          {card.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Input Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                <div>
                  <label
                    className="block font-label-md text-label-md text-on-surface-variant mb-space-xs"
                    htmlFor="full-name"
                  >
                    الاسم الكامل (الحقيقي) <span className="text-primary">*</span>
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثال: علي حسين الكاظمي"
                    className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-space-md py-2.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>

                <div>
                  <label
                    className="block font-label-md text-label-md text-on-surface-variant mb-space-xs"
                    htmlFor="media-name"
                  >
                    الاسم الإعلامي الظاهر للجمهور{' '}
                    <span className="text-primary">*</span>
                  </label>
                  <input
                    id="media-name"
                    type="text"
                    value={mediaName}
                    onChange={(e) => setMediaName(e.target.value)}
                    placeholder="مثال: علي الكاظمي"
                    className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-space-md py-2.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>

                <div>
                  <label
                    className="block font-label-md text-label-md text-on-surface-variant mb-space-xs"
                    htmlFor="phone-iq"
                  >
                    رقم الهاتف العراقي <span className="text-primary">*</span>
                  </label>
                  <div
                    className="flex items-center bg-surface-container border border-outline-variant/50 rounded-lg focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors overflow-hidden"
                    dir="ltr"
                  >
                    <span className="px-space-sm py-2.5 bg-surface-container-high text-primary font-label-lg text-label-lg border-r border-outline-variant/40 select-none">
                      +964
                    </span>
                    <input
                      id="phone-iq"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="770 123 4567"
                      className="w-full bg-transparent border-0 px-space-sm py-2.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-0"
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block font-label-md text-label-md text-on-surface-variant mb-space-xs"
                    htmlFor="username"
                  >
                    اسم المستخدم الفريد <span className="text-primary">*</span>
                  </label>
                  <div
                    className="flex items-center bg-surface-container border border-outline-variant/50 rounded-lg focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors overflow-hidden"
                    dir="ltr"
                  >
                    <span className="px-space-sm py-2.5 text-outline font-label-lg text-label-lg select-none">
                      @
                    </span>
                    <input
                      id="username"
                      type="text"
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      placeholder="ali_alkadhimi"
                      className="w-full bg-transparent border-0 pr-space-sm pl-0 py-2.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-0"
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block font-label-md text-label-md text-on-surface-variant mb-space-xs"
                    htmlFor="password"
                  >
                    كلمة المرور <span className="text-primary">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-space-md py-2.5 pl-10 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    className="block font-label-md text-label-md text-on-surface-variant mb-space-xs"
                    htmlFor="email"
                  >
                    البريد الإلكتروني <span className="text-outline">(اختياري)</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@minbar.iq"
                    className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-space-md py-2.5 font-body-md text-body-md text-on-surface placeholder:text-outline text-right focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
              </div>

              {/* 3. OTP Verification Section */}
              <div className="bg-surface-container border border-primary/25 rounded-xl p-space-md md:p-space-lg space-y-space-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-primary text-[20px]">
                      verified_user
                    </span>
                    <h2 className="font-title-md text-title-md text-on-surface">
                      التحقق عبر رمز OTP
                    </h2>
                  </div>
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    أدخل الرمز المكون من 6 خانات المرسل لهاتفك
                  </span>
                </div>

                <div
                  className="flex items-center justify-center gap-space-sm sm:gap-space-md"
                  dir="ltr"
                >
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      aria-label={`الخانة ${idx + 1}`}
                      className="w-11 h-12 sm:w-12 sm:h-14 text-center bg-surface-container-low border border-outline-variant/60 rounded-lg font-headline-sm text-headline-sm text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between pt-space-xs">
                  <span className="font-label-md text-label-md text-on-surface-variant">
                    إعادة إرسال الرمز خلال{' '}
                    <span className="text-primary font-label-lg tabular-nums">
                      {formattedTime}
                    </span>
                  </span>
                  <button
                    type="button"
                    disabled={timeLeft > 0}
                    onClick={handleResetTimer}
                    className="font-label-md text-label-md text-outline disabled:cursor-not-allowed enabled:text-primary enabled:hover:underline transition-colors"
                  >
                    إعادة إرسال الرمز
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-primary-container hover:bg-primary text-on-primary font-title-md text-title-md font-bold transition-all duration-200 active:scale-[0.99] flex items-center justify-center gap-space-sm"
              >
                <span>تأكيد وإنشاء الحساب</span>
                <span className="material-symbols-outlined text-[20px]">
                  arrow_back
                </span>
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setRecoverOpen(true)}
                  className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary hover:text-primary-fixed transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    lock_reset
                  </span>
                  <span>نسيت كلمة المرور؟ استعادة برقم الهاتف</span>
                </button>
              </div>
            </form>
          ) : (
            <form className="space-y-space-lg" onSubmit={handleLoginSubmit}>
              <div className="space-y-space-md">
                <div>
                  <label
                    className="block font-label-md text-label-md text-on-surface-variant mb-space-xs"
                    htmlFor="login-phone"
                  >
                    رقم الهاتف العراقي (+964) أو اسم المستخدم
                  </label>
                  <div
                    className="flex items-center bg-surface-container border border-outline-variant/50 rounded-lg focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors overflow-hidden"
                    dir="ltr"
                  >
                    <span className="px-space-sm py-2.5 bg-surface-container-high text-primary font-label-lg text-label-lg border-r border-outline-variant/40 select-none">
                      +964
                    </span>
                    <input
                      id="login-phone"
                      type="text"
                      value={loginPhone}
                      onChange={(e) => setLoginPhone(e.target.value)}
                      placeholder="770 123 4567"
                      className="w-full bg-transparent border-0 px-space-sm py-2.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-0"
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block font-label-md text-label-md text-on-surface-variant mb-space-xs"
                    htmlFor="login-password"
                  >
                    كلمة المرور
                  </label>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showLoginPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-space-md py-2.5 pl-10 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((s) => !s)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {showLoginPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-primary-container hover:bg-primary text-on-primary font-title-md text-title-md font-bold transition-all duration-200 active:scale-[0.99] flex items-center justify-center gap-space-sm"
              >
                <span>تسجيل الدخول</span>
                <span className="material-symbols-outlined text-[20px]">login</span>
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setRecoverOpen(true)}
                  className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary hover:text-primary-fixed transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    lock_reset
                  </span>
                  <span>نسيت كلمة المرور؟ استعادة برقم الهاتف</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto px-margin py-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-sm text-center">
        <p className="font-label-md text-label-md text-outline">
          © 2025 منصة مِنبر (MINBAR). جميع الحقوق محفوظة.
        </p>
        <button
          type="button"
          onClick={logoutToGuest}
          className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary transition-colors"
        >
          تصفح كزائر مجاناً
        </button>
      </footer>

      {/* Password Recovery Modal */}
      {recoverOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-xl bg-surface-container-low border border-primary/30 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                استعادة كلمة المرور
              </h3>
              <button
                type="button"
                onClick={() => setRecoverOpen(false)}
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">
              أدخل رقم هاتفك العراقي المسجل وسنرسل رمز التحقق لاستعادة حسابك فوراً.
            </p>
            <div
              className="flex items-center bg-surface-container border border-outline-variant/50 rounded-lg overflow-hidden"
              dir="ltr"
            >
              <span className="px-3 py-2.5 bg-surface-container-high text-primary font-label-lg border-r border-outline-variant/40">
                +964
              </span>
              <input
                type="tel"
                value={recoverPhone}
                onChange={(e) => setRecoverPhone(e.target.value)}
                placeholder="770 123 4567"
                className="w-full bg-transparent border-0 px-3 py-2.5 text-on-surface focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setRecoverOpen(false);
                showToast('تم إرسال رابط ورمز استعادة كلمة المرور إلى هاتفك');
              }}
              className="w-full py-2.5 rounded-xl bg-primary-container text-on-primary font-title-md font-bold hover:bg-primary transition-colors"
            >
              إرسال رمز الاستعادة
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
