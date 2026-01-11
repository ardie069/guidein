import { View, Text, Input } from "tamagui";
import { useNavigation } from "@react-navigation/native";
import { MoveRightIcon } from "lucide-react-native";

export default function CheckoutScreen() {
  const navigation = useNavigation();
  return (
    <View flex={1} alignItems="center" justifyContent="center">
      {/* Back Button */}
      <View
        style={{
          position: "absolute",
          top: 40,
          left: 20,
          backgroundColor: "#000",
          borderRadius: 25,
          padding: 10,
        }}
        onTouchEnd={() => navigation.goBack()}>
        <MoveRightIcon
          size={24}
          style={{ transform: [{ rotate: "180deg" }] }}
        />
      </View>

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
          Konfirmasi pembayaran
        </Text>
        {/* Input Date */}
        <View style={{ marginTop: 20 }}>
          <Text style={{ marginBottom: 10, color: "#000" }}>
            Tanggal Pemesanan
          </Text>
          <Input
            placeholder="Pilih Tanggal"
            style={{
              width: "100%",
              height: 40,
              borderColor: "#ccc",
              borderWidth: 1,
              borderRadius: 5,
              paddingHorizontal: 10,
              color: "#000",
            }}
          />
        </View>

        {/* Assembly Point */}
        <View style={{ marginTop: 20 }}>
          <Text style={{ marginBottom: 10, color: "#000" }}>
            Assembly Point
          </Text>
          <Input
            placeholder="Pilih Assembly Point"
            style={{
              width: "100%",
              height: 40,
              borderColor: "#ccc",
              borderWidth: 1,
              borderRadius: 5,
              paddingHorizontal: 10,
              color: "#000",
            }}
          />
        </View>

        {/* Summary of Order */}
        <View style={{ marginTop: 30, flexDirection: "column" }}>
          <Text color="black" fontSize={18} fontWeight="bold" marginBottom={25}>
            Porter Anda
          </Text>
          {/* Detail Items */}

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 10,
            }}>
            {/* Profile */}
            <View
              style={{
                width: 80,
                height: 80,
                backgroundColor: "#ccc",
              }}
            />
            <View>
              <Text>Jhon Doe</Text>
              <Text>Malang</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
