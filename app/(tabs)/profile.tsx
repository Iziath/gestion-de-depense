import React from 'react';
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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Settings, CircleHelp as HelpCircle, Trash2, Download, ChartBar as BarChart3, Calendar, Euro } from 'lucide-react-native';

export default function Profile() {
  const { expenses, getTotalExpenses, loadExpenses } = useExpenses();

  const totalExpenses = getTotalExpenses();
  const expenseCount = expenses.length;
  
  const oldestExpense = expenses.length > 0 
    ? expenses.reduce((oldest, expense) => 
        new Date(expense.date) < new Date(oldest.date) ? expense : oldest
      )
    : null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  const clearAllData = async () => {
    Alert.alert(
      'Supprimer toutes les données',
      'Cette action supprimera définitivement toutes vos dépenses. Cette action est irréversible.',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('expenses_data');
              await loadExpenses();
              Alert.alert('Succès', 'Toutes les données ont été supprimées');
            } catch (error) {
              Alert.alert('Erreur', 'Impossible de supprimer les données');
            }
          }
        }
      ]
    );
  };

  const exportData = () => {
    Alert.alert(
      'Export des données',
      'Cette fonctionnalité sera disponible dans une future version de l\'application.',
      [{ text: 'OK' }]
    );
  };

  const showHelp = () => {
    Alert.alert(
      'Aide',
      'Pour utiliser l\'application :\n\n• Utilisez l\'onglet Dashboard pour voir vos statistiques\n• Ajoutez vos dépenses via l\'onglet Ajouter\n• Consultez l\'historique dans l\'onglet Historique\n• Filtrez par catégorie pour une meilleure organisation',
      [{ text: 'Compris' }]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#2563EB" />
      
      <LinearGradient
        colors={['#3B82F6', '#2563EB']}
        style={styles.header}
      >
        <View style={styles.profileInfo}>
          <View style={styles.avatar}>
            <User size={32} color="#FFFFFF" />
          </View>
          <Text style={styles.userName}>Mon Profil</Text>
          <Text style={styles.userSubtitle}>Gestionnaire de dépenses</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Statistiques</Text>
          
          <View style={styles.statCard}>
            <BarChart3 size={24} color="#3B82F6" />
            <View style={styles.statInfo}>
              <Text style={styles.statLabel}>Total des dépenses</Text>
              <Text style={styles.statValue}>{formatCurrency(totalExpenses)}</Text>
            </View>
          </View>

          <View style={styles.statCard}>
            <Calendar size={24} color="#10B981" />
            <View style={styles.statInfo}>
              <Text style={styles.statLabel}>Nombre de dépenses</Text>
              <Text style={styles.statValue}>{expenseCount}</Text>
            </View>
          </View>

          <View style={styles.statCard}>
            <Euro size={24} color="#F59E0B" />
            <View style={styles.statInfo}>
              <Text style={styles.statLabel}>Moyenne par dépense</Text>
              <Text style={styles.statValue}>
                {formatCurrency(expenseCount > 0 ? totalExpenses / expenseCount : 0)}
              </Text>
            </View>
          </View>

          {oldestExpense && (
            <View style={styles.statCard}>
              <Calendar size={24} color="#8B5CF6" />
              <View style={styles.statInfo}>
                <Text style={styles.statLabel}>Première dépense</Text>
                <Text style={styles.statValue}>
                  {new Date(oldestExpense.date).toLocaleDateString('fr-FR')}
                </Text>
              </View>
            </View>
          )}
        </View>

        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Actions</Text>
          
          <TouchableOpacity style={styles.actionItem} onPress={exportData}>
            <Download size={24} color="#3B82F6" />
            <View style={styles.actionInfo}>
              <Text style={styles.actionTitle}>Exporter les données</Text>
              <Text style={styles.actionSubtitle}>Sauvegarder vos dépenses</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={showHelp}>
            <HelpCircle size={24} color="#10B981" />
            <View style={styles.actionInfo}>
              <Text style={styles.actionTitle}>Aide</Text>
              <Text style={styles.actionSubtitle}>Comment utiliser l'application</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={clearAllData}>
            <Trash2 size={24} color="#EF4444" />
            <View style={styles.actionInfo}>
              <Text style={[styles.actionTitle, { color: '#EF4444' }]}>
                Supprimer toutes les données
              </Text>
              <Text style={styles.actionSubtitle}>Action irréversible</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.appInfo}>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
          <Text style={styles.appDescription}>
            Application de gestion de dépenses personnelles
          </Text>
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
    alignItems: 'center',
  },
  profileInfo: {
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  userSubtitle: {
    fontSize: 16,
    color: '#DBEAFE',
  },
  content: {
    flex: 1,
    marginTop: -16,
  },
  statsSection: {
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
  statCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  statInfo: {
    marginLeft: 12,
    flex: 1,
  },
  statLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  actionsSection: {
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
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  actionInfo: {
    marginLeft: 12,
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  actionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  appInfo: {
    alignItems: 'center',
    padding: 24,
  },
  appVersion: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  appDescription: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});