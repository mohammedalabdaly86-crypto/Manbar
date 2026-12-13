import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_CATEGORIES,
  INITIAL_ACTIVE_CAMPAIGNS,
  INITIAL_AUDIT_LOGS,
  INITIAL_CAMPAIGN_REVIEWS,
  INITIAL_INVOICES,
  INITIAL_JOURNALISTS,
  INITIAL_MODERATORS,
  INITIAL_NOTIFICATIONS,
  INITIAL_POSTS,
  INITIAL_REPORTED_POSTS,
  INITIAL_VERIFICATION_REQUESTS,
} from '../data/minbarData';
import {
  AccountType,
  ActiveCampaign,
  AdminAuditEntry,
  CampaignReviewItem,
  InvoiceItem,
  JournalistProfile,
  ModeratorItem,
  NotificationItem,
  PostItem,
  ReportedPostItem,
  ScreenId,
  UserSession,
  VerificationRequest,
} from '../types/minbar';

interface NewPostPayload {
  contentType: string;
  title: string;
  body: string;
  category: string;
  privacy: 'public' | 'followers';
  image?: string;
  scheduled?: boolean;
  scheduleDate?: string;
  scheduleTime?: string;
  promote?: {
    budgetIqd: number;
    durationDays: number;
    objective: string;
    governorate: string;
  };
}

interface MinbarContextValue {
  screen: ScreenId;
  navigate: (screen: ScreenId, options?: { journalistId?: string; promotePostId?: string }) => void;
  selectedJournalistId: string;
  setSelectedJournalistId: (id: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedGovernorate: string | null;
  setSelectedGovernorate: (gov: string | null) => void;
  promoteDraftPostId: string | null;
  setPromoteDraftPostId: (id: string | null) => void;

  // Modals / Drawers
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  notificationsOpen: boolean;
  setNotificationsOpen: (open: boolean) => void;
  activeCommentsPostId: string | null;
  setActiveCommentsPostId: (id: string | null) => void;

  // Data
  posts: PostItem[];
  journalists: JournalistProfile[];
  categories: string[];
  notifications: NotificationItem[];
  verificationRequests: VerificationRequest[];
  reportedPosts: ReportedPostItem[];
  campaignReviews: CampaignReviewItem[];
  activeCampaigns: ActiveCampaign[];
  invoices: InvoiceItem[];
  moderators: ModeratorItem[];
  auditLogs: AdminAuditEntry[];
  session: UserSession;
  subscriptionPaid: boolean;
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // Actions
  toggleLikePost: (postId: string) => void;
  toggleSavePost: (postId: string) => void;
  addCommentToPost: (postId: string, text: string) => void;
  toggleFollowJournalist: (journalistId: string) => void;
  publishPost: (payload: NewPostPayload) => void;
  payCreatorSubscription: () => void;
  markAllNotificationsRead: () => void;
  broadcastNotification: (title: string, body: string) => void;
  handleVerificationDecision: (id: string, approved: boolean) => void;
  handleReportDecision: (id: string, deleted: boolean) => void;
  handleCampaignReviewDecision: (id: string, approved: boolean) => void;
  toggleModeratorStatus: (id: string) => void;
  addCategory: (name: string) => void;
  loginOrRegister: (data: {
    accountType: AccountType;
    fullName: string;
    mediaName: string;
    handle: string;
    phone: string;
    email?: string;
  }) => void;
  logoutToGuest: () => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'minbar_platform_state_v1';

const DEFAULT_SESSION: UserSession = {
  isAuthenticated: true,
  accountType: 'journalist',
  fullName: 'طارق العبيدي',
  mediaName: 'د. طارق العزاوي',
  handle: '@tariq_alobaidi',
  phone: '7701234567',
  email: 'tariq@minbar.iq',
};

const MinbarContext = createContext<MinbarContextValue | null>(null);

export const MinbarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const loadSaved = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore parse errors
    }
    return null;
  };

  const saved = loadSaved();

  const [screen, setScreen] = useState<ScreenId>(saved?.screen || 'home');
  const [selectedJournalistId, setSelectedJournalistId] = useState<string>(
    saved?.selectedJournalistId || 'tariq_alobaidi'
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');
  const [selectedGovernorate, setSelectedGovernorate] = useState<string | null>(null);
  const [promoteDraftPostId, setPromoteDraftPostId] = useState<string | null>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [activeCommentsPostId, setActiveCommentsPostId] = useState<string | null>(null);

  const [posts, setPosts] = useState<PostItem[]>(saved?.posts || INITIAL_POSTS);
  const [journalists, setJournalists] = useState<JournalistProfile[]>(
    saved?.journalists || INITIAL_JOURNALISTS
  );
  const [categories, setCategories] = useState<string[]>(saved?.categories || DEFAULT_CATEGORIES);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    saved?.notifications || INITIAL_NOTIFICATIONS
  );
  const [verificationRequests, setVerificationRequests] = useState<VerificationRequest[]>(
    saved?.verificationRequests || INITIAL_VERIFICATION_REQUESTS
  );
  const [reportedPosts, setReportedPosts] = useState<ReportedPostItem[]>(
    saved?.reportedPosts || INITIAL_REPORTED_POSTS
  );
  const [campaignReviews, setCampaignReviews] = useState<CampaignReviewItem[]>(
    saved?.campaignReviews || INITIAL_CAMPAIGN_REVIEWS
  );
  const [activeCampaigns, setActiveCampaigns] = useState<ActiveCampaign[]>(
    saved?.activeCampaigns || INITIAL_ACTIVE_CAMPAIGNS
  );
  const [invoices, setInvoices] = useState<InvoiceItem[]>(saved?.invoices || INITIAL_INVOICES);
  const [moderators, setModerators] = useState<ModeratorItem[]>(
    saved?.moderators || INITIAL_MODERATORS
  );
  const [auditLogs, setAuditLogs] = useState<AdminAuditEntry[]>(
    saved?.auditLogs || INITIAL_AUDIT_LOGS
  );
  const [session, setSession] = useState<UserSession>(saved?.session || DEFAULT_SESSION);
  const [subscriptionPaid, setSubscriptionPaid] = useState<boolean>(
    saved?.subscriptionPaid || false
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          screen,
          selectedJournalistId,
          posts,
          journalists,
          categories,
          notifications,
          verificationRequests,
          reportedPosts,
          campaignReviews,
          activeCampaigns,
          invoices,
          moderators,
          auditLogs,
          session,
          subscriptionPaid,
        })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [
    screen,
    selectedJournalistId,
    posts,
    journalists,
    categories,
    notifications,
    verificationRequests,
    reportedPosts,
    campaignReviews,
    activeCampaigns,
    invoices,
    moderators,
    auditLogs,
    session,
    subscriptionPaid,
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const navigate = (
    targetScreen: ScreenId,
    options?: { journalistId?: string; promotePostId?: string }
  ) => {
    if (options?.journalistId) {
      setSelectedJournalistId(options.journalistId);
    }
    if (options?.promotePostId !== undefined) {
      setPromoteDraftPostId(options.promotePostId);
    }
    setScreen(targetScreen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLikePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const nextLiked = !post.liked;
        const nextLikes = nextLiked ? post.likes + 1 : Math.max(0, post.likes - 1);
        const formatted =
          nextLikes >= 1000
            ? `${(nextLikes / 1000).toFixed(1)} ألف`
            : String(nextLikes);
        return {
          ...post,
          liked: nextLiked,
          likes: nextLikes,
          likesFormatted: formatted,
        };
      })
    );
  };

  const toggleSavePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const nextSaved = !post.saved;
        showToast(nextSaved ? 'تم حفظ المنشور في قائمتك' : 'تمت إزالة المنشور من المحفوظات');
        return { ...post, saved: nextSaved };
      })
    );
  };

  const addCommentToPost = (postId: string, text: string) => {
    if (!text.trim()) return;
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          commentsCount: post.commentsCount + 1,
          comments: [
            {
              id: `c-${Date.now()}`,
              authorName: session.isAuthenticated ? session.mediaName : 'زائر مِنبر',
              authorHandle: session.isAuthenticated ? session.handle : '@guest_reader',
              text: text.trim(),
              timestamp: 'الآن',
            },
            ...post.comments,
          ],
        };
      })
    );
    showToast('تمت إضافة تعليقك بنجاح');
  };

  const toggleFollowJournalist = (journalistId: string) => {
    setJournalists((prev) =>
      prev.map((j) => {
        if (j.id !== journalistId) return j;
        const nextFollowing = !j.isFollowing;
        const nextCount = nextFollowing
          ? j.followersCount + 1
          : Math.max(0, j.followersCount - 1);
        const formatted =
          nextCount >= 1000 ? `${(nextCount / 1000).toFixed(1)}K` : String(nextCount);
        showToast(
          nextFollowing
            ? `تمت متابعة الإعلامي ${j.name}`
            : `تم إلغاء متابعة ${j.name}`
        );
        return {
          ...j,
          isFollowing: nextFollowing,
          followersCount: nextCount,
          followersFormatted: formatted,
        };
      })
    );
  };

  const publishPost = (payload: NewPostPayload) => {
    const newId = `post-${Date.now()}`;
    const isPromoted = Boolean(payload.promote);
    const author =
      journalists.find((j) => j.id === 'tariq_alobaidi') || journalists[0];

    const newPost: PostItem = {
      id: newId,
      authorId: author.id,
      authorName: session.isAuthenticated ? session.mediaName : author.name,
      authorHandle: session.isAuthenticated ? session.handle : author.handle,
      authorAvatar: author.avatar,
      authorRole: payload.category,
      governorate: payload.promote?.governorate || 'بغداد',
      timeAgo: payload.scheduled
        ? `مجدول (${payload.scheduleDate || 'قريباً'})`
        : isPromoted
          ? 'ممول • الآن'
          : 'الآن',
      verified: true,
      badge: isPromoted
        ? 'sponsored'
        : payload.contentType === 'خبر عاجل'
          ? 'breaking'
          : 'field_report',
      badgeLabel: isPromoted ? 'ممول' : payload.contentType,
      category: payload.category,
      contentType: payload.contentType,
      title: payload.title,
      body: payload.body,
      image: payload.image,
      likes: 1,
      likesFormatted: '1',
      commentsCount: 0,
      viewsFormatted: '120',
      liked: false,
      saved: false,
      isPromoted,
      showPromoteCta: !isPromoted,
      comments: [],
    };

    setPosts((prev) => [newPost, ...prev]);

    if (payload.promote) {
      const { budgetIqd, durationDays, objective, governorate } = payload.promote;
      setActiveCampaigns((prev) => [
        {
          id: `ac-${Date.now()}`,
          categoryLabel: `ترويج ${payload.contentType}`,
          title: payload.title,
          views: 0,
          reach: 0,
          remainingBudgetIqd: budgetIqd,
          totalBudgetIqd: budgetIqd,
          consumedPercent: 5,
          status: 'active',
        },
        ...prev,
      ]);

      setCampaignReviews((prev) => [
        {
          id: `cr-${Date.now()}`,
          title: `حملة: ${payload.title}`,
          budgetIqd,
          durationDays,
          objective,
          governorate,
          status: 'pending',
        },
        ...prev,
      ]);

      setInvoices((prev) => [
        {
          id: `#MNB-2025-${Math.floor(100 + Math.random() * 899)}`,
          date: 'اليوم',
          description: `تمويل حملة ترويجية — ${payload.title.slice(0, 28)}`,
          amountIqd: budgetIqd,
          status: 'paid',
        },
        ...prev,
      ]);
    }
  };

  const payCreatorSubscription = () => {
    setSubscriptionPaid(true);
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === '#MNB-2025-041' ? { ...inv, status: 'paid' } : inv
      )
    );
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        action: 'سداد فاتورة العضوية الإعلامية الشهرية (15,000 د.ع)',
        actor: session.mediaName,
        timestamp: 'الآن',
      },
      ...prev,
    ]);
    showToast('تم دفع اشتراك العضوية الإعلامية بنجاح وتوثيق الفاتورة');
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const broadcastNotification = (title: string, body: string) => {
    if (!title.trim() || !body.trim()) return;
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: title.trim(),
        body: body.trim(),
        time: 'الآن',
        read: false,
        type: 'broadcast',
      },
      ...prev,
    ]);
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        action: `بث إشعار عام: ${title.trim()}`,
        actor: 'المالك الرئيسي',
        timestamp: 'الآن',
      },
      ...prev,
    ]);
    showToast('تم إرسال الإشعار العام لجميع مشتركي مِنبر بنجاح');
  };

  const handleVerificationDecision = (id: string, approved: boolean) => {
    const req = verificationRequests.find((r) => r.id === id);
    setVerificationRequests((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: approved ? 'approved' : 'rejected' } : r
      )
    );
    if (req) {
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          action: `${approved ? 'قبول توثيق' : 'رفض طلب'} ${req.name}`,
          actor: 'المالك الرئيسي',
          timestamp: 'الآن',
        },
        ...prev,
      ]);
      showToast(
        approved
          ? `تم قبول توثيق ${req.name}`
          : `تم رفض طلب ${req.name}`
      );
    }
  };

  const handleReportDecision = (id: string, deleted: boolean) => {
    const rep = reportedPosts.find((r) => r.id === id);
    setReportedPosts((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: deleted ? 'deleted' : 'ignored' } : r
      )
    );
    if (rep) {
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          action: `${deleted ? 'حذف منشور مخالف' : 'تجاهل بلاغ'}: ${rep.accountHandle}`,
          actor: 'المالك الرئيسي',
          timestamp: 'الآن',
        },
        ...prev,
      ]);
      showToast(deleted ? 'تم حذف المنشور المخالف' : 'تم تجاهل البلاغ');
    }
  };

  const handleCampaignReviewDecision = (id: string, approved: boolean) => {
    const camp = campaignReviews.find((c) => c.id === id);
    setCampaignReviews((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: approved ? 'approved' : 'rejected' } : c
      )
    );
    if (camp) {
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          action: `${approved ? 'اعتماد' : 'إيقاف'} ${camp.title}`,
          actor: 'المالك الرئيسي',
          timestamp: 'الآن',
        },
        ...prev,
      ]);
      showToast(approved ? 'تم اعتماد حملة الترويج' : 'تم إيقاف الحملة');
    }
  };

  const toggleModeratorStatus = (id: string) => {
    setModerators((prev) =>
      prev.map((m) => (m.id === id ? { ...m, active: !m.active } : m))
    );
    showToast('تم تحديث حالة صلاحيات المشرف');
  };

  const addCategory = (name: string) => {
    const clean = name.trim();
    if (!clean || categories.includes(clean)) return;
    setCategories((prev) => [...prev, clean]);
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        action: `إضافة تصنيف تحريري جديد: ${clean}`,
        actor: 'المالك الرئيسي',
        timestamp: 'الآن',
      },
      ...prev,
    ]);
    showToast(`تمت إضافة تصنيف "${clean}" بنجاح`);
  };

  const loginOrRegister: MinbarContextValue['loginOrRegister'] = (data) => {
    setSession({
      isAuthenticated: true,
      accountType: data.accountType,
      fullName: data.fullName || 'علي حسين الكاظمي',
      mediaName: data.mediaName || 'علي الكاظمي',
      handle: data.handle.startsWith('@') ? data.handle : `@${data.handle || 'ali_alkadhimi'}`,
      phone: data.phone || '7701234567',
      email: data.email,
    });
    showToast(`مرحباً بك في مِنبر، ${data.mediaName || data.fullName || 'صانع المحتوى'}`);
    navigate('home');
  };

  const logoutToGuest = () => {
    setSession({
      isAuthenticated: false,
      accountType: 'user',
      fullName: 'زائر',
      mediaName: 'زائر مِنبر',
      handle: '@guest',
      phone: '',
    });
    navigate('home');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPosts(INITIAL_POSTS);
    setJournalists(INITIAL_JOURNALISTS);
    setCategories(DEFAULT_CATEGORIES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setVerificationRequests(INITIAL_VERIFICATION_REQUESTS);
    setReportedPosts(INITIAL_REPORTED_POSTS);
    setCampaignReviews(INITIAL_CAMPAIGN_REVIEWS);
    setActiveCampaigns(INITIAL_ACTIVE_CAMPAIGNS);
    setInvoices(INITIAL_INVOICES);
    setModerators(INITIAL_MODERATORS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setSubscriptionPaid(false);
    showToast('تمت استعادة البيانات الافتراضية للمنصة');
  };

  return (
    <MinbarContext.Provider
      value={{
        screen,
        navigate,
        selectedJournalistId,
        setSelectedJournalistId,
        selectedCategory,
        setSelectedCategory,
        selectedGovernorate,
        setSelectedGovernorate,
        promoteDraftPostId,
        setPromoteDraftPostId,
        searchOpen,
        setSearchOpen,
        notificationsOpen,
        setNotificationsOpen,
        activeCommentsPostId,
        setActiveCommentsPostId,
        posts,
        journalists,
        categories,
        notifications,
        verificationRequests,
        reportedPosts,
        campaignReviews,
        activeCampaigns,
        invoices,
        moderators,
        auditLogs,
        session,
        subscriptionPaid,
        toastMessage,
        showToast,
        toggleLikePost,
        toggleSavePost,
        addCommentToPost,
        toggleFollowJournalist,
        publishPost,
        payCreatorSubscription,
        markAllNotificationsRead,
        broadcastNotification,
        handleVerificationDecision,
        handleReportDecision,
        handleCampaignReviewDecision,
        toggleModeratorStatus,
        addCategory,
        loginOrRegister,
        logoutToGuest,
        resetDemoData,
      }}
    >
      {children}
    </MinbarContext.Provider>
  );
};

export const useMinbar = () => {
  const ctx = useContext(MinbarContext);
  if (!ctx) throw new Error('useMinbar must be used inside MinbarProvider');
  return ctx;
};
