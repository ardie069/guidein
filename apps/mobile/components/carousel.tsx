import { Image } from "tamagui";
import { Dimensions, View } from "react-native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Carousel from "react-native-reanimated-carousel";
import { useNavigation } from "@react-navigation/native";

const { width: screenWidth } = Dimensions.get("window");

type RootStackParamList = {
  ShowPorter: { id: number };
};

export default function CarouselComponent() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <Carousel
      loop
      width={screenWidth}
      height={200}
      autoPlay={true}
      autoPlayInterval={3000}
      data={[1, 2, 3]}
      scrollAnimationDuration={1000}
      renderItem={({ index }) => (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            marginHorizontal: 5,
          }}
          onTouchEnd={() =>
            navigation.navigate("ShowPorter", { id: index + 1 })
          }>
          <Image
            source={{
              width: screenWidth,
              height: 200,
              uri: `https://plus.unsplash.com/premium_photo-1661964304872-7b715cf38cd1?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D`,
            }}
          />
        </View>
      )}
    />
  );
}
