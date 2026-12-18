
import React, { useEffect, useRef } from 'react';
import { Stack, useRouter } from 'expo-router';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

// FOREGROUND NOTIFICATION HANDLER
if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

export default function RootLayout() {
  const router = useRouter();

  const notificationListener =
    useRef<Notifications.Subscription | null>(null);

  const responseListener =
    useRef<Notifications.Subscription | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    // COLD START HANDLER
    Notifications.getLastNotificationResponseAsync().then((response) => {
      if (response) {
        const data = response.notification.request.content.data;

        console.log('Cold start payload:', data);

        if (data?.screen) {
          router.push(data.screen as any);
        }
      }
    });

    // FOREGROUND LISTENER
    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log(
          'Foreground notification:',
          notification.request.content
        );
      });

    // RESPONSE LISTENER
    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        const data = response.notification.request.content.data;

        console.log('Notification tapped with data payload:', data);

        if (data?.screen) {
          router.push(data.screen as any);
        }
      });

    // CLEANUP LISTENERS
    return () => {
      notificationListener.current?.remove();
      responseListener.current?.remove();
    };
  }, []);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: '#09090b',
        },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="local" />
      <Stack.Screen name="push" />
    </Stack>
  );
}
