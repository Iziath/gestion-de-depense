import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useExpenses } from '@/hooks/useExpenses';
import { CategoryChart } from '@/components/CategoryChart';
import { StatsCard } from '@/components/StatsCard';

export default function Dashboard() {
  const { expenses, getTotalExpenses, getExpensesByCategory } = useExpenses();

  const totalExpenses = getTotalExpenses();
  const categoryData = getExpensesByCategory();
  const expenseCount = expenses.length;
  const averageExpense = expenseCount > 0 ? totalExpenses / expenseCount : 0;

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
        <Text style={styles.welcomeText}>Bonjour ! 👋</Text>
        <Text style={styles.headerTitle}>Votre Dashboard</Text>
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Total des dépenses</Text>
          <Text style={styles.totalAmount}>{formatCurrency(totalExpenses)}</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsContainer}>
          <StatsCard
            title="Dépenses"
            value={expenseCount.toString()}
            icon="Receipt"
            color="#3B82F6"
            subtitle="ce mois"
          />
          <StatsCard
            title="Moyenne"
            value={formatCurrency(averageExpense)}
            icon="TrendingUp"
            color="#10B981"
            subtitle="par dépense"
          />
        </View>

        <CategoryChart data={categoryData} />

        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>Dépenses récentes</Text>
          {expenses.slice(0, 3).map(expense => (
            <View key={expense.id} style={styles.recentItem}>
              <Text style={styles.recentDescription}>{expense.description}</Text>
              <Text style={styles.recentAmount}>{formatCurrency(expense.amount)}</Text>
            </View>
          ))}
          {expenses.length === 0 && (
            <Text style={styles.emptyText}>Aucune dépense enregistrée</Text>
          )}
        </View>
      </ScrollView>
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
    paddingBottom: 32,
    paddingHorizontal: 24,
  },
  welcomeText: {
    fontSize: 16,
    color: '#DBEAFE',
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 24,
  },
  totalCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
    color: '#DBEAFE',
    marginBottom: 8,
  },
  totalAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    marginTop: -16,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  recentSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    margin: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  recentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  recentDescription: {
    fontSize: 16,
    color: '#1F2937',
    flex: 1,
  },
  recentAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#EF4444',
  },
  emptyText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 20,
  },
});