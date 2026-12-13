import React, { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useMinbar } from '../store/MinbarContext';

type ProfileTab = 'posts' | 'videos' | 'reports' | 'podcasts';

export const JournalistProfileScreen: React.FC = () => {
  const {
    journalists,
    selectedJournalistId,
    posts,
    toggleFollowJournalist,
    toggleLikePost,
    setActiveCommentsPostId,
    navigate,
    showToast,
  } = useMinbar();

  const [activeTab, setActiveTab] = useState<ProfileTab>('posts');
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [messageBody, setMessageBody] = useState('');

  const journalist =
    journalists.find((j) => j.id === selectedJournalistId) || journalists[0];

  const profileUrl = `minbar.media/${journalist.handle}`;

  const journalistPosts = posts.filter((p) => p.authorId === journalist.id);
  const displayPosts =
    activeTab === 'posts'
      ? journalistPosts
      : activeTab === 'videos'
        ? journalistPosts.filter(
            (p) => p.contentType === 'فيديو' || p.contentType === 'بث مباشر'
          )
        : activeTab === 'reports'
          ? journalistPosts.filter(
              (p) => p.contentType === 'تقرير' || p.badge === 'field_report'
            )
          : journalistPosts.filter(
              (p) => p.contentType === 'بودكاست' || p.category === 'البودكاست'
            );

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`https://${profileUrl}`).catch(() => {});
    }
    showToast('تم نسخ رابط الصفحة بنجاح');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageBody.trim()) return;
    setMessageModalOpen(false);
    setMessageBody('');
    showToast(`تم إرسال رسالتك إلى ${journalist.name} بنجاح`);
  };

  return (
    <main className="max-w-5xl mx-auto md:px-margin pb-28 md:pb-12">
      {/* Quick Creator Studio Bar (when viewing own / featured profile) */}
      <div className="px-margin md:px-0 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('profile', { journalistId: journalist.id })}
            className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary-container font-label-md text-label-md font-bold"
          >
            الصفحة العامة للإعلامي
          </button>
          <button
            type="button"
            onClick={() => navigate('creator-dashboard')}
            className="px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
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

      {/* 1. Cover Photo & Profile Identity Card */}
      <section className="relative bg-surface-container-low md:rounded-xl overflow-hidden border-b md:border border-outline-variant/20">
        {/* Wide Cover Image */}
        <div className="relative w-full h-48 sm:h-64 md:h-72 overflow-hidden">
          <SafeImage
            src={journalist.coverImage}
            alt={`غلاف ${journalist.name}`}
            className="w-full h-full object-cover"
            fallbackIcon="landscape"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-surface-container-low/40 to-transparent" />
          {journalist.isElite && (
            <div className="absolute top-space-md left-space-md bg-surface-dim/80 backdrop-blur-md px-space-md py-space-xs rounded-full border border-primary/30 flex items-center gap-space-xs">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-label-sm text-label-sm text-primary">
                عضو نخبة مِنبر
              </span>
            </div>
          )}
        </div>

        {/* Profile Header Content */}
        <div className="px-margin pb-space-lg -mt-14 sm:-mt-16 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            {/* Avatar & Name */}
            <div className="flex flex-col sm:flex-row sm:items-end gap-space-md">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-tr from-primary-container via-primary to-primary-fixed shrink-0 shadow-lg">
                <SafeImage
                  src={journalist.avatar}
                  alt={journalist.name}
                  className="w-full h-full object-cover rounded-full border-4 border-surface-container-low"
                  fallbackIcon="person"
                />
                {journalist.verified && (
                  <div
                    className="absolute bottom-1 left-1 bg-primary-container text-on-primary-container rounded-full p-1 border-2 border-surface-container-low flex items-center justify-center"
                    title="حساب إعلامي موثق"
                  >
                    <span className="material-symbols-outlined text-[18px] icon-filled">
                      verified
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-space-xs pt-space-xs">
                <div className="flex items-center gap-space-sm flex-wrap">
                  <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
                    {journalist.name}
                  </h1>
                  {journalist.verified && (
                    <span
                      className="material-symbols-outlined text-primary text-[22px] icon-filled"
                      title="موثق"
                    >
                      verified
                    </span>
                  )}
                </div>
                <p
                  className="font-label-lg text-label-lg text-on-surface-variant text-right"
                  dir="ltr"
                >
                  {journalist.handle}
                </p>

                {/* Specialty & Governorate */}
                <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
                  <span className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-surface-container-high text-primary font-label-md text-label-md border border-primary/25">
                    <span className="material-symbols-outlined text-[16px]">mic</span>
                    {journalist.specialty}
                  </span>
                  <span className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-surface-container text-on-surface-variant font-label-md text-label-md border border-outline-variant/30">
                    <span className="material-symbols-outlined text-[16px]">
                      location_on
                    </span>
                    {journalist.governorate}
                  </span>
                </div>
              </div>
            </div>

            {/* 4. Interaction Buttons */}
            <div className="flex flex-wrap items-center gap-space-sm pt-space-sm md:pt-0">
              <button
                type="button"
                onClick={() => toggleFollowJournalist(journalist.id)}
                className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-space-xs font-label-lg text-label-lg font-bold px-space-lg py-space-sm rounded-xl active:scale-95 transition-all duration-200 ${
                  journalist.isFollowing
                    ? 'bg-surface-container-high text-primary border border-primary/40'
                    : 'bg-primary-container hover:bg-primary text-on-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {journalist.isFollowing ? 'check' : 'person_add'}
                </span>
                <span>{journalist.isFollowing ? 'تتابعه' : 'متابعة'}</span>
              </button>

              <button
                type="button"
                onClick={() => setMessageModalOpen(true)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-space-xs bg-transparent border border-primary/40 hover:border-primary text-primary font-label-lg text-label-lg px-space-md py-space-sm rounded-xl active:scale-95 transition-all duration-200"
              >
                <span className="material-symbols-outlined text-[20px]">mail</span>
                <span>مراسلة</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                title="مشاركة الصفحة"
                className="inline-flex items-center justify-center gap-space-xs bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-lg text-label-lg px-space-md py-space-sm rounded-xl border border-outline-variant/30 active:scale-95 transition-all duration-200"
              >
                <span className="material-symbols-outlined text-[20px]">share</span>
                <span className="hidden sm:inline">مشاركة الصفحة</span>
              </button>
            </div>
          </div>

          {/* 2. Professional Bio, External Links & Shareable URL */}
          <div className="mt-space-lg grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
            <div className="lg:col-span-8 space-y-space-md">
              <p className="font-body-md text-body-md text-on-surface/90 leading-relaxed">
                {journalist.bio}
              </p>

              <div className="flex flex-wrap items-center gap-space-sm">
                <button
                  type="button"
                  onClick={() => showToast('تم فتح الموقع الرسمي للإعلامي')}
                  className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-primary font-label-md text-label-md border border-outline-variant/20 transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    language
                  </span>
                  الموقع الرسمي
                </button>
                <button
                  type="button"
                  onClick={() => showToast('تم فتح قناة يوتيوب الإعلامية')}
                  className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-primary font-label-md text-label-md border border-outline-variant/20 transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    play_circle
                  </span>
                  يوتيوب
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('podcasts')}
                  className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-primary font-label-md text-label-md border border-outline-variant/20 transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    podcasts
                  </span>
                  أبل بودكاست
                </button>
              </div>
            </div>

            {/* Shareable Profile Link Box */}
            <div className="lg:col-span-4 bg-surface-container rounded-xl p-space-md border border-outline-variant/25 flex items-center justify-between gap-space-sm">
              <div className="overflow-hidden">
                <span className="block font-label-sm text-label-sm text-on-surface-variant">
                  رابط الصفحة القابل للمشاركة
                </span>
                <span
                  className="block font-label-md text-label-md text-primary truncate text-right"
                  dir="ltr"
                >
                  {profileUrl}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyLink}
                title="نسخ الرابط"
                className="shrink-0 p-space-sm rounded-lg bg-surface-container-high hover:bg-primary-container hover:text-on-primary text-on-surface transition-colors active:scale-95"
              >
                <span className="material-symbols-outlined text-[18px]">
                  content_copy
                </span>
              </button>
            </div>
          </div>

          {/* 3. Stats Bar */}
          <div className="mt-space-lg grid grid-cols-3 gap-space-sm sm:gap-space-md bg-surface-container/60 rounded-xl p-space-md border border-outline-variant/20">
            <div className="text-center sm:text-right sm:px-space-md border-l border-outline-variant/20">
              <span className="block font-headline-sm text-headline-sm sm:font-headline-md sm:text-headline-md text-on-surface tabular-nums">
                {journalist.followersFormatted}
              </span>
              <span className="font-label-md text-label-md text-on-surface-variant">
                متابع
              </span>
            </div>
            <div className="text-center sm:text-right sm:px-space-md border-l border-outline-variant/20">
              <span className="block font-headline-sm text-headline-sm sm:font-headline-md sm:text-headline-md text-on-surface tabular-nums">
                {journalist.postsCount}
              </span>
              <span className="font-label-md text-label-md text-on-surface-variant">
                منشور وتقرير
              </span>
            </div>
            <div className="text-center sm:text-right sm:px-space-md">
              <span className="block font-headline-sm text-headline-sm sm:font-headline-md sm:text-headline-md text-primary tabular-nums">
                {journalist.viewsFormatted}
              </span>
              <span className="font-label-md text-label-md text-on-surface-variant">
                إجمالي المشاهدات
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Content Tabs */}
      <section className="mt-space-lg px-margin md:px-0">
        <div
          className="flex items-center gap-space-sm overflow-x-auto no-scrollbar border-b border-outline-variant/20 pb-space-sm"
          role="tablist"
        >
          {(
            [
              { id: 'posts', label: 'المنشورات' },
              { id: 'videos', label: 'الفيديوهات' },
              { id: 'reports', label: 'التقارير' },
              { id: 'podcasts', label: 'البودكاست' },
            ] as { id: ProfileTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-space-lg py-space-sm rounded-xl font-label-lg text-label-lg whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-primary-container text-on-primary font-bold'
                  : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Feed Grid (Bento / Editorial Cards) */}
        {displayPosts.length === 0 ? (
          <div className="mt-space-lg rounded-xl bg-surface-container-low border border-outline-variant/25 p-space-xl text-center space-y-3">
            <span className="material-symbols-outlined text-4xl text-primary">
              feed
            </span>
            <p className="font-title-md text-title-md text-on-surface">
              لا توجد مواد منشورة في هذا التبويب حالياً
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('posts')}
              className="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-label-md font-bold"
            >
              عرض جميع المنشورات
            </button>
          </div>
        ) : (
          <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            {displayPosts.map((post) => (
              <article
                key={post.id}
                className="bg-surface-container-low rounded-xl border border-outline-variant/25 overflow-hidden flex flex-col justify-between hover:border-primary/40 transition-colors"
              >
                <div>
                  {post.image && (
                    <div className="relative h-52 w-full overflow-hidden">
                      <SafeImage
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                        fallbackIcon="photo_camera"
                      />
                      <span className="absolute top-space-md right-space-md bg-surface-dim/85 backdrop-blur-md text-primary font-label-sm text-label-sm px-space-sm py-space-xs rounded-lg border border-primary/30">
                        {post.badgeLabel || post.contentType}
                      </span>
                    </div>
                  )}

                  <div className="p-space-lg space-y-space-sm">
                    <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                      <span>{post.timeAgo}</span>
                      <span className="flex items-center gap-space-xs tabular-nums">
                        <span className="material-symbols-outlined text-[16px]">
                          visibility
                        </span>
                        {post.viewsFormatted}
                      </span>
                    </div>

                    <h2 className="font-headline-sm text-headline-sm text-on-surface leading-snug">
                      {post.title}
                    </h2>

                    <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3">
                      {post.body}
                    </p>
                  </div>
                </div>

                <div className="px-space-lg pb-space-lg pt-space-sm border-t border-outline-variant/15 flex items-center justify-between gap-space-sm">
                  <div className="flex items-center gap-space-md text-on-surface-variant">
                    <button
                      type="button"
                      onClick={() => toggleLikePost(post.id)}
                      className={`flex items-center gap-space-xs hover:text-primary transition-colors font-label-md text-label-md tabular-nums ${
                        post.liked ? 'text-primary' : ''
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[18px] ${
                          post.liked ? 'icon-filled' : ''
                        }`}
                      >
                        favorite
                      </span>
                      {post.likesFormatted}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCommentsPostId(post.id)}
                      className="flex items-center gap-space-xs hover:text-primary transition-colors font-label-md text-label-md tabular-nums"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        chat_bubble
                      </span>
                      {post.commentsCount}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('publish', { promotePostId: post.id })}
                    className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-primary-container/15 hover:bg-primary-container text-primary hover:text-on-primary border border-primary/40 font-label-md text-label-md transition-all active:scale-95"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      campaign
                    </span>
                    روّج منشورك
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Direct Message Modal */}
      {messageModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSendMessage}
            className="w-full max-w-md rounded-xl bg-surface-container-low border border-primary/30 p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                مراسلة {journalist.name}
              </h3>
              <button
                type="button"
                onClick={() => setMessageModalOpen(false)}
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <textarea
              rows={4}
              value={messageBody}
              onChange={(e) => setMessageBody(e.target.value)}
              placeholder="اكتب رسالتك الصحفية أو طلب التصريح هنا..."
              className="w-full bg-surface-container border border-outline-variant/40 rounded-lg p-3 text-on-surface font-body-md focus:outline-none focus:border-primary resize-none"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-primary-container text-on-primary font-title-md font-bold hover:bg-primary transition-colors"
            >
              إرسال الرسالة
            </button>
          </form>
        </div>
      )}
    </main>
  );
};
