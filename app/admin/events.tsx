import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
    FlatList,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const eventsData = [
  { id: '1', date: '08.04.2026', time: '09:15', user: 'Алексей Смирнов', location: 'Главный вход', result: 'Успех' },
  { id: '2', date: '08.04.2026', time: '09:20', user: 'Мария Иванова', location: 'Главный вход', result: 'Успех' },
  { id: '3', date: '08.04.2026', time: '09:25', user: 'Петр Сидоров', location: 'Серверная', result: 'Отказ' },
  { id: '4', date: '07.04.2026', time: '18:30', user: 'Алексей Смирнов', location: 'Главный вход', result: 'Успех' },
  { id: '5', date: '07.04.2026', time: '18:35', user: 'Мария Иванова', location: 'Главный вход', result: 'Успех' },
  { id: '6', date: '06.04.2026', time: '14:20', user: 'Дмитрий Петров', location: 'Серверная', result: 'Успех' },
  { id: '7', date: '06.04.2026', time: '15:00', user: 'Дмитрий Петров', location: 'Серверная', result: 'Отказ' },
];

export default function AdminEventsScreen() {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('Все');

  const handleBack = () => {
    navigation.goBack();
  };

  const getResultStyle = (result: string) => {
    return result === 'Успех' ? styles.successResult : styles.failResult;
  };

  const getResultTextStyle = (result: string) => {
    return result === 'Успех' ? styles.successText : styles.failText;
  };

  const filteredEvents = eventsData.filter(event => {
    if (searchQuery && !event.user.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (filter !== 'Все' && event.result !== filter) {
      return false;
    }
    return true;
  });

  const renderEventItem = ({ item }: { item: typeof eventsData[0] }) => (
    <View style={styles.eventCard}>
      <View style={styles.eventDate}>
        <Text style={styles.eventDateText}>{item.date}</Text>
        <Text style={styles.eventTimeText}>{item.time}</Text>
      </View>
      <View style={styles.eventInfo}>
        <Text style={styles.eventUser}>{item.user}</Text>
        <Text style={styles.eventLocation}>{item.location}</Text>
      </View>
      <View style={[styles.resultBadge, getResultStyle(item.result)]}>
        <Text style={[styles.resultText, getResultTextStyle(item.result)]}>{item.result}</Text>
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
        <Text style={styles.headerTitle}>Журнал событий</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Поиск по сотруднику..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.filterContainer}>
        {['Все', 'Успех', 'Отказ'].map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterButton, filter === f && styles.filterButtonActive]}
            onPress={() => setFilter(f)}>
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredEvents}
        renderItem={renderEventItem}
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
  placeholder: {
    width: 44,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    fontSize: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  filterButtonActive: {
    backgroundColor: '#FFFFFF',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  filterTextActive: {
    color: '#9B59B6',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  eventCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eventDate: {
    width: 70,
  },
  eventDateText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1E24',
  },
  eventTimeText: {
    fontSize: 12,
    color: '#666',
  },
  eventInfo: {
    flex: 1,
    marginLeft: 12,
  },
  eventUser: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1E24',
  },
  eventLocation: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  resultBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  successResult: {
    backgroundColor: '#2ECC7115',
  },
  failResult: {
    backgroundColor: '#E74C3C15',
  },
  resultText: {
    fontSize: 12,
    fontWeight: '600',
  },
  successText: {
    color: '#2ECC71',
  },
  failText: {
    color: '#E74C3C',
  },
});