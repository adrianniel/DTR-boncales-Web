import type { Role } from '../types/account';

/** The first page after signing in. */
export const homePath = (role: Role) => (role === 'OWNER' ? '/owner' : '/my-hours');
