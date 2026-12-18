import * as Notifications from 'expo-notifications';

export async function scheduleFiveSecondNotification(
  hour: number,
  minute: number
) {
  return await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Lunchtime Operative! 🍲',
      body: 'Your favorite Level 5 Seblak spot is open. Order now before it sells out!',
      sound: true,
      data: { promoCode: 'EATGOOD99' },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: hour,
      minute: minute,
    },
  });
}