import { Redirect, Tabs } from "expo-router";
import React, { useEffect } from "react";

import AnimatedTabBar from "@/components/home/custom-tab";
import { useAppSelector } from "@/hooks/useAppSelector";
import {
  cancelDailyNotification,
  getNotificationsPermissions,
  scheduleDailyNotification,
} from "@/utils/notifications";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import * as Notifications from "expo-notifications";
import { SafeAreaView } from "react-native-safe-area-context";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export default function TabLayout() {
  const { isSleepMode } = useAppSelector((state) => state.sleepMode);
  const { isInitialized, meditationTimer } = useAppSelector((state) => state.initialize);
  const isNotificationEnabled = useAppSelector((state) => state.settings.moodNotification);

  // Daily reminder is a local notification: scheduled on the device, no server involved.
  useEffect(() => {
    async function setup() {
      if (!isNotificationEnabled) {
        await cancelDailyNotification();
        return;
      }
      const granted = await getNotificationsPermissions();
      if (granted) await scheduleDailyNotification(meditationTimer);
    }
    setup();
  }, [isNotificationEnabled, meditationTimer]);

  if (!isInitialized) {
    return <Redirect href="/auth/start" />;
  }
  return (
    <SafeAreaView className="flex-1">
      <Tabs
        tabBar={(props) => <AnimatedTabBar {...props} isSleepMode={isSleepMode} />}
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: "none" }, // Hide default tab bar
          lazy: true,
        }}
      >
        <Tabs.Screen
          name="(home)"
          options={{
            title: "خانه",
            tabBarIcon: ({ color }) => <AntDesign size={24} name="home" color={color} />,
          }}
        />
        <Tabs.Screen
          name="explore"
          options={{
            title: "مدیتیشن",
            tabBarIcon: ({ color }) => <Ionicons size={24} name="leaf-outline" color={color} />,
          }}
        />
        <Tabs.Screen
          name="setting"
          options={{
            title: "پروفایل",
            tabBarIcon: ({ color }) => <Ionicons size={24} name="person-outline" color={color} />,
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}
