import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
    Alert,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function AdminReportsScreen() {
  const navigation = useNavigation();

  const handleBack = () => {
    navigation.goBack();
  };

  const handleExportPDF = () => {
    Alert.alert('Экспорт', 'Отчет экспортирован в PDF');
  };

  const handleExportExcel = () => {
    Alert.alert('Экспорт', 'Отчет экспортирован в Excel');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#D9B8FF" />

      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Отчеты</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Формирование отчетов</Text>

        <TouchableOpacity style={styles.reportCard} onPress={handleExportPDF}>
          <View style={styles.reportIcon}>
            <Text style={styles.reportIconText}>📄</Text>
          </View>
          <View style={styles.reportInfo}>
            <Text style={styles.reportTitle}>Отчет по посещаемости</Text>
            <Text style={styles.reportDesc}>Сводка о входах и выходах сотрудников</Text>
          </View>
          <Text style={styles.arrowText}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.reportCard} onPress={handleExportExcel}>
          <View style={styles.reportIcon}>
            <Text style={styles.reportIconText}>📊</Text>
          </View>
          <View style={styles.reportInfo}>
            <Text style={styles.reportTitle}>Статистика по помещениям</Text>
            <Text style={styles.reportDesc}>Анализ посещаемости помещений</Text>
          </View>
          <Text style={styles.arrowText}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.reportCard} onPress={handleExportPDF}>
          <View style={styles.reportIcon}>
            <Text style={styles.reportIconText}>👥</Text>
          </View>
          <View style={styles.reportInfo}>
            <Text style={styles.reportTitle}>Отчет по сотрудникам</Text>
            <Text style={styles.reportDesc}>Список сотрудников и их активность</Text>
          </View>
          <Text style={styles.arrowText}>→</Text>
        </TouchableOpacity>
      </View>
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  reportCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  reportIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportIconText: {
    fontSize: 24,
  },
  reportInfo: {
    flex: 1,
    marginLeft: 16,
  },
  reportTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1E24',
  },
  reportDesc: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  arrowText: {
    fontSize: 20,
    color: '#999',
  },
});