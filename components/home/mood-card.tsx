import { useMood } from "@/hooks/useMood";
import { moods } from "@/utils/mood";
import { toPersianDigits } from "@/utils/persian";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { LinearGradient } from "react-native-linear-gradient";
import { HStack } from "../ui/hstack";
import { VStack } from "../ui/vstack";
import MoodAct from "./mood-act";

// Daily mood card. Everything is read from / written to the device (see hooks/useMood).
const MoodCard = () => {
  const [moodSheet, setMoodSheet] = useState(false);
  const { today, streak } = useMood();
  const todayMood = moods.find((m) => m.value === today?.mood);

  return (
    <VStack className="mt-4 w-full items-center">
      {!todayMood ? (
        <View className="items-center justify-center h-56">
          <TouchableOpacity onPress={() => setMoodSheet(true)} activeOpacity={0.9} className="items-center justify-center">
            <LinearGradient
              colors={["#79AED6", "#87B7D7", "#9966CC"]}
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              style={{
                width: 180,
                height: 180,
                borderRadius: 90,
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#79AED6",
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.3,
                shadowRadius: 16,
                elevation: 10,
              }}
            >
              <Image resizeMode="contain" source={require("@/assets/emojis/hi.png")} className="w-16 h-16" />
              <Text className="text-white mt-4 text-base font-vazirBold text-center px-4">امروز چه حسی داری؟</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      ) : (
        <View className="w-full">
          <LinearGradient
            colors={["#FFFFFF", "#F0F6FA"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              borderRadius: 28,
              padding: 20,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.08,
              shadowRadius: 12,
              elevation: 5,
            }}
          >
            <HStack className="justify-between items-center">
              <TouchableOpacity onPress={() => setMoodSheet(true)} className="flex-row items-center gap-1">
                <Ionicons name="create-outline" size={18} color="#79AED6" />
                <Text className="text-primary-600 font-vazir text-sm">تغییر</Text>
              </TouchableOpacity>
              <View className="flex-row items-center gap-2">
                <Text className="text-base font-vazirBold text-primary-800">حال امروز تو</Text>
                <Ionicons name="happy-outline" size={20} color="#79AED6" />
              </View>
            </HStack>

            <View className="items-center my-4">
              <Image resizeMode="contain" source={todayMood.emoji} className="w-20 h-20" />
              <Text className="mt-2 text-lg font-vazirBold" style={{ color: todayMood.color }}>
                {todayMood.label}
              </Text>
              {!!today?.note && <Text className="mt-2 text-center text-gray-600 font-vazir">{today.note}</Text>}
            </View>

            <HStack className="justify-between items-center">
              <TouchableOpacity onPress={() => router.navigate("/reports")} className="flex-row items-center gap-1">
                <Text className="text-primary-600 font-vazir text-sm">گزارش حال من</Text>
              </TouchableOpacity>
              <Text className="text-primary-500 font-vazir text-sm">
                {toPersianDigits(streak)} روز پیاپی ثبت حال
              </Text>
            </HStack>
          </LinearGradient>
        </View>
      )}

      <MoodAct isOpen={moodSheet} onClose={() => setMoodSheet(false)} />
    </VStack>
  );
};

export default MoodCard;
