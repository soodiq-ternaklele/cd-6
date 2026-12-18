
import { useState } from 'react';

import {
  Alert,
  ActivityIndicator,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import {
  registerForPushNotificationsAsync,
} from '../../lib/notificationService';

export default function PushScreen() {
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);

  // Mendaftarkan perangkat
  const handleRegister = async () => {
    try {
      setLoading(true);

      const result =
        await registerForPushNotificationsAsync();

      setToken(result);

      Alert.alert(
        'Pendaftaran Berhasil',
        'Expo Push Token berhasil diperoleh.'
      );
    } catch (error) {
      Alert.alert(
        'Pendaftaran Gagal',
        error instanceof Error ? error.message : String(error)
      );
    } finally {
      setLoading(false);
    }
  };

  // Menyalin token
  const handleCopyToken = async () => {
    if (!token) {
      Alert.alert('Informasi', 'Token belum tersedia.');
      return;
    }

    await Clipboard.setStringAsync(token);

    Alert.alert('Berhasil', 'Token berhasil disalin.');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Remote Push Notification</Text>

      <Text style={styles.description}>
        Daftarkan perangkat untuk mendapatkan Expo Push Token.
      </Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Pendaftaran Perangkat</Text>

        <Button
          title="Daftarkan Perangkat"
          onPress={() => void handleRegister()}
          disabled={loading}
        />

        {loading && (
          <ActivityIndicator
            size="large"
            color="#2563EB"
            style={styles.loader}
          />
        )}

        <Text style={styles.heading}>Expo Push Token</Text>

        <Text selectable style={styles.token}>
          {token || 'Token belum tersedia.'}
        </Text>

        <Button
          title="Salin Token"
          onPress={() => void handleCopyToken()}
          disabled={!token}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    gap: 18,
    backgroundColor: '#F4F6F8',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#202B3C',
  },
  description: {
    color: '#555',
    fontSize: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    gap: 18,
  },
  heading: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  token: {
    fontSize: 12,
    color: '#333',
    padding: 12,
    backgroundColor: '#F0F2F5',
  },
  loader: {
    margin: 10,
  },
});
