
export type UserRole = 'admin' | 'trainer';

export interface User {
  id: string;
  username: string;
  password?: string; // In a real app, this would be hashed and handled server-side
  role: UserRole;
  displayName: string;
}

export interface Session {
  id: string;
  trainerId: string;
  date: string;
  course: string;
  batch: string;
  startTime: string;
  endTime: string;
  title: string;
  description: string;
  hours: number;
  rate: number;
  preparationHours: number;
  prepRate: number;
  expenses: number;
  taxRate: number;
  total: number;
  currency: string;
  status: 'pending' | 'approved';
}

export interface Payment {
  id: string;
  trainerId: string;
  amount: number;
  date: string;
  status: 'sent' | 'received';
}

export interface CalculationResult {
  baseCharge: number;
  prepCharge: number;
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
}
