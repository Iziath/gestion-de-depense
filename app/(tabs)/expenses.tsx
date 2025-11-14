import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useExpenses } from '@/hooks/useExpenses';
import { ExpenseCard } from '@/components/ExpenseCard';
import { CATEGORIES, Category } from '@/types/expense';
import { Filter, Trash2 } from 'lucide-react-native';

export default function ExpensesHistory() {
  const { expenses, deleteExpense } = useExpenses();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');

  const filteredExpenses = selectedCategory === 'all' 
    ? expenses 
    : expenses.filter(expense => expense.category === selectedCategory);

  const handleDeleteExpense = (id: string, description: string) => {
    Alert.alert(
      'Supprimer la dépense',
      `Êtes-vous sûr de vouloir supprimer "${description}" ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Supprimer', 
          style: 'destructive',
          onPress: () => deleteExpense(id)
        }
      ]
    );
  };

  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#2563EB" />
      
      <LinearGradient
        colors={['#3B82F6', '#2563EB']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Historique</Text>
        <Text style={styles.headerSubtitle}>
          {filteredExpenses.length} dépense{filteredExpenses.length > 1 ? 's' : ''} 
          • {formatCurrency(totalAmount)}
        </Text>
      </LinearGradient>

      <View style={styles.content}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContainer}
        >
          <TouchableOpacity
            style={[
              styles.filterChip,
              selectedCategory === 'all' && styles.filterChipActive
            ]}
            onPress={() => setSelectedCategory('all')}
          >
            <Filter size={16} color={selectedCategory === 'all' ? '#FFFFFF' : '#6B7280'} />
            <Text 
              style={[
                styles.filterText,
                selectedCategory === 'all' && styles.filterTextActive
              ]}
            >
              Toutes
            </Text>
          </TouchableOpacity>

          {Object.entries(CATEGORIES).map(([key, category]) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.filterChip,
                selectedCategory === key && styles.filterChipActive
              ]}
              onPress={() => setSelectedCategory(key as Category)}
            >
              <Text 
                style={[
                  styles.filterText,
                  selectedCategory === key && styles.filterTextActive
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView style={styles.expensesList} showsVerticalScrollIndicator={false}>
          {filteredExpenses.length > 0 ? (
            filteredExpenses.map(expense => (
              <View key={expense.id} style={styles.expenseWrapper}>
                <ExpenseCard 
                  expense={expense}
                  onPress={() => handleDeleteExpense(expense.id, expense.description)}
                />
              </View>
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                {selectedCategory === 'all' 
                  ? 'Aucune dépense enregistrée'
                  : `Aucune dépense dans la catégorie "${CATEGORIES[selectedCategory as Category].name}"`
                }
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    paddingTop: 16,
    paddingBottom: 24,
    paddingHorizontal: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#DBEAFE',
  },
  content: {
    flex: 1,
    marginTop: -16,
  },
  filterScroll: {
    marginBottom: 16,
  },
  filterContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  filterChipActive: {
    backgroundColor: '#2563EB',
  },
  filterText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    marginLeft: 4,
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  expensesList: {
    flex: 1,
  },
  expenseWrapper: {
    marginVertical: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
});