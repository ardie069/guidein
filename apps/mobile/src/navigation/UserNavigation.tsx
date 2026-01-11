import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../modules/user/screens/HomeScreen";
import ShowScreen from "../modules/user/screens/ShowScreen";
import OrderScreen from "../modules/user/screens/OrderScreen";
import CheckoutScreen from "../modules/user/screens/CheckoutScreen";

const Stack = createNativeStackNavigator();

export default function UserNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="UserHome" component={HomeScreen} />
      <Stack.Screen name="ShowPorter" component={ShowScreen} />
      <Stack.Screen name="OrderScreen" component={OrderScreen} />
      <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} />
    </Stack.Navigator>
  );
}
