import React, { useState } from 'react';
import { GOVERNORATES } from '../data/minbarData';
import { useMinbar } from '../store/MinbarContext';
import { SafeImage } from './SafeImage';

export const SearchOverlay: React.FC = () => {
  const {
    searchOpen,
    setSearchOpen,
    posts,
    journalists,
    navigate,
    setSelectedGovernorate,
  } = useMinbar();
  const [query, setQuery] = useState('');

  if (!searchOpen) return null;

  const q = query.trim().toLowerCase();
  const matchedJournalists = journalists.filter(
    (j) =>
      j.name.toLowerCase().includes(q) ||
      j.specialty.toLowerCase().includes(q) ||
      j.governorate.toLowerCase().includes(q)
  );
  const matchedPosts = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.body.toLowerCase().includes(q) ||
      p.authorName.toLowerCase().includes(q) ||
      p.governorate.toLowerCase().includes(q)
  );

  return (
    <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-start justify-center p-4 pt-16">
      <div className="w-full max-w-2xl rounded-xl bg-surface-container-low border border-primary/30 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 p-4 border-b border-outline-variant/25">
          <span className="material-symbols-outlined text-primary">search</span>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن خبر، تقرير، إعلامي، أو محافظة..."
            className="flex-1 bg-transparent border-0 text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-0"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          <div>
            <p className="font-label-md text-label-md text-outline mb-2">المحافظات</p>
            <div className="flex flex-wrap gap-2">
              {GOVERNORATES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    setSelectedGovernorate(g.name);
                    setSearchOpen(false);
                    navigate('explore');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-on-surface font-label-md text-label-md"
                >
                  <span className="material-symbols-outlined text-primary text-[16px]">
                    location_on
                  </span>
                  <span>{g.name}</span>
                </button>
              ))}
            </div>
          </div>

          {matchedJournalists.length > 0 && (
            <div>
              <p className="font-label-md text-label-md text-outline mb-2">الإعلاميون</p>
              <div className="space-y-2">
                {matchedJournalists.slice(0, 4).map((j) => (
                  <button
                    key={j.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate('profile', { journalistId: j.id });
                    }}
                    className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-right transition-colors"
                  >
                    <SafeImage
                      src={j.avatar}
                      alt={j.name}
                      className="w-10 h-10 rounded-full object-cover shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-1">
                        <span className="font-title-md text-title-md text-on-surface">
                          {j.name}
                        </span>
                        {j.verified && (
                          <span className="material-symbols-outlined text-primary text-[15px] icon-filled">
                            verified
                          </span>
                        )}
                      </div>
                      <p className="font-label-sm text-label-sm text-outline">
                        {j.specialty} • {j.governorate}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="font-label-md text-label-md text-outline mb-2">
              المنشورات والتقارير ({matchedPosts.length})
            </p>
            {matchedPosts.length === 0 ? (
              <p className="text-center py-6 text-on-surface-variant font-body-md text-body-md">
                لا توجد نتائج مطابقة لبحثك.
              </p>
            ) : (
              <div className="space-y-2">
                {matchedPosts.slice(0, 5).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      navigate('home');
                    }}
                    className="w-full p-3 rounded-xl bg-surface-container hover:bg-surface-container-high text-right border border-outline-variant/20 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs text-outline mb-1">
                      <span>{p.authorName}</span>
                      <span>{p.governorate}</span>
                    </div>
                    <p className="font-title-md text-title-md text-on-surface line-clamp-1">
                      {p.title}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const NotificationsDrawer: React.FC = () => {
  const {
    notificationsOpen,
    setNotificationsOpen,
    notifications,
    markAllNotificationsRead,
  } = useMinbar();

  if (!notificationsOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-surface-container-low border-r border-outline-variant/30 h-full flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-outline-variant/20">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">notifications</span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              الإشعارات
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="font-label-md text-label-md text-primary hover:underline"
            >
              تحديد الكل كمقروء
            </button>
            <button
              type="button"
              onClick={() => setNotificationsOpen(false)}
              className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-xl border ${
                n.read
                  ? 'bg-surface-container border-outline-variant/20'
                  : 'bg-surface-container-high border-primary/40'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-title-md text-title-md text-on-surface">
                  {n.title}
                </span>
                <span className="font-label-sm text-label-sm text-outline">{n.time}</span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {n.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const CommentsModal: React.FC = () => {
  const {
    activeCommentsPostId,
    setActiveCommentsPostId,
    posts,
    addCommentToPost,
  } = useMinbar();
  const [commentText, setCommentText] = useState('');

  if (!activeCommentsPostId) return null;

  const post = posts.find((p) => p.id === activeCommentsPostId);
  if (!post) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addCommentToPost(post.id, commentText);
    setCommentText('');
  };

  return (
    <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-xl bg-surface-container-low border border-outline-variant/40 overflow-hidden flex flex-col max-h-[82vh]">
        <div className="flex items-center justify-between p-4 border-b border-outline-variant/20">
          <h3 className="font-headline-sm text-headline-sm text-on-surface">
            التعليقات ({post.commentsCount})
          </h3>
          <button
            type="button"
            onClick={() => setActiveCommentsPostId(null)}
            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="p-4 border-b border-outline-variant/15 bg-surface-container/40">
          <p className="font-label-md text-label-md text-primary mb-1">
            {post.authorName}
          </p>
          <p className="font-title-md text-title-md text-on-surface line-clamp-2">
            {post.title}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {post.comments.length === 0 ? (
            <p className="text-center py-8 text-on-surface-variant font-body-md text-body-md">
              لا توجد تعليقات بعد. كن أول من يشارك رأيه.
            </p>
          ) : (
            post.comments.map((c) => (
              <div
                key={c.id}
                className="p-3 rounded-xl bg-surface-container border border-outline-variant/20"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-title-md text-title-md text-on-surface">
                    {c.authorName}
                  </span>
                  <span className="font-label-sm text-label-sm text-outline">
                    {c.timestamp}
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {c.text}
                </p>
              </div>
            ))
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-4 border-t border-outline-variant/20 flex items-center gap-2 bg-surface-container"
        >
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="اكتب تعليقك الموثق هنا..."
            className="flex-1 bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-3 py-2 text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-primary-container text-on-primary-container font-label-lg text-label-lg font-bold hover:bg-primary transition-colors"
          >
            إرسال
          </button>
        </form>
      </div>
    </div>
  );
};

export const ToastBanner: React.FC = () => {
  const { toastMessage } = useMinbar();
  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[80] bg-surface-container-highest text-on-surface px-space-lg py-space-sm rounded-xl border border-primary/40 shadow-xl font-label-md text-label-md flex items-center gap-space-sm">
      <span className="material-symbols-outlined text-primary text-[18px] icon-filled">
        check_circle
      </span>
      <span>{toastMessage}</span>
    </div>
  );
};
