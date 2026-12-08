
export type UserRole = 'student' | 'admin' | 'super_admin';

export type UserStatus = 'active' | 'inactive';

export interface User {
  id: number;
  full_name: string;
  email: string;
  password_hash: string;
  role: UserRole;
  status: UserStatus;
  created_at: Date | null;
  updated_at: Date | null;
}

export interface CreateUserData {
  full_name: string;
  email: string;
  password_hash: string;
  role?: UserRole;
}
