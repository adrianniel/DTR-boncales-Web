import type { Role } from '../types/account';

/** The first page after signing in. */
export const homePath = (role: Role) => (role === 'OWNER' ? '/owner' : '/my-hours');

/** The owner and the employees have separate log ins. */
export const logInPath = (role: Role) => (role === 'OWNER' ? '/log-in/admin' : '/log-in');
