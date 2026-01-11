import React from "react";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
  NavigationContainer,
} from "@react-navigation/native";
import { createTamagui, TamaguiProvider } from "tamagui";
import { defaultConfig } from "@tamagui/config/v4";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";

import { useColorScheme } from "@/hooks/use-color-scheme";
import RootNavigator from "@/navigation/RootNavigator";

// Prevent splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

const config = createTamagui(defaultConfig);

export default function App() {
  const colorScheme = useColorScheme();

  const [fontsLoaded] = useFonts({
    PlusJakartaSans: require("./assets/fonts/PlusJakartaSans-VariableFont_wght.ttf"),
    PlusJakartaSansBold: require("./assets/fonts/PlusJakartaSans-Bold.ttf"),
    PlusJakartaSansSemiBold: require("./assets/fonts/PlusJakartaSans-SemiBold.ttf"),
    PlusJakartaSansMedium: require("./assets/fonts/PlusJakartaSans-Medium.ttf"),
    PlusJakartaSansRegular: require("./assets/fonts/PlusJakartaSans-Regular.ttf"),
    PlusJakartaSansLight: require("./assets/fonts/PlusJakartaSans-Light.ttf"),
    PlusJakartaSansExtraLight: require("./assets/fonts/PlusJakartaSans-ExtraLight.ttf"),
  });

  React.useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TamaguiProvider config={config}>
        <ThemeProvider
          value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </ThemeProvider>
      </TamaguiProvider>
    </QueryClientProvider>
  );
}
