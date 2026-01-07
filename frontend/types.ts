// --- Frontend UI Types ---
export interface NavItem {
  label: string;
  path: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

// --- Domain Models (Mirroring Future DB) ---

/**
 * User model
 * Corresponds to SQL 'users' table.
 * Note: 'deleted_at' is used for soft deletes.
 */
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;
  deletedAt: string | null; // Soft delete
}

/**
 * Subscription Plan
 * Corresponds to SQL 'plans' table.
 * Price is in cents.
 */
export interface Plan {
  id: string;
  name: string;
  priceCents: number; 
  interval: 'month' | 'year';
  features: string[];
}

/**
 * Subscription Status
 * Corresponds to SQL 'subscriptions' table.
 */
export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  status: 'active' | 'cancelled' | 'past_due' | 'trialing';
  startDate: string;
  endDate: string;
}