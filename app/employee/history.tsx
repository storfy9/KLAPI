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

// Временные данные истории проходов
const historyData = [
  {
    id: '1',
    date: '08.04.2026',
    time: '09:15',
    location: 'Главный вход',
    type: 'Вход',
  },
  {
    id: '2',
    date: '08.04.2026',
    time: '12:30',
    location: 'Столовая',
    type: 'Вход',
  },
  {
    id: '3',
    date: '08.04.2026',
    time: '13:15',
    location: 'Столовая',
    type: 'Выход',
  },
  {
    id: '4',
    date: '07.04.2026',
    time: '09:10',
    location: 'Главный вход',
    type: 'Вход',
  },
  {
    id: '5',
    date: '07.04.2026',
    time: '18:30',
    location: 'Главный вход',
    type: 'Выход',
  },
  {
    id: '6',
    date: '06.04.2026',
    time: '09:05',
    location: 'Главный вход',
    type: 'Вход',
  },
  {
    id: '7',
    date: '06.04.2026',
    time: '17:45',
    location: 'Главный вход',
    type: 'Выход',
  },
  {
    id: '8',
    date: '05.04.2026',
    time: '14:20',
    location: 'Серверная',
    type: 'Вход',
  },
  {
    id: '9',
    date: '05.04.2026',
    time: '15:00',
    location: 'Серверная',
    type: 'Выход',
  },
];

export default function HistoryScreen() {
  const navigation = useNavigation();

  const handleBack = () => {
    navigation.goBack();
  };

  const getTypeStyle = (type: string) => {
    if (type === 'Вход') {
      return { backgroundColor: '#2ECC71', textColor: '#FFFFFF' };
    } else {
      return { backgroundColor: '#E74C3C', textColor: '#FFFFFF' };
    }
  };

  const renderHistoryItem = ({ item }: { item: typeof historyData[0] }) => {
    const typeStyle = getTypeStyle(item.type);

    return (
      <View style={styles.historyCard}>
        <View style={styles.dateContainer}>
          <Text style={styles.dateText}>{item.date}</Text>
          <View style={[styles.typeBadge, { backgroundColor: typeStyle.backgroundColor }]}>
            <Text style={[styles.typeText, { color: typeStyle.textColor }]}>{item.type}</Text>
          </View>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.timeText}>⏰ {item.time}</Text>
          <Text style={styles.locationText}>📍 {item.location}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#D9B8FF" />

      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>История проходов</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Всего проходов</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Входов</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>4</Text>
          <Text style={styles.statLabel}>Выходов</Text>
        </View>
      </View>

      <FlatList
        data={historyData}
        renderItem={renderHistoryItem}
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
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  dateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1E24',
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 14,
    color: '#666',
  },
  locationText: {
    fontSize: 14,
    color: '#666',
  },
});