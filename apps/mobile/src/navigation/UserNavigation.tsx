import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Text } from "react-native";

const Stack = createNativeStackNavigator();

export default function UserNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="UserHome"
        component={() => (
          <View className="flex-1 items-center justify-center">
            <Text>User Home (Pendaki)</Text>
          </View>
        )}
      />
    </Stack.Navigator>
  );
}
