import { View, Text, styled, Input, Button, YStack } from "tamagui";
import { useAuthStore, Role } from "../store";
import { useState } from "react";

export default function AuthScreens() {
  const login = useAuthStore((state) => state.login);
  const [role, setRole] = useState<Role>("user");

  return (
    <StyledAuthScreen>
      <YStack width="100%" gap="$4">
        <Text
          fontSize="$6"
          fontWeight={"bold"}
          textAlign="center"
          marginVertical={10}>
          Login Form
        </Text>
        <YStack>
          <Text fontSize="$5" color="$color3" marginBottom={7}>
            Email Address
          </Text>
          <Input placeholder="email kamu" />
        </YStack>
        <YStack>
          <Text fontSize="$5" color="$color3" marginBottom={7}>
            Password
          </Text>
          <Input placeholder="password kamu" secureTextEntry />
        </YStack>
        <Button onPress={() => login("dummy-token", role)}>Login</Button>
        <Button onPress={() => setRole(role === "user" ? "porter" : "user")}>
          Register
        </Button>
      </YStack>
    </StyledAuthScreen>
  );
}

export const StyledAuthScreen = styled(View, {
  padding: "$7",
  backgroundColor: "$background",
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
});
