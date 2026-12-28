export type Role = 'OWNER' | 'EMPLOYEE';

export interface Account {
  id: number;
  name: string;
  username: string;
  role: Role;
}
