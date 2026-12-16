// Serverless build: Android only, no backend, no OTA update server, no store billing.
const appVersion = "1.2.4";

export default {
  expo: {
    name: "جانارام",
    slug: "Janaram",
    version: appVersion,
    runtimeVersion: appVersion,

    orientation: "portrait",
    icon: "./assets/images/icon.png",
    scheme: "janaram",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,
    platforms: ["android"],

    assetBundlePatterns: ["**/*"],

    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/images/adaptive-icon.png",
        backgroundColor: "#ffffff",
      },

      edgeToEdgeEnabled: true,

      package: "com.salarmiirzapour.Janaram",

      permissions: [
        "android.permission.FOREGROUND_SERVICE",
        "android.permission.MODIFY_AUDIO_SETTINGS",
        // advertising id, used by the ad SDK (adivery)
        "com.google.android.gms.permission.AD_ID",
      ],

      blockedPermissions: ["android.permission.SYSTEM_ALERT_WINDOW", "android.permission.RECORD_AUDIO"],

      intentFilters: [
        {
          action: "VIEW",
          data: {
            scheme: "janaram",
          },
          category: ["BROWSABLE", "DEFAULT"],
        },
      ],
    },

    web: {
      bundler: "metro",
      output: "static",
      favicon: "./assets/images/favicon.png",
    },

    plugins: [
      "expo-router",

      "expo-notifications",

      [
        "expo-splash-screen",
        {
          image: "./assets/images/splash-icon.png",
          imageWidth: 200,
          resizeMode: "contain",
          dark: {
            image: "./assets/images/splash-icon.png",
            backgroundColor: "#000000",
          },
          backgroundColor: "#ffffff",
        },
      ],

      [
        "expo-av",
        {
          microphonePermission: false,
        },
      ],

      [
        "expo-build-properties",
        {
          android: {
            removePermissions: ["android.permission.SYSTEM_ALERT_WINDOW", "android.permission.RECORD_AUDIO"],
          },
        },
      ],
    ],

    extra: {
      router: {},

      eas: {
        projectId: "debb88c7-8a40-450b-8578-7a14c9bb202a",
      },
    },
  },
};
