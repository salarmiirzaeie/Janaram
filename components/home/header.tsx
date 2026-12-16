import { useMood } from "@/hooks/useMood";
import { toPersianDigits } from "@/utils/persian";
import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { StatusBar, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { HStack } from "../ui/hstack";
import Logo from "../ui/logo";

export default function CustomHeader() {
  const { streak } = useMood();

  return (
    <>
      <StatusBar backgroundColor={"#fff"} barStyle={"dark-content"} />

      <Animated.View entering={FadeIn.duration(500)}>
        <HStack
          space="md"
          className="items-center bg-white/95 backdrop-blur-sm py-3 px-4 justify-between border-b border-gray-100 shadow-sm"
        >
          {/* Streak: consecutive days with a logged mood (computed on the device) */}
          <View className="w-24">
            <View className="items-center flex-row py-2 rounded-full">
              <View className="flex-row items-center gap-1.5 bg-primary-50 px-3 py-1.5 rounded-full">
                <MaterialIcons name="whatshot" size={18} color="#FF9966" />
                <Text className="text-base font-vazirBold text-primary-700">{toPersianDigits(streak)}</Text>
              </View>
            </View>
          </View>

          <View className="items-center justify-center flex-1">
            <Logo className="h-12 w-20" />
          </View>

          {/* Keeps the logo centered */}
          <View className="w-24" />
        </HStack>
      </Animated.View>
    </>
  );
}
