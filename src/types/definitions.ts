export const ADMIN_ROUTES = {
  DASHBOARD: {
    title: "Dashboard",
    subtitle: "Welcome back! Here's what's happening.",
    slug: "dashboard",
  },
  POSTS: {
    title: "Posts",
    subtitle: "Manage your blog posts and articles here.",
    slug: "posts",
  },

  MEDIA: {
    title: "Media Library",
    subtitle: "Manage your images, videos, and other media files.",
    slug: "media",
  },
  BUDGETS: {
    title: "Users",
    subtitle: "Manage user accounts and permissions.",
    slug: "users",
  },
  SETTINGS: {
    title: "Settings",
    subtitle: "Manage your CMS configuration.",
    slug: "settings",
  },
} as const;

type AdminSlugType = (typeof ADMIN_ROUTES)[keyof typeof ADMIN_ROUTES]["slug"];

export const buildDashboardPath = (slug: AdminSlugType) => `/admin/${slug}`;
