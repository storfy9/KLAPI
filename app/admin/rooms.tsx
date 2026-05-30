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

const initialRooms = [
  { id: '1', name: 'Главный вход', type: 'Турникет', access: 'Все сотрудники', status: 'Активен' },
  { id: '2', name: 'Офис 301', type: 'Дверь', access: 'IT-отдел', status: 'Активен' },
  { id: '3', name: 'Серверная', type: 'Дверь', access: 'Администраторы, IT', status: 'Активен' },
  { id: '4', name: 'Склад', type: 'Турникет', access: 'Складской отдел', status: 'Активен' },
];

export default function AdminRoomsScreen() {
  const navigation = useNavigation();
  const [rooms, setRooms] = useState(initialRooms);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleAddRoom = () => {
    Alert.alert('Добавление помещения', 'Форма добавления нового помещения');
  };

  const handleEditRoom = (room: any) => {
    Alert.alert('Редактирование', `Редактирование помещения: ${room.name}`);
  };

  const handleConfigureAccess = (room: any) => {
    Alert.alert('Настройка доступа', `Настройка прав доступа для: ${room.name}`);
  };

  const renderRoomCard = ({ item }: { item: typeof rooms[0] }) => (
    <View style={styles.roomCard}>
      <View style={styles.roomInfo}>
        <Text style={styles.roomName}>{item.name}</Text>
        <Text style={styles.roomDetails}>Тип: {item.type}</Text>
        <Text style={styles.roomDetails}>Доступ: {item.access}</Text>
      </View>
      <View style={styles.roomActions}>
        <TouchableOpacity style={styles.actionButton} onPress={() => handleConfigureAccess(item)}>
          <Text style={styles.actionButtonText}>🔐</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => handleEditRoom(item)}>
          <Text style={styles.actionButtonText}>✏️</Text>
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
        <Text style={styles.headerTitle}>Помещения</Text>
        <TouchableOpacity onPress={handleAddRoom} style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={rooms}
        renderItem={renderRoomCard}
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
  roomCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  roomInfo: {
    flex: 1,
  },
  roomName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1E24',
    marginBottom: 4,
  },
  roomDetails: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  roomActions: {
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