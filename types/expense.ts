export interface Expense {
  id: string;
  amount: number;
  description: string;
  category: Category;
  date: string;
  createdAt: string;
}

export type Category = 
  | 'food' 
  | 'transport' 
  | 'shopping' 
  | 'entertainment' 
  | 'health' 
  | 'bills' 
  | 'education' 
  | 'other';

export interface CategoryInfo {
  name: string;
  icon: string;
  color: string;
}

export const CATEGORIES: Record<Category, CategoryInfo> = {
  food: { name: 'Alimentation', icon: 'Utensils', color: '#EF4444' },
  transport: { name: 'Transport', icon: 'Car', color: '#3B82F6' },
  shopping: { name: 'Shopping', icon: 'ShoppingBag', color: '#8B5CF6' },
  entertainment: { name: 'Loisirs', icon: 'Gamepad2', color: '#F59E0B' },
  health: { name: 'Santé', icon: 'Heart', color: '#10B981' },
  bills: { name: 'Factures', icon: 'Receipt', color: '#6B7280' },
  education: { name: 'Éducation', icon: 'GraduationCap', color: '#EC4899' },
  other: { name: 'Autre', icon: 'MoreHorizontal', color: '#64748B' }
};