
export interface AccountRecord {
  id?: string;
  type: string;
  name: string;
  description?: string;
  amount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}
export interface AccountFilter {
  type: string;
}