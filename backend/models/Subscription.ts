/**
 * SUBSCRIPTION MODELS (DTO)
 * 
 * ALIGNMENT WITH SQL SCHEMA:
 * - Tables: `subscriptions`, `subscription_history`
 */

export interface SubscriptionDTO {
  id: number;
  userId: number;
  planId: number;
  status: 'active' | 'cancelled' | 'past_due' | 'trialing';
  startDate: Date;
  endDate: Date;
}

/**
 * Immutable billing event log.
 * Populated via SQL Triggers in the real DB.
 */
export interface SubscriptionHistoryDTO {
  id: number;
  subscriptionId: number;
  amountCents: number;
  eventDate: Date;
  eventType: 'invoice' | 'payment' | 'cancellation';
}