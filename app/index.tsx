import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
    Platform,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function WelcomeScreen() {
  const navigation = useNavigation();

  const handleLogin = () => {
    navigation.navigate('login' as never);
  };

  const handleRegister = () => {
    navigation.navigate('register' as never);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#D9B8FF" />

      <View style={styles.logoContainer}>
        <View style={styles.iphoneWrapper}>
          <View style={styles.iphoneBody}>
            <View style={styles.iphoneScreen} />
            <View style={styles.iphoneDynamicIsland} />
            <View style={styles.iphoneButton} />
          </View>
        </View>

        <Text style={styles.appName}>KLAPI</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.button, styles.loginButton]} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Вход</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.registerButton]} onPress={handleRegister}>
          <Text style={styles.registerButtonText}>Регистрация</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9B8FF',
    justifyContent: 'space-between',
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 80,
  },
  iphoneWrapper: {
    marginBottom: 24,
  },
  iphoneBody: {
    width: 70,
    height: 140,
    backgroundColor: 'transparent',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    borderRadius: 20,
    position: 'relative',
  },
  iphoneScreen: {
    position: 'absolute',
    top: 4,
    left: 4,
    right: 4,
    bottom: 4,
    backgroundColor: 'transparent',
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  iphoneDynamicIsland: {
    position: 'absolute',
    top: 12,
    left: '50%',
    marginLeft: -20,
    width: 40,
    height: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
  iphoneButton: {
    position: 'absolute',
    bottom: 10,
    left: '50%',
    marginLeft: -15,
    width: 30,
    height: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  appName: {
    fontSize: 48,
    fontWeight: Platform.OS === 'ios' ? '700' : 'bold',
    fontFamily: Platform.OS === 'ios' ? 'Avenir Next' : 'sans-serif-thin',
    color: '#FFFFFF',
    letterSpacing: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  buttonContainer: {
    paddingHorizontal: 24,
    paddingBottom: 50,
    gap: 16,
  },
  button: {
    paddingVertical: 18,
    borderRadius: 40,
    alignItems: 'center',
  },
  loginButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  registerButton: {
    backgroundColor: '#FFFFFF',
  },
  loginButtonText: {
    color: '#9B59B6',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  registerButtonText: {
    color: '#9B59B6',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});