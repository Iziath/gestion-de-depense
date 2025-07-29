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
  food: { name: 'Alimentation', icon: 'utensils', color: '#EF4444' },
  transport: { name: 'Transport', icon: 'car', color: '#3B82F6' },
  shopping: { name: 'Shopping', icon: 'shopping-bag', color: '#8B5CF6' },
  entertainment: { name: 'Loisirs', icon: 'gamepad-2', color: '#F59E0B' },
  health: { name: 'Santé', icon: 'heart', color: '#10B981' },
  bills: { name: 'Factures', icon: 'receipt', color: '#6B7280' },
  education: { name: 'Éducation', icon: 'graduation-cap', color: '#EC4899' },
  other: { name: 'Autre', icon: 'more-horizontal', color: '#64748B' }
};