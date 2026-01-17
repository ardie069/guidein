import { ChevronLeftIcon } from "lucide-react-native";
import { Button, Text, View, styled } from "tamagui";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

export default function OrderScreen() {
  const navigation =
    useNavigation<
      NativeStackNavigationProp<
        { CheckoutScreen: { id: string } },
        "CheckoutScreen"
      >
    >();
  return (
    <View flex={1} alignItems="center" justifyContent="center">
      {/* Back Button */}
      <View
        style={{
          position: "absolute",
          top: 40,
          left: 20,

          borderRadius: 25,
          padding: 10,
        }}
        onTouchEnd={() => navigation.goBack()}>
        <ChevronLeftIcon size={24} color="#000" />
      </View>

      {/* List of Payments Method */}
      <View
        style={{
          width: "90%",
          minHeight: 200,
          flexDirection: "column",
          marginTop: 160,
          flexGrow: 1,
        }}>
        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
            marginBottom: 20,
            color: "#000",
          }}>
          Pilih Metode Pembayaran
        </Text>
        <View
          style={{
            flexDirection: "column",
            gap: 10,
          }}>
          {Array.from({ length: 5 }).map((_, index) => (
            <ListItem key={index}>
              {/* Placeholder Icon logo bank */}
              <View
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: "#ccc",
                  marginRight: 10,
                }}
              />
              <Text
                style={{
                  flexGrow: 1,
                  fontSize: 16,
                  color: "#000",
                }}>
                Bank {index + 1}
              </Text>
            </ListItem>
          ))}
        </View>
      </View>

      {/* Hover Button Continue */}
      <HoverButton onPress={() => alert("Pembayaran Diproses")}>
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontFamily: "PlusJakartaSansSemiBold",
          }}>
          Lanjutkan Pembayaran
        </Text>
      </HoverButton>
    </View>
  );
}

const ListItem = styled(View, {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  borderWidth: 1,
  borderColor: "#ddd",
  padding: 10,
  borderRadius: 8,
});

const HoverButton = styled(Button, {
  position: "absolute",
  bottom: 30,
  width: "90%",
  backgroundColor: "#006b46",
  color: "#fff",
  paddingVertical: 15,
  borderRadius: 50,
  justifyContent: "center",
  alignItems: "center",
  height: 60,
  elevation: 5,
  shadowColor: "#000",
});
