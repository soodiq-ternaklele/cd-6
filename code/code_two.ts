import * as Notifications from 'expo-notifications';

let activeReminderId: string | null = null;

export async function startMissionWithReminder() {
  activeReminderId = await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Tactical HQ Alert',
      body: 'Operative! Only 5 minutes remaining to secure your sector!',
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 1800,
      repeats: false,
    },
  });

  console.log('Reminder scheduled with ID:', activeReminderId);

  return activeReminderId;
}

export async function completeMissionAndCancelAlert() {
  if (!activeReminderId) {
    console.log('No active reminder to cancel.');
    return;
  }

  await Notifications.cancelScheduledNotificationAsync(activeReminderId);

  activeReminderId = null;

  console.log('Mission accomplished! Scheduled alarm successfully canceled.');
}