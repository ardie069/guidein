import { VStack } from "@/components/ui/vstack";
import { Box } from "@/components/ui/box";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { SearchIcon, FavouriteIcon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { HStack } from "@/components/ui/hstack";
import { Button, ButtonIcon } from "@/components/ui/button";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconButton } from "@/components/custom/IconButton";
import { BoxIcon } from "lucide-react-native";

const menus: { name: string; icon: React.ReactNode }[] = [
  {
    name: "Trip",
    icon: <BoxIcon className="h-3" />,
  },
  {
    name: "Porter",
    icon: <BoxIcon />,
  },
  {
    name: "Guide",
    icon: <BoxIcon />,
  },
  {
    name: "Driver",
    icon: <BoxIcon />,
  },
];

export default function CustomerScreen() {
  return (
    <SafeAreaView edges={["bottom", "left", "right"]}>
      <ScrollView>
        <VStack className="p-5">
          <Box className="bg-pink-600 h-80 absolute top-0 left-0 right-0"></Box>

          <Box className="px-7 mt-9">
            <Input size="md" className="rounded-full p-3 h-auto">
              <InputSlot>
                <InputIcon as={SearchIcon} />
              </InputSlot>
              <InputField
                placeholder="Ayo Liburan !"
                className="w-10/12 text-center"
              />
            </Input>
          </Box>
          <Box className="p-4 mt-14">
            <Box>
              <Text className="text-3xl">Mau liburan </Text>
              <Text className="text-3xl">kemana lagi kita ?</Text>
            </Box>
            <Box className="mt-5 bg-white rounded-2xl flex flex-row justify-between p-4">
              {menus.map((menu, index) => (
                <IconButton
                  key={index}
                  icon={menu.icon}
                  label={menu.name}
                  onPress={() => {}}
                  className="w-14 h-14 flex items-center justify-center gap-1"
                />
              ))}
            </Box>
          </Box>

          <Box className="my-10">
            <Text className="font-jakarta text-lg font-semibold">
              Flash Sale Trip 🔥
            </Text>
            <HStack className="gap-5">
              {Array.from({ length: 10 }).map((_, index) => (
                <Box key={index} className="flex flex-col gap-5 mt-10">
                  <Box className="w-40 h-40 bg-gray-200 rounded-md relative">
                    <Button className="absolute top-2 right-2 bg-pink-600 rounded-full h-5! w-5">
                      <ButtonIcon as={FavouriteIcon} />
                    </Button>
                  </Box>
                  <Box>
                    <Text className="font-jakarta text-sm font-semibold">
                      Gunung {index + 1}
                    </Text>
                  </Box>
                </Box>
              ))}
            </HStack>
          </Box>
          <Box className="my-10">
            <Text className="font-jakarta text-lg font-semibold">
              Cari Porter 🥾
            </Text>
            <HStack className="gap-5">
              {Array.from({ length: 10 }).map((_, index) => (
                <Box key={index} className="flex flex-col gap-5 mt-10">
                  <Box className="w-40 h-40 bg-gray-200 rounded-md relative">
                    <Button className="absolute top-2 right-2 bg-pink-600 rounded-full h-5! w-5">
                      <ButtonIcon as={FavouriteIcon} />
                    </Button>
                  </Box>
                  <Box>
                    <Text className="font-jakarta text-sm font-semibold">
                      Gunung {index + 1}
                    </Text>
                  </Box>
                </Box>
              ))}
            </HStack>
          </Box>
        </VStack>
      </ScrollView>
    </SafeAreaView>
  );
}
