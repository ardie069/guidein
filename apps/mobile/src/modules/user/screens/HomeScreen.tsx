import { Text, View, Input, styled, Button, ScrollView, Image } from "tamagui";
import { useNavigation } from "@react-navigation/native";
import CarouselComponent from "@/components/carousel";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { TouchableOpacity, Animated } from "react-native";
import { useState, useRef } from "react";
import { StarIcon, MapPinIcon, HeartIcon } from "lucide-react-native";

type RootStackParamList = {
  ShowPorter: { id: number };
};

export default function HomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [showStickySearch, setShowStickySearch] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    {
      useNativeDriver: false,
      listener: (event: any) => {
        const offsetY = event.nativeEvent.contentOffset.y;
        // Show sticky search when scrolled past 150px
        if (offsetY > 150 && !showStickySearch) {
          setShowStickySearch(true);
        } else if (offsetY <= 150 && showStickySearch) {
          setShowStickySearch(false);
        }
      },
    }
  );

  return (
    <View flex={1} backgroundColor="#fbfbfb">
      {/* Sticky Search Bar - only visible when scrolled */}
      {showStickySearch && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            backgroundColor: "#fbfbfb",
            paddingTop: 20,
            paddingBottom: 15,
            paddingHorizontal: 20,
            borderBottomWidth: 1,
            borderBottomColor: "#f0f0f0",
            zIndex: 10,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 5,
          }}>
          <SearchBar placeholder="Mau kemana kamu?" />
        </View>
      )}

      <ScrollView flex={1} onScroll={handleScroll} scrollEventThrottle={16}>
        <View flex={1} alignItems="center" paddingTop={20} paddingBottom={40}>
          {/* Original Search Bar */}
          <View
            style={{
              minHeight: 150,
              flexDirection: "column",
              width: "90%",
              justifyContent: "center",
              alignItems: "center",
            }}>
            <SearchBar placeholder="Mau kemana kamu?" />
          </View>
          {/* Placeholder image / slides */}
          <View
            style={{
              height: 200,
              width: "100%",
            }}>
            <CarouselComponent />
          </View>
          {/* List of Categories */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              width: "50%",
              marginVertical: 40,
            }}>
            {["Porter", "Guide", "Ojek"].map((category) => (
              <View key={category} alignItems="center" gap={5}>
                <CircleButton>
                  <HeartIcon size={24} color="#fff" />
                </CircleButton>
                <Text
                  style={{
                    color: "#575757",
                    fontSize: 12,
                    fontFamily: "PlusJakartaSansSemiBold",
                  }}>
                  {category}
                </Text>
              </View>
            ))}
          </View>
          {/* List of Porters */}
          <View
            style={{
              width: "90%",
              minHeight: 200,
              flexDirection: "column",
              flexGrow: 1,
              gap: 10,
            }}>
            {[1, 2, 3].map((porter) => (
              <TouchableOpacity
                key={porter}
                onPress={() =>
                  navigation.navigate("ShowPorter", { id: porter })
                }
                activeOpacity={0.7}>
                <View
                  style={{
                    backgroundColor: "#fff",
                    marginVertical: 10,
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
                        backgroundColor: "#036d3f",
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
                      Nama Porter {porter}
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
                          color: "#036d3f",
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
                          color: "#036d3f",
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
                          color: "#036d3f",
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
                    <Text style={{ color: "#666", fontSize: 12 }}>
                      Malang {porter}
                    </Text>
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
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const SearchBar = styled(Input, {
  width: "100%",
  paddingLeft: 14,
  color: "#575757",
  borderRadius: 20,
  borderWidth: 1,
  borderColor: "#f5f5f5",
  fontSize: 16,
  backgroundColor: "#fff",
  placeholderTextColor: "#999",
});

const CircleButton = styled(Button, {
  width: 50,
  height: 50,
  borderRadius: 25,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#006b46",
});
