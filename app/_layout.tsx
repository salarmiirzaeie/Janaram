import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import { AudioPlayerProvider } from "@/context/AudioPlayerContext";
import "@/global.css";
import { persistor, store } from "@/redux/store";
// import { Adivery } from "adivery";
// import { Adivery } from "adivery";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { initAudioAuth } from "@/constants/audio";
import { useEffect, useState } from "react";
import { AppState, I18nManager, StatusBar } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

// Trigger a layout animation

export default function RootLayout() {
  const [loaded] = useFonts({
    vazir: require("@/assets/fonts/vazir-medium.ttf"),
    vazirBold: require("@/assets/fonts/vazir-bold.ttf"),
    iranSans: require("@/assets/fonts/Iranian-sans.ttf"),
  });
  // Wait (max 5 s, so the app still opens offline) for the Backblaze download token.
  const [audioReady, setAudioReady] = useState(false);
  useEffect(() => {
    Promise.race([initAudioAuth(), new Promise((r) => setTimeout(r, 5000))]).finally(() => setAudioReady(true));
    const sub = AppState.addEventListener("change", (s) => s === "active" && initAudioAuth());
    return () => sub.remove();
  }, []);
  useEffect(() => {
    I18nManager.allowRTL(false);
    I18nManager.forceRTL(false);
    // Adivery.configure("596f04bd-f6b5-4d70-9df6-f700e0ac1ab6");
  }, []);

  if (!loaded || !audioReady) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <GluestackUIProvider mode="light">
          <AudioPlayerProvider>
            <SafeAreaProvider
              style={{
                flex: 1,
                backgroundColor: "white",
              }}
            >
              <GestureHandlerRootView>
                <Stack
                  screenOptions={{
                    headerBackTitle: "بازگشت",
                    headerBackTitleStyle: { fontFamily: "vazirBold" },
                    headerTitleStyle: { fontFamily: "vazirBold" },
                  }}
                >
                  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                  <Stack.Screen
                    name="player"
                    options={{
                      headerShown: false,
                      headerTitleAlign: "center",
                      headerTitleStyle: { fontFamily: "vazirBold" },
                      headerTitle: "",
                      headerShadowVisible: false,
                    }}
                  />
                  <Stack.Screen
                    name="breathings"
                    options={{
                      headerShown: true,
                      headerTitleAlign: "center",
                      headerTitle: "تنفس",
                      headerShadowVisible: false,
                    }}
                  />
                  <Stack.Screen
                    name="breathingPlayer"
                    options={{
                      headerShown: false,
                      headerTitleAlign: "center",
                      headerTitleStyle: { fontFamily: "vazirBold" },
                      headerTitle: "",
                      headerShadowVisible: false,
                    }}
                  />
                  <Stack.Screen
                    name="auth"
                    options={{
                      headerShown: false,
                    }}
                  />
                  <Stack.Screen
                    name="tests"
                    options={{
                      headerShown: true,
                      headerTitleAlign: "center",
                      headerTitleStyle: { fontFamily: "vazirBold" },
                      headerTitle: " تست های روانشناسی",
                    }}
                  />
                  <Stack.Screen
                    name="result"
                    options={{
                      headerShown: true,
                      headerTitleAlign: "center",
                      headerTitleStyle: { fontFamily: "vazirBold" },
                      headerTitle: "نتیجه",
                    }}
                  />
                  <Stack.Screen
                    name="single-test"
                    options={{
                      headerShown: true,
                      headerTitleAlign: "center",
                      headerTitleStyle: { fontFamily: "vazirBold" },
                      headerTitle: " تست های روانشناسی",
                    }}
                  />

                  <Stack.Screen
                    name="search-page"
                    options={({ route }: any) => {
                      return {
                        headerShown: false,
                      };
                    }}
                  />
                  <Stack.Screen
                    name="reports"
                    options={({ route }: any) => {
                      return {
                        headerShown: false,
                      };
                    }}
                  />
                  <Stack.Screen
                    name="all-files"
                    options={({ route }: any) => {
                      const titleFromParams = route.params?.title || "";
                      return {
                        headerShown: true,
                        title: titleFromParams,
                        headerTitleAlign: "center",
                        headerTitleStyle: {
                          fontFamily: "vazirBold",
                          color: "#000",
                        },
                        headerShadowVisible: false,
                        headerTintColor: "#000",
                      };
                    }}
                  />
                </Stack>
                <StatusBar barStyle="dark-content" backgroundColor={"#fff"} />
              </GestureHandlerRootView>
            </SafeAreaProvider>
          </AudioPlayerProvider>
        </GluestackUIProvider>
      </PersistGate>
    </Provider>
  );
}
