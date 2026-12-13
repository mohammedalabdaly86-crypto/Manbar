export type ScreenId =
  | 'home'
  | 'explore'
  | 'publish'
  | 'following'
  | 'profile'
  | 'creator-dashboard'
  | 'admin-dashboard'
  | 'auth';

export type AccountType = 'user' | 'journalist' | 'creator' | 'institution';

export interface CommentItem {
  id: string;
  authorName: string;
  authorHandle: string;
  text: string;
  timestamp: string;
}

export interface PostItem {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  authorRole: string;
  governorate: string;
  timeAgo: string;
  verified: boolean;
  badge?: 'breaking' | 'photo' | 'sponsored' | 'field_report' | 'political';
  badgeLabel?: string;
  category: string;
  contentType: string;
  title: string;
  body: string;
  image?: string;
  likes: number;
  likesFormatted: string;
  commentsCount: number;
  viewsFormatted: string;
  liked?: boolean;
  saved?: boolean;
  isPromoted?: boolean;
  showPromoteCta?: boolean;
  comments: CommentItem[];
}

export interface JournalistProfile {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  coverImage: string;
  specialty: string;
  shortSpecialty: string;
  governorate: string;
  bio: string;
  followersCount: number;
  followersFormatted: string;
  postsCount: number;
  viewsFormatted: string;
  verified: boolean;
  isFollowing: boolean;
  isElite?: boolean;
  links: {
    website?: string;
    youtube?: string;
    podcast?: string;
  };
}

export interface GovernorateStat {
  id: string;
  name: string;
  summary: string;
  reportsCount: number;
}

export interface VerificationRequest {
  id: string;
  name: string;
  initial: string;
  type: string;
  details: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface ReportedPostItem {
  id: string;
  title: string;
  accountHandle: string;
  reportsCount: number;
  status: 'pending' | 'deleted' | 'ignored';
}

export interface CampaignReviewItem {
  id: string;
  title: string;
  budgetIqd: number;
  durationDays: number;
  objective: string;
  governorate: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface ActiveCampaign {
  id: string;
  categoryLabel: string;
  title: string;
  views: number;
  reach: number;
  remainingBudgetIqd: number;
  totalBudgetIqd: number;
  consumedPercent: number;
  status: 'active' | 'pending' | 'completed';
}

export interface InvoiceItem {
  id: string;
  date: string;
  description: string;
  amountIqd: number;
  status: 'pending' | 'paid';
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  type: 'info' | 'promo' | 'system' | 'broadcast';
}

export interface ModeratorItem {
  id: string;
  name: string;
  role: string;
  active: boolean;
  permissions: string[];
}

export interface AdminAuditEntry {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
}

export interface UserSession {
  isAuthenticated: boolean;
  accountType: AccountType;
  fullName: string;
  mediaName: string;
  handle: string;
  phone: string;
  email?: string;
}
