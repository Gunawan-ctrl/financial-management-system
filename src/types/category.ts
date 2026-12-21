
export interface CategoryRecord {
  id?: string;
  type: string;
  name: string;
  description?: string;
  amount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}
export interface CategoryFilter {
  type: string;
}