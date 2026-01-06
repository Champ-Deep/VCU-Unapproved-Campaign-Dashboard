import { User, UserRole, AuthUser } from './types';

const TOKEN_KEY = 'limitless_reach_token';
const USER_KEY = 'limitless_reach_user';

export function setAuthData(user: User, token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
}

export function getAuthData(): AuthUser | null {
  if (typeof window === 'undefined') return null;

  const token = localStorage.getItem(TOKEN_KEY);
  const userStr = localStorage.getItem(USER_KEY);

  if (!token || !userStr) return null;

  try {
    const user = JSON.parse(userStr) as User;
    return { ...user, token };
  } catch {
    return null;
  }
}

export function clearAuthData(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}

export function isAuthenticated(): boolean {
  return getAuthData() !== null;
}

export function getUserRole(): UserRole | null {
  const authData = getAuthData();
  return authData?.role ?? null;
}

// Role-based access control
export const ROLE_PERMISSIONS: Record<UserRole, {
  canAccessCommandCenter: boolean;
  canAccessDashboard: boolean;
  canCreateCampaigns: boolean;
  canEditCampaigns: boolean;
  canDeleteCampaigns: boolean;
  canQualifyLeads: boolean;
  canViewLeads: boolean;
  canExportReports: boolean;
}> = {
  admin: {
    canAccessCommandCenter: true,
    canAccessDashboard: true,
    canCreateCampaigns: true,
    canEditCampaigns: true,
    canDeleteCampaigns: true,
    canQualifyLeads: true,
    canViewLeads: true,
    canExportReports: true,
  },
  sdr: {
    canAccessCommandCenter: true,
    canAccessDashboard: false,
    canCreateCampaigns: false,
    canEditCampaigns: false,
    canDeleteCampaigns: false,
    canQualifyLeads: true,
    canViewLeads: true,
    canExportReports: false,
  },
  dashboard_viewer: {
    canAccessCommandCenter: false,
    canAccessDashboard: true,
    canCreateCampaigns: false,
    canEditCampaigns: false,
    canDeleteCampaigns: false,
    canQualifyLeads: false,
    canViewLeads: true,
    canExportReports: true,
  },
};

export function hasPermission(role: UserRole, permission: keyof typeof ROLE_PERMISSIONS.admin): boolean {
  return ROLE_PERMISSIONS[role]?.[permission] ?? false;
}

// Get default route based on user role
export function getDefaultRoute(role: UserRole): string {
  switch (role) {
    case 'admin':
      return '/enrollment/command-center';
    case 'sdr':
      return '/enrollment/command-center';
    case 'dashboard_viewer':
      return '/enrollment';
    default:
      return '/enrollment';
  }
}

// Simple JWT-like token generation (for mock purposes)
export function generateMockToken(userId: string): string {
  const payload = {
    userId,
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  };
  return btoa(JSON.stringify(payload));
}

export function validateMockToken(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token));
    return payload.exp > Date.now();
  } catch {
    return false;
  }
}
