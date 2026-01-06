
export type UserRole = 'admin' | 'accountant' | 'user';
export type UserStatus = 'active' | 'inactive';

export interface User {
  id: string;
  username: string;
  password?: string;
  fullName: string;
  role: UserRole;
  currentBalance: number;
  status?: UserStatus;
  deleted_at?: string | null;
}

export type TransactionType = 'revenue' | 'expense' | 'settlement' | 'adjustment';

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  description: string;
  amount: number;
  currency: 'SAR' | 'USD';
  exchangeRate: number;
  bookingNumber?: string;
  notes?: string;
  timestamp: number;
  archivedAt?: string | null;
  deleted_at?: string | null;
}

export interface ExtendedTransaction extends Transaction {
  user_name: string;
  archived_at?: string | null;
}
