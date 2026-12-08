
export interface RegisterInput {
  full_name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthenticatedUser {
  id: number;
  full_name: string;
  email: string;
  role: 'student' | 'admin' | 'super_admin';
}
