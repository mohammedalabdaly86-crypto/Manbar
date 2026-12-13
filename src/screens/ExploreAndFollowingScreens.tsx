import React from 'react';
import { PostCard } from '../components/PostCard';
import { SafeImage } from '../components/SafeImage';
import { GOVERNORATES } from '../data/minbarData';
import { useMinbar } from '../store/MinbarContext';

export const ExploreScreen: React.FC = () => {
  const {
    posts,
    selectedGovernorate,
    setSelectedGovernorate,
    categories,
    selectedCategory,
    setSelectedCategory,
    journalists,
    navigate,
  } = useMinbar();

  const filteredPosts = posts.filter((p) => {
    const govMatch =
      !selectedGovernorate || p.governorate === selectedGovernorate;
    const catMatch =
      selectedCategory === 'الكل' ||
      p.category === selectedCategory ||
      p.contentType === selectedCategory;
    return govMatch && catMatch;
  });

  return (
    <main className="max-w-5xl mx-auto px-margin py-space-lg pb-28 space-y-space-lg">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline-md md:font-headline-lg text-headline-md md:text-headline-lg text-on-surface">
            اكتشف التغطيات الميدانية
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            تصفح التقارير الحصرية والأخبار العاجلة حسب المحافظة والاهتمامات التحريرية.
          </p>
        </div>
        {selectedGovernorate && (
          <button
            type="button"
            onClick={() => setSelectedGovernorate(null)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high border border-primary/30 text-primary font-label-md text-label-md self-start"
          >
            <span>المحافظة: {selectedGovernorate}</span>
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        )}
      </section>

      {/* Governorates Filter Grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
        {GOVERNORATES.map((gov) => {
          const active = selectedGovernorate === gov.name;
          return (
            <button
              key={gov.id}
              type="button"
              onClick={() =>
                setSelectedGovernorate(active ? null : gov.name)
              }
              className={`rounded-xl p-space-md border text-right transition-all ${
                active
                  ? 'bg-primary-container/15 border-primary'
                  : 'bg-surface-container border-outline-variant/30 hover:border-primary/40'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-title-md text-title-md text-on-surface">
                  {gov.name}
                </span>
                <span className="material-symbols-outlined text-primary text-lg">
                  location_on
                </span>
              </div>
              <p className="font-label-sm text-label-sm text-outline">
                {gov.summary}
              </p>
            </button>
          );
        })}
      </section>

      {/* Categories Strip */}
      <div className="flex items-center gap-space-sm overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`shrink-0 px-space-md py-space-xs rounded-full font-label-md text-label-md transition-all ${
              selectedCategory === cat
                ? 'bg-primary-container text-on-primary-container font-semibold'
                : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results + Suggested Journalists */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        <div className="lg:col-span-8 space-y-space-md">
          {filteredPosts.length === 0 ? (
            <div className="rounded-xl bg-surface-container p-space-xl text-center border border-outline-variant/30 space-y-3">
              <p className="font-title-md text-title-md text-on-surface">
                لا توجد تغطيات مطابقة للفلتر المحدد حالياً
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedGovernorate(null);
                  setSelectedCategory('الكل');
                }}
                className="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-label-md text-label-md font-bold"
              >
                إعادة ضبط الفلاتر
              </button>
            </div>
          ) : (
            filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </div>

        <aside className="lg:col-span-4 rounded-xl bg-surface-container-low border border-outline-variant/25 p-space-lg space-y-space-md">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            إعلاميون موثقون في مِنبر
          </h2>
          <div className="space-y-3">
            {journalists.map((j) => (
              <button
                key={j.id}
                type="button"
                onClick={() => navigate('profile', { journalistId: j.id })}
                className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/20 text-right transition-colors"
              >
                <SafeImage
                  src={j.avatar}
                  alt={j.name}
                  className="w-11 h-11 rounded-full object-cover shrink-0"
                  fallbackIcon="person"
                />
                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center gap-1">
                    <span className="font-title-md text-title-md text-on-surface truncate">
                      {j.name}
                    </span>
                    {j.verified && (
                      <span className="material-symbols-outlined text-primary text-[15px] icon-filled">
                        verified
                      </span>
                    )}
                  </div>
                  <p className="font-label-sm text-label-sm text-outline truncate">
                    {j.shortSpecialty} • {j.followersFormatted} متابع
                  </p>
                </div>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
};

export const FollowingScreen: React.FC = () => {
  const { journalists, posts, toggleFollowJournalist, navigate } = useMinbar();

  const followedIds = new Set(
    journalists.filter((j) => j.isFollowing).map((j) => j.id)
  );
  const followedPosts = posts.filter((p) => followedIds.has(p.authorId));
  const savedPosts = posts.filter((p) => p.saved);

  return (
    <main className="max-w-5xl mx-auto px-margin py-space-lg pb-28 space-y-space-lg">
      <section>
        <h1 className="font-headline-md md:font-headline-lg text-headline-md md:text-headline-lg text-on-surface">
          متابعاتي وقائمة القراءة
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant mt-1">
          آخر منشورات الإعلاميين الذين تتابعهم، مع سجل المقالات المحفوظة.
        </p>
      </section>

      {/* Journalists Directory with Follow Toggles */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {journalists.map((j) => (
          <div
            key={j.id}
            className="rounded-xl bg-surface-container-low border border-outline-variant/25 p-space-md flex items-center justify-between gap-3"
          >
            <button
              type="button"
              onClick={() => navigate('profile', { journalistId: j.id })}
              className="flex items-center gap-3 text-right overflow-hidden"
            >
              <SafeImage
                src={j.avatar}
                alt={j.name}
                className="w-12 h-12 rounded-full object-cover shrink-0 border border-primary/40"
                fallbackIcon="person"
              />
              <div className="overflow-hidden">
                <div className="flex items-center gap-1">
                  <span className="font-title-md text-title-md text-on-surface truncate">
                    {j.name}
                  </span>
                  {j.verified && (
                    <span className="material-symbols-outlined text-primary text-[15px] icon-filled">
                      verified
                    </span>
                  )}
                </div>
                <p className="font-label-sm text-label-sm text-outline truncate">
                  {j.shortSpecialty} • {j.followersFormatted} متابع
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => toggleFollowJournalist(j.id)}
              className={`shrink-0 px-3 py-1.5 rounded-lg font-label-md text-label-md transition-all ${
                j.isFollowing
                  ? 'bg-surface-container-high text-primary border border-primary/40'
                  : 'bg-primary-container text-on-primary-container font-bold'
              }`}
            >
              {j.isFollowing ? 'تتابعه' : 'متابعة'}
            </button>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        <section className="lg:col-span-8 space-y-space-md">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            أحدث منشورات من تتابعهم ({followedPosts.length})
          </h2>
          {followedPosts.length === 0 ? (
            <div className="rounded-xl bg-surface-container p-space-xl text-center border border-outline-variant/25">
              <p className="font-body-md text-body-md text-on-surface-variant">
                لم تتابع أي إعلامي بعد. اختر من القائمة أعلاه لمتابعة تغطياتهم المباشرة.
              </p>
            </div>
          ) : (
            followedPosts.map((p) => <PostCard key={p.id} post={p} />)
          )}
        </section>

        <aside className="lg:col-span-4 rounded-xl bg-surface-container-low border border-outline-variant/25 p-space-lg space-y-space-md">
          <h2 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary icon-filled">
              bookmark
            </span>
            <span>المحفوظات ({savedPosts.length})</span>
          </h2>
          {savedPosts.length === 0 ? (
            <p className="font-label-md text-label-md text-on-surface-variant">
              اضغط على أيقونة الحفظ في أي منشور لإضافته إلى قائمة القراءة اللاحقة.
            </p>
          ) : (
            <div className="space-y-3">
              {savedPosts.map((p) => (
                <div
                  key={p.id}
                  className="p-3 rounded-xl bg-surface-container border border-outline-variant/20 space-y-1"
                >
                  <p className="font-label-sm text-label-sm text-primary">
                    {p.authorName}
                  </p>
                  <p className="font-title-md text-title-md text-on-surface line-clamp-2">
                    {p.title}
                  </p>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </main>
  );
};
