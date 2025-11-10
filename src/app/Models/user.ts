export interface User {
  id?: number;
  email: string;
  profileImage?: string;
  passwordHash?: string;
  role: string;
  fullName: string;
}
