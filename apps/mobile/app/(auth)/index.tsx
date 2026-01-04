import React, { useState } from "react";
import { View } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import { Image } from "@/components/ui/image";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import PagerView from "react-native-pager-view";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

const slideImages: { uri: string; title: string; description: string }[] = [
  {
    uri: "https://images.unsplash.com/photo-1666887865297-4a7fc8d00f45?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Cari Porter/Guide",
    description: "Cari temen liburan terpecaya dan aman",
  },
  {
    uri: "https://images.unsplash.com/photo-1682406552724-2d61f6ff767b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Open Trip",
    description: "Nyari open trip dengan mudah",
  },
  {
    uri: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Ojek",
    description: "Pesen Ojek tanpa ribet",
  },
];

export default function WelcomeScreen() {
  const [page, setPage] = useState(0);
  return (
    <SafeAreaView style={{ flex: 1, position: "relative" }}>
      <Button
        className="absolute top-12 right-5 text-white z-10"
        size="sm"
        onPress={() => {
          router.push("/(auth)/login");
        }}>
        <ButtonText>Skip</ButtonText>
      </Button>
      <PagerView
        style={{ flex: 1, width: "100%", height: "100%" }}
        initialPage={0}
        onPageSelected={(e) => setPage(e.nativeEvent.position)}>
        {slideImages.map((image, index) => (
          <VStack
            key={index}
            className="flex-[1] justify-center items-center relative z-0">
            <Image
              alt={image.title}
              source={{ uri: image.uri }}
              className="w-full h-full object-cover"
            />
            <Box className="absolute bottom-10 left-0 right-0 p-5">
              <Text className="text-white text-3xl font-bold">
                {image.title}
              </Text>
              <Text className="text-white">{image.description}</Text>
              {index + 1 === slideImages.length ? (
                <Button
                  className="mt-5 text-black"
                  size="lg"
                  onPress={() => {
                    router.push("/(auth)/switch");
                  }}>
                  <ButtonText>Gas Liburan</ButtonText>
                </Button>
              ) : null}
            </Box>
          </VStack>
        ))}
      </PagerView>

      {/* Slide indicators (dots) */}
      <Box
        style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          right: 0,
          alignItems: "center",
        }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {slideImages.map((_, i) => (
            <View
              key={i}
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                marginHorizontal: 6,
                backgroundColor: page === i ? "#fff" : "rgba(255,255,255,0.35)",
              }}
            />
          ))}
        </View>
      </Box>
    </SafeAreaView>
  );
}
