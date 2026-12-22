export interface TransactionRecord {
  id?: string;
  name: string;
  categoryId: string;
  accountId: string;
  type: string;
  amount: number;
  note?: string;
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
}