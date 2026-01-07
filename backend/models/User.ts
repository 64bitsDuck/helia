/**
 * USER MODEL (DTO)
 * 
 * ALIGNMENT WITH SQL SCHEMA:
 * - Table: `users`
 * - Constraints: unique(email), not_null(first_name, last_name)
 * - Logic: Soft delete handled via `deleted_at`.
 */

export interface UserDTO {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  passwordHash: string; // BINARY(32) in DB 
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null; // Null if active, Date if soft-deleted
}

// Example Helper to check if user is active (not soft deleted)
export const isUserActive = (user: UserDTO): boolean => {
  return user.deletedAt === null;
};