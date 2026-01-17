import {
  View,
  Text,
  Button,
  styled,
  YGroup,
  Image,
  ScrollView,
  Avatar,
} from "tamagui";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { ChevronLeftIcon, MapPinIcon, StarIcon } from "lucide-react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type ShowScreenParams = {
  id: string;
};

export default function ShowScreen() {
  const navigation =
    useNavigation<
      NativeStackNavigationProp<
        { CheckoutScreen: { id: string } },
        "CheckoutScreen"
      >
    >();
  const route =
    useRoute<RouteProp<{ ShowScreen: ShowScreenParams }, "ShowScreen">>();
  const { id } = route.params || {};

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
          top: 50,
          left: 10,
          borderRadius: 25,
          padding: 10,
          zIndex: 10,
          backgroundColor: "#fbfbfb",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.3,
          shadowRadius: 3,
          elevation: 5,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
        onTouchEnd={() => navigation.goBack()}>
        <ChevronLeftIcon size={20} color="#000" />
      </View>

      <ScrollView flex={1} backgroundColor="#fbfbfb" width="100%">
        {/* Content */}
        {/* Image Placeholder */}
        <Image
          source={{
            height: 350,
            uri: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          }}
          width="100%"
          marginBottom={10}
        />

        <YGroup
          alignSelf="center"
          paddingBottom={120}
          gap="$4"
          style={{
            width: "90%",
            marginBottom: 20,
          }}>
          <YGroup.Item>
            <Text
              style={{
                fontSize: 24,
                marginVertical: 10,
                color: "#333",
                fontFamily: "PlusJakartaSansSemiBold",
              }}>
              Jhon Doe Porter #{id}
            </Text>
          </YGroup.Item>

          <YGroup.Item>
            {/* Location and Rating */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}>
              {/* Location */}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginRight: 20,
                  gap: 5,
                }}>
                <MapPinIcon size={16} />
                <Text
                  style={{
                    fontSize: 14,
                    color: "#333",
                  }}>
                  Malang
                </Text>
              </View>
              {/* Rating */}
              <View
                style={{
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 5,
                }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 5,
                  }}>
                  <Text
                    style={{
                      fontSize: 14,
                      color: "#333",
                    }}>
                    4.5
                  </Text>
                  <View style={{ flexDirection: "row" }}>
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <StarIcon
                          key={i}
                          size={16}
                          fill={i < 4 ? "#FFD700" : "none"}
                          color={i < 4 ? "#FFD700" : "#CCCCCC"}
                        />
                      ))}
                  </View>
                </View>
                {/* Count Review */}
                <Text
                  style={{
                    fontSize: 12,
                    color: "#666",
                  }}>
                  (200 Reviews)
                </Text>
              </View>
            </View>
          </YGroup.Item>

          <YGroup.Item>
            <Text
              style={{
                fontSize: 14,
                color: "#333",
              }}>
              Rp. 20.000 / hari
            </Text>
          </YGroup.Item>
          {/* Services */}
          <YGroup.Item>
            <Text
              style={{
                fontSize: 18,
                marginVertical: 10,
                color: "#333",
                fontFamily: "PlusJakartaSansSemiBold",
              }}>
              Layanan yang Ditawarkan
            </Text>
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                width: "100%",
                gap: 15,
              }}>
              {["Membawa Barang", "Pendakian", "Transportasi Lokal"].map(
                (service) => (
                  <View
                    key={service}
                    style={{
                      padding: 10,
                      backgroundColor: "#e0f7f4",
                      borderRadius: 8,
                    }}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: "#006b46",
                      }}>
                      {service}
                    </Text>
                  </View>
                )
              )}
            </View>
          </YGroup.Item>

          <YGroup.Item>
            <Text
              style={{
                fontSize: 14,
                color: "#333",
                fontFamily: "PlusJakartaSansRegular",
              }}>
              Porter #{id} adalah porter berpengalaman yang siap membantu Anda
              dalam perjalanan petualangan Anda. Dengan pengetahuan luas tentang
              medan lokal dan keterampilan fisik yang baik, Porter #{id} akan
              memastikan barang bawaan Anda diangkut dengan aman dan efisien,
              memungkinkan Anda untuk fokus menikmati pengalaman Anda tanpa
              khawatir tentang beban tambahan.
            </Text>
          </YGroup.Item>

          {/* Reviews Placeholder */}
          <YGroup.Item>
            <View>
              <Text
                style={{
                  fontSize: 18,
                  marginVertical: 18,
                  color: "#333",
                  fontFamily: "PlusJakartaSansSemiBold",
                }}>
                Ulasan Pelanggan ({id})
              </Text>
              <View
                style={{
                  flexDirection: "column",
                }}>
                <View
                  style={{
                    flexDirection: "row",
                    gap: 10,
                    alignItems: "center",
                  }}>
                  <Avatar circular size="$5">
                    <Avatar.Image src="http://picsum.photos/200/300" />
                    <Avatar.Fallback backgroundColor="red" />
                  </Avatar>
                  <View>
                    <Text
                      style={{
                        fontSize: 16,
                        color: "#333",
                        fontFamily: "PlusJakartaSansSemiBold",
                      }}>
                      Jane Smith
                    </Text>
                    <View style={{ flexDirection: "row", marginVertical: 4 }}>
                      {Array(5)
                        .fill(0)
                        .map((_, i) => (
                          <StarIcon
                            key={i}
                            size={16}
                            fill={i < 5 ? "#FFD700" : "none"}
                            color={i < 5 ? "#FFD700" : "#CCCCCC"}
                          />
                        ))}
                    </View>
                  </View>
                </View>
                <Text
                  style={{
                    fontSize: 14,
                    color: "#333",
                    marginTop: 8,
                    fontFamily: "PlusJakartaSansRegular",
                  }}>
                  Porter #{id} sangat membantu dan profesional. Mereka membuat
                  perjalanan saya jauh lebih mudah dan menyenangkan!
                </Text>
              </View>
            </View>
          </YGroup.Item>
        </YGroup>
      </ScrollView>

      <HoverButton
        onPress={() => navigation.navigate("CheckoutScreen", { id })}>
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontFamily: "PlusJakartaSansSemiBold",
            width: "100%",
            textAlign: "center",
          }}>
          Checkout
        </Text>
      </HoverButton>
    </View>
  );
}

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
  fontFamily: "PlusJakartaSansSemiBold",
});
