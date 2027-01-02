/**
 * Short reference for an account, e.g. "3F9A2C1B".
 *
 * The manager dashboard shows this instead of anything identifying, and the
 * admin dashboard shows the same code so the two can be matched up. Safe to
 * import from client components.
 */
export function userRef(userId: string): string {
  return userId.slice(0, 8).toUpperCase();
}
