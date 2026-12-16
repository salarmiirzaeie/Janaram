import CustomHeader from "@/components/home/header";
import Logo from "@/components/ui/logo";
import { Stack } from "expo-router";
import React from "react";

const _layout = () => {
  return (
    <Stack screenOptions={{ headerBackTitle: "بازگشت" }}>
      <Stack.Screen
        name="index"
        options={{
          headerShown: true,
          headerTitleAlign: "center",
          headerTitle: () => <Logo className="h-10 w-16" />,
          headerShadowVisible: false,
          header(props) {
            return <CustomHeader />;
          },
        }}
      />

    </Stack>
  );
};

export default _layout;
