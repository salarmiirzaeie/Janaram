import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// Only local notifications are used (the daily "log your mood" reminder). There is no push server.
const DAILY_NOTIFICATION_ID = "daily-9am-notification";

export const getNotificationsPermissions = async () => {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== "granted") {
    console.warn("Permission Denied: User needs to enable notification permissions.");
    return false;
  }
  return true;
};

export const cancelDailyNotification = async () => {
  try {
    await Notifications.cancelScheduledNotificationAsync(DAILY_NOTIFICATION_ID);
  } catch (error) {
    console.error("Error cancelling existing notification:", error);
  }
};

export const scheduleDailyNotification = async (hour: number) => {
  await cancelDailyNotification();

  const trigger: Notifications.DailyTriggerInput = {
    type: Notifications.SchedulableTriggerInputTypes.DAILY,
    hour,
    minute: 0,
  };
  try {
    await Notifications.scheduleNotificationAsync({
      identifier: DAILY_NOTIFICATION_ID,
      content: {
        title: "به وقت جانارام",
        body: "وقت ثبت حال امروز و مدیتیشنه",
        data: { type: "daily_check_in" },
        sound: true,
      },
      trigger,
    });
  } catch (error) {
    console.error("Error scheduling notification:", error);
  }
};
