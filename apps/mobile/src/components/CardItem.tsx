import { TouchableOpacity } from "react-native";
import { View, Text, Image } from "tamagui";
import { MapPinIcon, StarIcon } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type CardItemProps = {
  data: string;
};

export default function CardItem({ data }: CardItemProps) {
  const navigation =
    useNavigation<
      NativeStackNavigationProp<{ ShowPorter: { id: string } }, "ShowPorter">
    >();

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate("ShowPorter", { id: data })}
      activeOpacity={0.7}>
      <View
        style={{
          backgroundColor: "#fff",
          flexDirection: "column",
          gap: 7,
          borderRadius: 8,
          overflow: "hidden",
          elevation: 2,
          shadowColor: "#ebebeb",
        }}>
        {/* Placeholder image */}
        <View
          style={{
            position: "relative",
          }}>
          {/* Badge */}
          <View
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              backgroundColor: "#759c31",
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 5,
              zIndex: 1,
            }}>
            <Text
              style={{
                color: "#fff",
                fontSize: 12,
                fontFamily: "PlusJakartaSansSemiBold",
              }}>
              Partner APGI
            </Text>
          </View>
          {/* Image */}
          <Image
            style={{
              borderTopWidth: 1,
              borderTopLeftRadius: 8,
              borderTopRightRadius: 8,
            }}
            source={{
              height: 200,
              uri: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            }}
          />
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 10,
          }}>
          <Text
            style={{
              fontSize: 16,
              color: "#333",
              fontFamily: "PlusJakartaSansSemiBold",
            }}>
            Nama Porter {data}
          </Text>
          {/* Placeholder rating */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
            }}>
            <Text
              style={{
                color: "#333",
                fontFamily: "PlusJakartaSansLight",
                fontSize: 12,
              }}>
              4.5
            </Text>
            <StarIcon
              size={14}
              color={"#FFD700"}
              fill="#FFD700"
              style={{ marginLeft: 4 }}
            />
          </View>
        </View>
        {/* Addon */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 10,
            paddingBottom: 10,
          }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
            }}>
            <Text
              style={{
                backgroundColor: "#e0f7e9",
                color: "#759c31",
                fontSize: 12,
                paddingHorizontal: 6,
                paddingVertical: 2,
                borderRadius: 4,
                fontFamily: "PlusJakartaSansSemiBold",
              }}>
              Masak
            </Text>
            <Text
              style={{
                backgroundColor: "#e0f7e9",
                color: "#759c31",
                fontSize: 12,
                paddingHorizontal: 6,
                paddingVertical: 2,
                borderRadius: 4,
                fontFamily: "PlusJakartaSansSemiBold",
              }}>
              Porter Professional
            </Text>
            <Text
              style={{
                backgroundColor: "#e0f7e9",
                color: "#759c31",
                fontSize: 12,
                paddingHorizontal: 6,
                paddingVertical: 2,
                borderRadius: 4,
                fontFamily: "PlusJakartaSansSemiBold",
              }}>
              Porter Professional
            </Text>
          </View>
        </View>
        {/* Location and Price */}

        {/* Location  */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 5,
            paddingHorizontal: 10,
          }}>
          <MapPinIcon size={14} />
          <Text style={{ color: "#666", fontSize: 12 }}>Malang {data}</Text>
        </View>
        {/* Price */}
        <Text
          style={{
            color: "#666",
            paddingHorizontal: 10,
            paddingBottom: 10,
          }}>
          Rp. 20.000 / hari
        </Text>
      </View>
    </TouchableOpacity>
  );
}
