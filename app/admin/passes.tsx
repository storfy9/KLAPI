import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
    Alert,
    FlatList,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const initialPasses = [
  { id: '1', user: 'Алексей Смирнов', type: 'Постоянный', validUntil: '31.12.2026', status: 'Активен', level: 'Полный' },
  { id: '2', user: 'Мария Иванова', type: 'Временный', validUntil: '30.06.2026', status: 'Активен', level: 'Офис' },
  { id: '3', user: 'Игорь Соколов', type: 'Постоянный', validUntil: '15.05.2026', status: 'Заблокирован', level: 'Серверная' },
];

export default function AdminPassesScreen() {
  const navigation = useNavigation();
  const [passes, setPasses] = useState(initialPasses);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleIssuePass = () => {
    Alert.alert('Выдача пропуска', 'Форма выдачи нового пропуска');
  };

  const handleBlockPass = (pass: any) => {
    Alert.alert('Блокировка', `Заблокировать пропуск для ${pass.user}?`, [
      { text: 'Отмена', style: 'cancel' },
      { text: 'Заблокировать', style: 'destructive' },
    ]);
  };

  const handleConfigureLevel = (pass: any) => {
    Alert.alert('Настройка доступа', `Настройка уровня доступа для ${pass.user}`);
  };

  const renderPassCard = ({ item }: { item: typeof passes[0] }) => (
    <View style={styles.passCard}>
      <View style={styles.passInfo}>
        <Text style={styles.passUser}>{item.user}</Text>
        <Text style={styles.passDetails}>Тип: {item.type}</Text>
        <Text style={styles.passDetails}>Действителен до: {item.validUntil}</Text>
        <Text style={styles.passDetails}>Уровень доступа: {item.level}</Text>
        <View style={[styles.statusBadge, item.status === 'Активен' ? styles.activeBadge : styles.inactiveBadge]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      <View style={styles.passActions}>
        <TouchableOpacity style={styles.actionButton} onPress={() => handleConfigureLevel(item)}>
          <Text style={styles.actionButtonText}>⚙️</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => handleBlockPass(item)}>
          <Text style={styles.actionButtonText}>🔒</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#D9B8FF" />

      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Пропуска</Text>
        <TouchableOpacity onPress={handleIssuePass} style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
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
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 28,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    fontSize: 28,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  passCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  passInfo: {
    flex: 1,
  },
  passUser: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1E24',
    marginBottom: 4,
  },
  passDetails: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
  },
  activeBadge: {
    backgroundColor: '#2ECC7115',
  },
  inactiveBadge: {
    backgroundColor: '#E74C3C15',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1C1E24',
  },
  passActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    fontSize: 18,
  },
});