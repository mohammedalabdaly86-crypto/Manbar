import React from 'react';
import { useMinbar } from '../store/MinbarContext';
import { PostItem } from '../types/minbar';
import { SafeImage } from './SafeImage';

interface PostCardProps {
  post: PostItem;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const {
    toggleLikePost,
    toggleSavePost,
    setActiveCommentsPostId,
    navigate,
    showToast,
  } = useMinbar();

  const handleShare = () => {
    const shareUrl = `https://minbar.media/post/${post.id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    showToast('تم نسخ رابط المنشور للمشاركة');
  };

  const borderStyle =
    post.badge === 'breaking'
      ? 'border-primary-container/30'
      : post.badge === 'sponsored'
        ? 'border-primary-container/40'
        : 'border-outline-variant/30';

  return (
    <article
      className={`bg-surface-container rounded-xl p-space-lg border ${borderStyle} transition-colors hover:border-primary/40`}
    >
      <div className="flex items-center justify-between mb-space-sm gap-2">
        <button
          type="button"
          onClick={() => navigate('profile', { journalistId: post.authorId })}
          className="flex items-center gap-space-sm text-right group"
        >
          <SafeImage
            src={post.authorAvatar}
            alt={post.authorName}
            className="w-10 h-10 rounded-full object-cover bg-surface-container-high shrink-0"
            fallbackIcon="person"
          />
          <div>
            <div className="flex items-center gap-space-xs">
              <span className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors">
                {post.authorName}
              </span>
              {post.verified && (
                <span className="text-primary flex items-center">
                  <span className="material-symbols-outlined text-sm icon-filled">
                    verified
                  </span>
                </span>
              )}
            </div>
            <p className="font-label-sm text-label-sm text-outline">
              {post.authorRole} • {post.governorate}
              {post.timeAgo && !post.isPromoted ? ` • ${post.timeAgo}` : ''}
            </p>
          </div>
        </button>

        {post.badge === 'breaking' && (
          <span className="inline-flex items-center gap-1.5 px-space-sm py-space-xs rounded-lg bg-error-container text-on-error-container font-label-sm text-label-sm shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse" />
            {post.badgeLabel || 'خبر عاجل'}
          </span>
        )}

        {(post.badge === 'photo' ||
          post.badge === 'field_report' ||
          post.badge === 'political') && (
          <span className="px-space-sm py-space-xs rounded-lg bg-surface-container-high text-secondary font-label-sm text-label-sm shrink-0">
            {post.badgeLabel}
          </span>
        )}

        {post.badge === 'sponsored' && (
          <span className="px-space-sm py-space-xs rounded-lg bg-primary-container text-on-primary-container font-label-sm text-label-sm font-bold shrink-0">
            {post.badgeLabel || 'ممول'}
          </span>
        )}
      </div>

      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs leading-snug">
        {post.title}
      </h3>

      {post.image && (
        <div className="relative rounded-xl overflow-hidden my-space-sm">
          <SafeImage
            src={post.image}
            alt={post.title}
            className="w-full h-56 object-cover"
            fallbackText={post.title}
            fallbackIcon="photo_camera"
          />
        </div>
      )}

      <p className="font-body-md text-body-md text-on-surface-variant mb-space-md leading-relaxed">
        {post.body}
      </p>

      <div className="flex items-center justify-between pt-space-sm border-t border-outline-variant/30 text-on-surface-variant">
        <div className="flex items-center gap-space-md">
          <button
            type="button"
            onClick={() => toggleLikePost(post.id)}
            className={`flex items-center gap-1 hover:text-primary transition-colors min-h-[36px] ${
              post.liked ? 'text-primary' : ''
            }`}
          >
            <span
              className={`material-symbols-outlined text-lg ${
                post.liked ? 'icon-filled' : ''
              }`}
            >
              favorite
            </span>
            <span className="font-label-md text-label-md tabular-nums">
              {post.likesFormatted}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveCommentsPostId(post.id)}
            className="flex items-center gap-1 hover:text-primary transition-colors min-h-[36px]"
          >
            <span className="material-symbols-outlined text-lg">chat_bubble</span>
            <span className="font-label-md text-label-md tabular-nums">
              {post.commentsCount}
            </span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="مشاركة"
            className="flex items-center gap-1 hover:text-primary transition-colors min-h-[36px]"
          >
            <span className="material-symbols-outlined text-lg">share</span>
          </button>
        </div>

        <div className="flex items-center gap-space-md">
          <span className="flex items-center gap-1 font-label-sm text-label-sm text-outline tabular-nums">
            <span className="material-symbols-outlined text-base">visibility</span>
            {post.viewsFormatted}
          </span>
          <button
            type="button"
            onClick={() => toggleSavePost(post.id)}
            aria-label="حفظ المنشور"
            className={`hover:text-primary transition-colors min-h-[36px] flex items-center ${
              post.saved ? 'text-primary' : ''
            }`}
          >
            <span
              className={`material-symbols-outlined text-lg ${
                post.saved ? 'icon-filled' : ''
              }`}
            >
              bookmark
            </span>
          </button>
        </div>
      </div>

      {post.showPromoteCta && (
        <div className="mt-space-md pt-space-sm border-t border-outline-variant/20 flex items-center justify-between gap-2">
          <span className="font-label-sm text-label-sm text-outline">
            وسّع نطاق وصول هذا الخبر إلى جمهور أوسع
          </span>
          <button
            type="button"
            onClick={() => navigate('publish', { promotePostId: post.id })}
            className="px-space-md py-space-xs rounded-lg border border-primary-container/50 text-primary font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-all active:scale-95 whitespace-nowrap shrink-0"
          >
            روّج منشورك
          </button>
        </div>
      )}
    </article>
  );
};
