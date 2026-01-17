import {
  Text,
  View,
  Input,
  styled,
  ScrollView,
  Avatar,
  YGroup,
  XStack,
  AnimatePresence,
} from "tamagui";
import CarouselComponent from "@/components/carousel";
import { Animated } from "react-native";
import { useState, useRef } from "react";
import { BellIcon } from "lucide-react-native";
import CardItem from "@/src/components/CardItem";

export default function HomeScreen() {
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
      <AnimatePresence>
        {showStickySearch && (
          <View
            key="sticky-search"
            animation="quick"
            enterStyle={{
              opacity: 0,
              y: -20,
            }}
            exitStyle={{
              opacity: 0,
              y: -20,
            }}
            opacity={1}
            y={0}
            position="absolute"
            top={0}
            left={0}
            right={0}
            backgroundColor="#fbfbfb"
            paddingTop={60}
            paddingBottom={15}
            paddingHorizontal={20}
            borderBottomWidth={1}
            borderBottomColor="#f0f0f0"
            zIndex={10}>
            <SearchBar placeholder="Mau kemana kamu ?" />
          </View>
        )}
      </AnimatePresence>

      <ScrollView flex={1} onScroll={handleScroll} scrollEventThrottle={16}>
        <YGroup
          alignSelf="center"
          gap="$4"
          style={{
            width: "90%",
            marginBottom: 20,
          }}>
          {/* Avatar and notifications */}
          <YGroup.Item>
            <View
              flexDirection="row"
              justifyContent="space-between"
              alignItems="center"
              marginTop="12%">
              <View flexDirection="row" alignItems="center" gap={10}>
                <Avatar circular size="$4">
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
                    Hello, Jhon
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      color: "#666",
                      fontFamily: "PlusJakartaSansRegular",
                    }}>
                    Selamat datang kembali!
                  </Text>
                </View>
              </View>
              <View>
                <BellIcon size={24} color="#006b46" />
              </View>
            </View>
          </YGroup.Item>

          {/* Original Search Bar */}
          <YGroup.Item>
            <View
              style={{
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}>
              <SearchBar placeholder="Mau kemana kamu ?" />
            </View>
          </YGroup.Item>

          {/* Placeholder image / slides */}
          <YGroup.Item>
            <CarouselComponent />
          </YGroup.Item>

          {/* List of Categories */}
          <YGroup.Item>
            <XStack overflow="scroll" paddingVertical={20}>
              {["Porter", "Guide", "Ojek"].map((category) => (
                <View
                  key={category}
                  style={{
                    paddingVertical: 6,
                    paddingHorizontal: 12,
                    backgroundColor: "#f0f0f0",
                    borderRadius: 20,
                    marginRight: 10,
                  }}>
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
            </XStack>
          </YGroup.Item>

          {/* List of Porters */}
          <YGroup.Item>
            <YGroup gap="$6">
              {[1, 2, 3].map((porter) => (
                <YGroup.Item key={porter}>
                  <CardItem data={"" + porter + ""} />
                </YGroup.Item>
              ))}
            </YGroup>
          </YGroup.Item>
        </YGroup>
      </ScrollView>
    </View>
  );
}

const SearchBar = styled(Input, {
  width: "100%",
  height: 40,
  borderRadius: 8,
  paddingHorizontal: 12,
  backgroundColor: "#f0f0f0",
  borderColor: "#f0f0f0",
  borderWidth: 1,
  fontSize: 14,
  fontFamily: "PlusJakartaSansRegular",
  color: "#333",
});
