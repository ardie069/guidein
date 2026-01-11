import { View, Text, Button, styled, YGroup, Image, ScrollView } from "tamagui";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { ChevronLeftIcon, MapPinIcon } from "lucide-react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type ShowScreenParams = {
  id: string;
};

export default function ShowScreen() {
  const navigation =
    useNavigation<
      NativeStackNavigationProp<{ OrderScreen: { id: string } }, "OrderScreen">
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
        }}
        onTouchEnd={() => navigation.goBack()}>
        <ChevronLeftIcon size={20} color="#000" />
      </View>

      <ScrollView
        flex={1}
        backgroundColor="#fbfbfb"
        marginTop={100}
        width="100%">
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
                        <Text key={i} style={{ fontSize: 12 }}>
                          ⭐️
                        </Text>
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
              }}>
              Porter #{id} adalah porter berpengalaman yang siap membantu Anda
              dalam perjalanan petualangan Anda. Dengan pengetahuan luas tentang
              medan lokal dan keterampilan fisik yang baik, Porter #{id} akan
              memastikan barang bawaan Anda diangkut dengan aman dan efisien,
              memungkinkan Anda untuk fokus menikmati pengalaman Anda tanpa
              khawatir tentang beban tambahan.
            </Text>
          </YGroup.Item>
        </YGroup>
      </ScrollView>

      <HoverButton onPress={() => navigation.navigate("OrderScreen", { id })}>
        <Text fontSize={16} fontWeight="bold">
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
  borderRadius: 10,
  justifyContent: "center",
  alignItems: "center",
  height: 60,
});
