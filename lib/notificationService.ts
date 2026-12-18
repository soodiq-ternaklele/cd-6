
import { Platform } from 'react-native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';

// Memeriksa dan meminta izin notifikasi
export async function ensureNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'web') {
    return false;
  }

  // Membuat notification channel untuk Android
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Notifikasi Umum',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  // Memeriksa izin yang sudah ada
  const { status: existingStatus } =
    await Notifications.getPermissionsAsync();

  let finalStatus = existingStatus;

  // Meminta izin jika belum diberikan
  if (existingStatus !== 'granted') {
    const { status } =
      await Notifications.requestPermissionsAsync();

    finalStatus = status;
  }

  return finalStatus === 'granted';
}

// Mendaftarkan perangkat dan memperoleh Expo Push Token
export async function registerForPushNotificationsAsync(): Promise<string> {
  if (Platform.OS === 'web') {
    throw new Error('Push notification harus diuji di perangkat mobile.');
  }

  if (!Device.isDevice) {
    throw new Error('Gunakan perangkat fisik untuk mendaftarkan token.');
  }

  const permissionGranted =
    await ensureNotificationPermission();

  if (!permissionGranted) {
    throw new Error('Izin notifikasi belum diberikan.');
  }

  // Mengambil projectId dari konfigurasi Expo
  const projectId =
    Constants.expoConfig?.extra?.eas?.projectId ??
    Constants.easConfig?.projectId;

  if (!projectId) {
    throw new Error(
      'Project ID tidak ditemukan. Konfigurasikan EAS terlebih dahulu.'
    );
  }

  // Mengambil Expo Push Token
  const tokenData = await Notifications.getExpoPushTokenAsync({
    projectId,
  });

  return tokenData.data;
}
