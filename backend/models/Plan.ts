/**
 * PLAN MODEL (DTO)
 * 
 * ALIGNMENT WITH SQL SCHEMA:
 * - Table: `plans`
 * - Columns: id, name, price_cents, interval, features (json or related table)
 */

export interface PlanDTO {
  id: number;
  name: string;
  priceCents: number; // Stored as integer to avoid floating point errors
  interval: 'month' | 'year';
  description?: string;
}