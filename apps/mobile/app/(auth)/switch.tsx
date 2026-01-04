import { useState } from "react";
import { Image } from "@/components/ui/image";
import { Link, LinkText } from "@/components/ui/link";
import { Button, ButtonText, ButtonSpinner } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { View } from "react-native";
import { HStack } from "@/components/ui/hstack";
import { useRouter } from "expo-router";
import { Box } from "@/components/ui/box";
import { VStack } from "@/components/ui/vstack";
import { Fab, FabLabel } from "@/components/ui/fab";
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import { Icon, CloseIcon } from "@/components/ui/icon";

export default function SwitchScreen() {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <View className="">
      <Image
        alt="Img1"
        source={{
          uri: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        }}
        className="w-full h-full object-cover"
      />
      <Fab
        size="sm"
        placement="top left"
        className="top-14"
        onPress={() => setOpen(true)}>
        <FabLabel>Bahasa</FabLabel>
      </Fab>
      <VStack className="absolute bottom-28 left-0 right-0 p-5" space="lg">
        <Button>
          <ButtonText>Login</ButtonText>
        </Button>
        <HStack space="sm" className="items-center justify-center">
          <Text>Belum punya akun ?</Text>
          <Link>
            <LinkText>Daftar</LinkText>
          </Link>
        </HStack>
      </VStack>
      <Modal
        isOpen={open}
        onClose={() => {
          setOpen(false);
        }}
        size="md">
        <ModalBackdrop />
        <ModalContent>
          <ModalHeader>
            <ModalCloseButton>
              <Icon as={CloseIcon} />
            </ModalCloseButton>
          </ModalHeader>
          <ModalBody>
            <Text>This is the modal body. You can add any content here.</Text>
          </ModalBody>
          <ModalFooter>
            <Button
              variant="outline"
              action="secondary"
              className="mr-3"
              onPress={() => {
                setOpen(false);
              }}>
              <ButtonText>Cancel</ButtonText>
            </Button>
            <Button
              onPress={() => {
                setOpen(false);
              }}>
              <ButtonText>Save</ButtonText>
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </View>
  );
}
