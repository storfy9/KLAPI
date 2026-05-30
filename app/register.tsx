import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function RegisterScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [adminCode, setAdminCode] = useState('');

  const handleRegister = () => {
    // Проверка обязательных полей
    if (!phone || !password || !confirmPassword) {
      Alert.alert('Ошибка', 'Заполните обязательные поля');
      return;
    }

    // Проверка совпадения паролей
    if (password !== confirmPassword) {
      Alert.alert('Ошибка', 'Пароли не совпадают');
      return;
    }

    // Проверка длины пароля
    if (password.length < 6) {
      Alert.alert('Ошибка', 'Пароль должен содержать не менее 6 символов');
      return;
    }

    // Определение роли по коду
    let role = 'employee';
    if (adminCode === 'ADMIN') { // В реальном приложении код проверяется на сервере
      role = 'admin';
      Alert.alert('Регистрация', 'Вы зарегистрированы как администратор');
    } else if (adminCode) {
      Alert.alert('Ошибка', 'Неверный код администратора');
      return;
    } else {
      Alert.alert('Регистрация', 'Вы зарегистрированы как сотрудник');
    }

    // TODO: отправка данных на сервер
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#D9B8FF" />

      {/* Заголовок с кнопкой назад */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Регистрация</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Форма регистрации */}
      <View style={styles.formContainer}>
        <Text style={styles.label}>Номер телефона *</Text>
        <TextInput
          style={styles.input}
          placeholder="+7 900 123-45-67"
          placeholderTextColor="#999"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>Пароль *</Text>
        <TextInput
          style={styles.input}
          placeholder="••••••••"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Text style={styles.label}>Подтверждение пароля *</Text>
        <TextInput
          style={styles.input}
          placeholder="••••••••"
          placeholderTextColor="#999"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <Text style={styles.label}>Код администратора (необязательно)</Text>
        <TextInput
          style={styles.input}
          placeholder="Введите код для регистрации как администратор"
          placeholderTextColor="#999"
          value={adminCode}
          onChangeText={setAdminCode}
        />

        <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
          <Text style={styles.registerButtonText}>Зарегистрироваться</Text>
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
  formContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  registerButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 18,
    borderRadius: 40,
    alignItems: 'center',
    marginTop: 20,
  },
  registerButtonText: {
    color: '#9B59B6',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});