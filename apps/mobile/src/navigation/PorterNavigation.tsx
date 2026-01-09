import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Text } from "react-native";

const Stack = createNativeStackNavigator();

export default function PorterNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="PorterHome"
        component={() => (
          <View className="flex-1 items-center justify-center">
            <Text>Porter Home</Text>
          </View>
        )}
      />
    </Stack.Navigator>
  );
}
