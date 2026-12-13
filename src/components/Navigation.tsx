import React, { useState } from 'react';
import { useMinbar } from '../store/MinbarContext';
import { ScreenId } from '../types/minbar';
import { PWAInstallButton } from './PWAInstallButton';

export const TopAppBar: React.FC = () => {
  const {
    screen,
    navigate,
    notifications,
    setSearchOpen,
    setNotificationsOpen,
    session,
  } = useMinbar();
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Owner Admin Dashboard has its own dedicated Stitch TopAppBar
  if (screen === 'admin-dashboard' || screen === 'auth') {
    return null;
  }

  const navItems: { id: ScreenId; label: string; icon: string }[] = [
    { id: 'home', label: 'الرئيسية', icon: 'home' },
    { id: 'explore', label: 'اكتشف', icon: 'explore' },
    { id: 'publish', label: 'انشر', icon: 'add_circle' },
    { id: 'following', label: 'متابعاتي', icon: 'subscriptions' },
    { id: 'profile', label: 'حسابي', icon: 'person' },
  ];

  const isAccountActive =
    screen === 'profile' || screen === 'creator-dashboard';

  return (
    <header className="sticky top-0 z-50 w-full bg-surface-dim/80 backdrop-blur-md border-b border-outline-variant/15">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-margin py-space-sm gap-4">
        {/* Right side in RTL: Brand + Desktop Nav */}
        {screen === 'home' ? (
          <>
            <div className="flex items-center gap-2">
              <button
                aria-label="بحث"
                onClick={() => setSearchOpen(true)}
                className="p-space-sm rounded-xl text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200 min-h-[40px] min-w-[40px] flex items-center justify-center"
                type="button"
              >
                <span className="material-symbols-outlined">search</span>
              </button>
              <nav className="hidden lg:flex items-center gap-1 mr-2">
                {navItems.slice(0, 4).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className={`px-3 py-1.5 rounded-xl font-label-lg text-label-lg whitespace-nowrap shrink-0 transition-all duration-200 ${
                      screen === item.id
                        ? 'text-primary font-bold bg-surface-container-high'
                        : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex flex-col items-center cursor-pointer shrink-0"
            >
              <div className="flex items-baseline gap-space-xs">
                <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-extrabold tracking-tight">
                  مِنبر
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant tracking-widest">
                  MINBAR
                </span>
              </div>
              <span className="font-label-sm text-label-sm text-outline">
                صوتك يستحق أن يُسمع
              </span>
            </button>

            <div className="flex items-center gap-2 relative">
              <PWAInstallButton compact />
              <button
                aria-label="الإشعارات"
                onClick={() => setNotificationsOpen(true)}
                className="relative p-space-sm rounded-xl text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200 min-h-[40px] min-w-[40px] flex items-center justify-center"
                type="button"
              >
                <span className="material-symbols-outlined">notifications</span>
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setAccountMenuOpen((o) => !o)}
                aria-label="بوابة الحسابات واللوحات"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-on-surface font-label-md text-label-md transition-all"
              >
                <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs">
                  {session.isAuthenticated ? session.mediaName.charAt(0) : 'ز'}
                </span>
                <span className="hidden sm:inline whitespace-nowrap">بوابتي</span>
                <span className="material-symbols-outlined text-[18px] text-primary">
                  expand_more
                </span>
              </button>

              {accountMenuOpen && (
                <AccountDropdown onClose={() => setAccountMenuOpen(false)} />
              )}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-space-lg">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="flex items-center gap-space-sm shrink-0"
              >
                <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-extrabold tracking-tight">
                  مِنبر
                </span>
                <span className="hidden sm:inline-block font-label-sm text-label-sm text-on-surface-variant bg-surface-container-high px-space-sm py-space-xs rounded-lg">
                  MINBAR
                </span>
              </button>

              <nav className="hidden md:flex items-center gap-space-xs mr-space-md">
                {navItems.map((item) => {
                  const active =
                    item.id === 'profile' ? isAccountActive : screen === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        navigate(item.id, item.id === 'profile' ? { journalistId: 'tariq_alobaidi' } : undefined)
                      }
                      className={`font-label-lg text-label-lg px-space-md py-space-xs rounded-xl transition-all duration-200 flex items-center gap-space-xs whitespace-nowrap shrink-0 ${
                        active
                          ? 'text-primary font-bold bg-surface-container-high'
                          : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[20px] ${
                          active ? 'icon-filled' : ''
                        }`}
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-space-sm relative">
              <PWAInstallButton compact />
              <button
                aria-label="بحث"
                onClick={() => setSearchOpen(true)}
                className="p-space-sm rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200 min-h-[40px] min-w-[40px] flex items-center justify-center"
                type="button"
              >
                <span className="material-symbols-outlined">search</span>
              </button>
              <button
                aria-label="الإشعارات"
                onClick={() => setNotificationsOpen(true)}
                className="relative p-space-sm rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface active:scale-95 transition-all duration-200 min-h-[40px] min-w-[40px] flex items-center justify-center"
                type="button"
              >
                <span className="material-symbols-outlined">notifications</span>
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setAccountMenuOpen((o) => !o)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-on-surface font-label-md text-label-md transition-all"
              >
                <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs">
                  {session.isAuthenticated ? session.mediaName.charAt(0) : 'ز'}
                </span>
                <span className="hidden sm:inline whitespace-nowrap">التبديل</span>
                <span className="material-symbols-outlined text-[18px] text-primary">
                  expand_more
                </span>
              </button>

              {accountMenuOpen && (
                <AccountDropdown onClose={() => setAccountMenuOpen(false)} />
              )}
            </div>
          </>
        )}
      </div>
    </header>
  );
};

const AccountDropdown: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { navigate, screen, session } = useMinbar();

  const items: { id: ScreenId; label: string; sub: string; icon: string }[] = [
    {
      id: 'profile',
      label: 'الصفحة الشخصية للإعلامي',
      sub: 'طارق العبيدي • @tariq_alobaidi',
      icon: 'badge',
    },
    {
      id: 'creator-dashboard',
      label: 'لوحة تحكم الإعلامي والاشتراكات',
      sub: 'الإحصائيات، الحملات، الفواتير',
      icon: 'analytics',
    },
    {
      id: 'admin-dashboard',
      label: 'لوحة تحكم مالك المنصة',
      sub: 'المالك الرئيسي • الرقابة والإيرادات',
      icon: 'workspace_premium',
    },
    {
      id: 'auth',
      label: session.isAuthenticated ? 'تبديل الحساب / تسجيل الدخول' : 'التسجيل والدخول (OTP)',
      sub: 'التحقق عبر رقم الهاتف العراقي',
      icon: 'verified_user',
    },
  ];

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute left-0 top-12 z-50 w-72 rounded-xl bg-surface-container-low border border-primary/30 shadow-2xl p-2 space-y-1">
        <div className="px-3 py-2 border-b border-outline-variant/20">
          <p className="font-title-md text-title-md text-on-surface">
            {session.isAuthenticated ? session.mediaName : 'متصفح زائر'}
          </p>
          <p className="font-label-sm text-label-sm text-outline" dir="ltr">
            {session.handle}
          </p>
        </div>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              navigate(
                item.id,
                item.id === 'profile' ? { journalistId: 'tariq_alobaidi' } : undefined
              );
              onClose();
            }}
            className={`w-full flex items-center gap-3 p-2.5 rounded-lg text-right transition-colors ${
              screen === item.id
                ? 'bg-primary-container/20 text-primary'
                : 'hover:bg-surface-container-high text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-primary text-[20px]">
              {item.icon}
            </span>
            <div className="flex-1 overflow-hidden">
              <p className="font-label-lg text-label-lg truncate">{item.label}</p>
              <p className="font-label-sm text-label-sm text-on-surface-variant truncate">
                {item.sub}
              </p>
            </div>
          </button>
        ))}
      </div>
    </>
  );
};

export const BottomNavBar: React.FC = () => {
  const { screen, navigate } = useMinbar();

  if (screen === 'auth' || screen === 'admin-dashboard') {
    return null;
  }

  const tabs: { id: ScreenId; label: string; icon: string }[] = [
    { id: 'home', label: 'الرئيسية', icon: 'home' },
    { id: 'explore', label: 'اكتشف', icon: 'explore' },
    { id: 'publish', label: 'انشر', icon: 'add_circle' },
    { id: 'following', label: 'متابعاتي', icon: 'subscriptions' },
    { id: 'profile', label: 'حسابي', icon: 'person' },
  ];

  const isMobileAlwaysOrHome = screen === 'home' ? '' : 'md:hidden';

  return (
    <nav
      aria-label="التنقل الرئيسي"
      className={`${isMobileAlwaysOrHome} fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-space-sm py-space-xs bg-surface-dim/85 backdrop-blur-md border-t border-outline-variant/15`}
    >
      {tabs.map((tab) => {
        const active =
          tab.id === 'profile'
            ? screen === 'profile' || screen === 'creator-dashboard'
            : screen === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() =>
              navigate(
                tab.id,
                tab.id === 'profile' ? { journalistId: 'tariq_alobaidi' } : undefined
              )
            }
            className={`flex flex-col items-center justify-center rounded-xl px-space-sm py-space-xs active:scale-95 transition-all duration-200 min-w-[56px] ${
              active
                ? 'bg-primary-container text-on-primary-container'
                : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
            }`}
          >
            <span
              className={`material-symbols-outlined ${active ? 'icon-filled' : ''}`}
            >
              {tab.icon}
            </span>
            <span className="font-label-sm text-label-sm mt-0.5 whitespace-nowrap">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
