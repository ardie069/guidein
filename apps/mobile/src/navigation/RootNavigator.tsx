import { NavigationIndependentTree } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuthStore } from "@/src/modules/auth/store";
import AuthNavigation from "./AuthNavigation";
import UserNavigation from "./UserNavigation";
import PorterNavigation from "./PorterNavigation";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { isAuthenticated, role } = useAuthStore();

  return (
    <NavigationIndependentTree>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigation} />
        ) : role === "porter" ? (
          <Stack.Screen name="Porter" component={PorterNavigation} />
        ) : (
          <Stack.Screen name="User" component={UserNavigation} />
        )}
      </Stack.Navigator>
    </NavigationIndependentTree>
  );
}
