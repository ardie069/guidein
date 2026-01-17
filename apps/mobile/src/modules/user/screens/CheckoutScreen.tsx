import {
  View,
  Text,
  YGroup,
  ScrollView,
  ListItem,
  Button,
  Input,
} from "tamagui";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { Platform, Pressable } from "react-native";
import {
  MoveRightIcon,
  ForkKnifeCrossedIcon,
  MapPinCheckIcon,
  StarIcon,
  CalendarIcon,
} from "lucide-react-native";

const addonsItem = [
  { name: "Makan", icon: ForkKnifeCrossedIcon },
  { name: "Penginapan", icon: MapPinCheckIcon },
  { name: "Transportasi", icon: StarIcon },
];

export default function CheckoutScreen() {
  const navigation = useNavigation();
  const [date, setDate] = useState<Date>(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const onDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };
  return (
    <View
      flex={1}
      alignItems="center"
      justifyContent="center"
      backgroundColor="#fbfbfb">
      {/* Back Button */}
      <View
        style={{
          position: "absolute",
          top: 40,
          left: 20,
          backgroundColor: "#000",
          borderRadius: 25,
          padding: 10,
          zIndex: 10,
        }}
        onTouchEnd={() => navigation.goBack()}>
        <MoveRightIcon
          size={24}
          style={{ transform: [{ rotate: "180deg" }] }}
        />
      </View>

      <ScrollView flex={1} backgroundColor="#fbfbfb" width="100%">
        <YGroup
          alignSelf="center"
          paddingVertical={120}
          gap="$3"
          style={{
            width: "90%",
            marginBottom: 20,
          }}>
          <YGroup.Item>
            <View>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                  color: "#000",
                  fontFamily: "PlusJakartaSansSemiBold",
                }}>
                Konfirmasi pembayaran
              </Text>
            </View>
          </YGroup.Item>

          <YGroup.Item>
            {/* Input Date */}
            <View>
              <Text
                style={{
                  marginBottom: 10,
                  color: "#000",
                  fontFamily: "PlusJakartaSansRegular",
                }}>
                Tanggal Pemesanan
              </Text>
              <Pressable onPress={() => setShowDatePicker(true)}>
                <View
                  flexDirection="row"
                  alignItems="center"
                  justifyContent="space-between"
                  style={{
                    width: "100%",
                    height: 40,
                    borderColor: "#ccc",
                    borderWidth: 1,
                    borderRadius: 5,
                    paddingHorizontal: 10,
                  }}>
                  <Text
                    style={{
                      color: "#000",
                      fontFamily: "PlusJakartaSansRegular",
                    }}>
                    {formatDate(date)}
                  </Text>
                  <CalendarIcon size={20} color="#666" />
                </View>
              </Pressable>
              {showDatePicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  onChange={onDateChange}
                  minimumDate={new Date()}
                />
              )}
            </View>
          </YGroup.Item>

          <YGroup.Item>
            {/* Assembly Point */}
            <View>
              <Text
                style={{
                  marginBottom: 10,
                  color: "#000",
                  fontFamily: "PlusJakartaSansRegular",
                }}>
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
          </YGroup.Item>

          <YGroup.Item>
            {/* Summary of Order */}
            <View style={{ marginTop: 30, flexDirection: "column" }}>
              <Text
                color="black"
                fontSize={18}
                fontWeight="bold"
                marginBottom={25}>
                Porter Anda
              </Text>
              {/* Detail Items */}

              <View
                style={{
                  flexDirection: "row",
                  gap: 15,
                  marginBottom: 10,
                  alignItems: "center",
                }}>
                {/* Profile */}
                <View
                  style={{
                    width: 60,
                    height: 60,
                    backgroundColor: "#ccc",
                  }}
                />
                <View>
                  <Text
                    style={{
                      fontFamily: "PlusJakartaSansSemiBold",
                      color: "#000",
                    }}>
                    Jhon Doe
                  </Text>
                  <Text
                    style={{
                      fontFamily: "PlusJakartaSansRegular",
                      color: "#000",
                    }}>
                    Malang
                  </Text>
                </View>
              </View>

              <Text
                color="black"
                fontSize={16}
                fontWeight="bold"
                marginVertical={10}>
                Layanan Tambahan
              </Text>
              {/* Addons */}
              {addonsItem.map((item, index) => (
                <ListItem
                  key={index}
                  style={{
                    backgroundColor: "transparent",

                    fontFamily: "PlusJakartaSansRegular",
                  }}
                  color="black"
                  hoverTheme
                  icon={item.icon}>
                  {item.name}
                </ListItem>
              ))}
            </View>
          </YGroup.Item>

          <YGroup.Item>
            {/* Total Price */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: 30,
              }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "bold",
                  color: "#000",
                  fontFamily: "PlusJakartaSansSemiBold",
                }}>
                Total Harga
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "bold",
                  color: "#000",
                  fontFamily: "PlusJakartaSansSemiBold",
                }}>
                Rp 1.500.000
              </Text>
            </View>
          </YGroup.Item>
        </YGroup>
      </ScrollView>
    </View>
  );
}
