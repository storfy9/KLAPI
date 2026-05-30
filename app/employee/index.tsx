import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// Данные пропусков
const passes = [
  {
    id: '1',
    name: 'Офисный пропуск',
    type: 'Постоянный',
    validUntil: '31.12.2026',
    status: 'Активен',
    color: '#9B59B6',
  },
  {
    id: '2',
    name: 'Серверная',
    type: 'Временный',
    validUntil: '30.06.2026',
    status: 'Активен',
    color: '#6C3483',
  },
  {
    id: '3',
    name: 'Склад',
    type: 'Разовый',
    validUntil: '15.04.2026',
    status: 'Истекает',
    color: '#D4AC0D',
  },
];

export default function EmployeeHomeScreen() {
  const navigation = useNavigation();

  const handleActivate = (passId: string) => {
    (navigation.navigate as any)('activate', { passId });
  };

  const handleProfile = () => {
    (navigation.navigate as any)('profile');
  };

  const handleHistory = () => {
    (navigation.navigate as any)('history');
  };

  const renderPassCard = ({ item }: { item: typeof passes[0] }) => (
    <View style={[styles.card, { borderLeftColor: item.color }]}>
      <View style={styles.cardContent}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Text style={styles.cardType}>{item.type}</Text>
        <Text style={styles.cardValid}>Действителен до: {item.validUntil}</Text>
        <View style={[styles.statusBadge, { backgroundColor: item.color + '20' }]}>
          <Text style={[styles.statusText, { color: item.color }]}>{item.status}</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.activateButton}
        onPress={() => handleActivate(item.id)}>
        <Text style={styles.activateButtonText}>Активировать</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#D9B8FF" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Мои пропуска</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity onPress={handleHistory} style={styles.iconButton}>
            <Text style={styles.iconButtonText}>📋</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleProfile} style={styles.iconButton}>
            <Text style={styles.iconButtonText}>👤</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={passes}
        renderItem={renderPassCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9B8FF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonText: {
    fontSize: 22,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 16,
    padding: 16,
    borderLeftWidth: 8,
    borderLeftColor: '#9B59B6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    marginBottom: 16,
  },
  cardName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1E24',
    marginBottom: 4,
  },
  cardType: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  cardValid: {
    fontSize: 12,
    color: '#888',
    marginBottom: 8,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  activateButton: {
    backgroundColor: '#9B59B6',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
  },
  activateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});