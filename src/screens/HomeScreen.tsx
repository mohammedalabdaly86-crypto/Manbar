import React from 'react';
import { PostCard } from '../components/PostCard';
import { SafeImage } from '../components/SafeImage';
import { GOVERNORATES } from '../data/minbarData';
import { useMinbar } from '../store/MinbarContext';

export const HomeScreen: React.FC = () => {
  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    journalists,
    posts,
    navigate,
    setSelectedGovernorate,
  } = useMinbar();

  // Top 5 journalists displayed in the Home horizontal strip (matching Stitch Home)
  const featuredJournalists = journalists.filter(
    (j) => j.id !== 'tariq_alobaidi'
  );

  const filteredPosts =
    selectedCategory === 'الكل'
      ? posts
      : selectedCategory === 'الأخبار المحلية'
        ? posts.filter((p) =>
            ['بغداد', 'البصرة', 'أربيل', 'الموصل'].includes(p.governorate)
          )
        : posts.filter(
            (p) =>
              p.category === selectedCategory ||
              p.contentType === selectedCategory
          );

  return (
    <main className="max-w-3xl mx-auto pb-28">
      {/* Categories Horizontal Scroll */}
      <section aria-label="التصنيفات" className="px-margin py-space-sm">
        <div className="flex items-center gap-space-sm overflow-x-auto no-scrollbar py-space-xs">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-space-md py-space-xs rounded-full font-label-md text-label-md transition-all active:scale-95 whitespace-nowrap ${
                  active
                    ? 'bg-primary-container text-on-primary-container font-semibold'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Most Followed Journalists */}
      <section aria-label="الإعلاميون الأكثر متابعة" className="px-margin py-space-sm">
        <div className="flex items-center justify-between mb-space-sm">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            الإعلاميون الأكثر متابعة
          </h2>
          <button
            type="button"
            onClick={() => navigate('following')}
            className="font-label-md text-label-md text-primary hover:underline"
          >
            عرض الكل
          </button>
        </div>

        <div className="flex items-start gap-space-md overflow-x-auto no-scrollbar py-space-xs">
          {featuredJournalists.map((j) => (
            <button
              key={j.id}
              type="button"
              onClick={() => navigate('profile', { journalistId: j.id })}
              className="flex flex-col items-center shrink-0 w-20 text-center group"
            >
              <div className="relative p-0.5 rounded-full bg-primary-container group-hover:scale-105 transition-transform">
                <SafeImage
                  src={j.avatar}
                  alt={j.name}
                  className="w-16 h-16 rounded-full object-cover bg-surface-container"
                  fallbackIcon="person"
                />
                {j.verified && (
                  <span className="absolute -bottom-0.5 -left-0.5 bg-surface-dim rounded-full p-0.5 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-base icon-filled">
                      verified
                    </span>
                  </span>
                )}
              </div>
              <span className="mt-space-xs font-label-md text-label-md text-on-surface line-clamp-1 group-hover:text-primary transition-colors">
                {j.name}
              </span>
              <span className="font-label-sm text-label-sm text-outline">
                {j.shortSpecialty}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Editorial Feed */}
      <section aria-label="المنشورات الإعلامية" className="px-margin py-space-sm space-y-space-md">
        {filteredPosts.length === 0 ? (
          <div className="bg-surface-container rounded-xl p-space-xl text-center border border-outline-variant/25 space-y-3">
            <span className="material-symbols-outlined text-4xl text-primary">
              article
            </span>
            <p className="font-title-md text-title-md text-on-surface">
              لا توجد منشورات في تصنيف «{selectedCategory}» حالياً
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('الكل')}
              className="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-label-md text-label-md font-bold"
            >
              عرض جميع المنشورات
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </section>

      {/* Local Content by Governorate */}
      <section aria-label="المحتوى المحلي حسب المحافظة" className="px-margin py-space-md">
        <div className="flex items-center justify-between mb-space-sm">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            المحتوى المحلي حسب المحافظة
          </h2>
          <span className="font-label-sm text-label-sm text-primary">
            تغطية ميدانية
          </span>
        </div>

        <div className="grid grid-cols-2 gap-gutter">
          {GOVERNORATES.map((gov) => (
            <button
              key={gov.id}
              type="button"
              onClick={() => {
                setSelectedGovernorate(gov.name);
                navigate('explore');
              }}
              className="group relative rounded-xl overflow-hidden bg-surface-container border border-outline-variant/30 p-space-md hover:border-primary-container/60 transition-all text-right"
            >
              <div className="flex items-center justify-between mb-space-xs">
                <span className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors">
                  {gov.name}
                </span>
                <span className="material-symbols-outlined text-primary text-lg">
                  location_on
                </span>
              </div>
              <p className="font-label-sm text-label-sm text-outline">{gov.summary}</p>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
};
