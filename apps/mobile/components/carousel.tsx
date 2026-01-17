import { Image } from "tamagui";
import { Dimensions, View } from "react-native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Carousel from "react-native-reanimated-carousel";
import { useNavigation } from "@react-navigation/native";

const { width: screenWidth } = Dimensions.get("window");
const PARENT_WIDTH_PERCENT = 0.9;
const containerWidth = screenWidth * PARENT_WIDTH_PERCENT;

type RootStackParamList = {
  ShowPorter: { id: number };
};

export default function CarouselComponent() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <View
      style={{
        width: containerWidth,
        overflow: "hidden",
        borderRadius: 8,
      }}>
      <Carousel
        loop
        width={screenWidth}
        height={170}
        autoPlay={true}
        autoPlayInterval={4000}
        data={[1, 2, 3]}
        scrollAnimationDuration={1000}
        renderItem={({ index }) => (
          <View
            style={{
              flex: 1,
              position: "relative",
            }}
            onTouchEnd={() =>
              navigation.navigate("ShowPorter", { id: index + 1 })
            }>
            <Image
              style={{
                borderRadius: 8,
                overflow: "hidden",
                elevation: 2,
                shadowColor: "#ebebeb",
                objectFit: "cover",
              }}
              source={{
                width: containerWidth,
                height: 170,
                uri: `https://plus.unsplash.com/premium_photo-1661964304872-7b715cf38cd1?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D`,
              }}
            />
          </View>
        )}
      />
    </View>
  );
}
