export interface UserRecord {
  id?: string;
  username: string;
  email: string;
  password: string;
  role?: number;
  createdAt?: Date;
  updatedAt?: Date;
}