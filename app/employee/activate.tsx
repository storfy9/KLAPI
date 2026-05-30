import { useNavigation, useRoute } from '@react-navigation/native';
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

export default function ActivatePassScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { passId } = route.params as { passId: string };

  const handleConfirm = () => {
    Alert.alert(
      'Активация пропуска',
      'Пропуск активирован. Поднесите телефон к считывателю.',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#D9B8FF" />

      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Активация пропуска</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <View style={styles.qrContainer}>
          <Text style={styles.qrCode}>📱</Text>
          <Text style={styles.qrText}>NFC-метка пропуска #{passId}</Text>
        </View>

        <Text style={styles.infoTitle}>Информация о пропуске</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Тип пропуска:</Text>
          <Text style={styles.infoValue}>Постоянный</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Действителен до:</Text>
          <Text style={styles.infoValue}>31.12.2026</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Уровень доступа:</Text>
          <Text style={styles.infoValue}>Офис, Серверная</Text>
        </View>

        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmButtonText}>Активировать пропуск</Text>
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
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  qrContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 30,
    marginBottom: 30,
  },
  qrCode: {
    fontSize: 80,
  },
  qrText: {
    fontSize: 14,
    color: '#666',
    marginTop: 12,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  confirmButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 18,
    borderRadius: 40,
    alignItems: 'center',
    marginTop: 30,
  },
  confirmButtonText: {
    color: '#9B59B6',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});