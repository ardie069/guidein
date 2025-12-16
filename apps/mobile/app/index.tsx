import { Redirect } from "expo-router";
import { useAuth } from "@/contexts/auth-context";

export default function Index() {
  const { user, loading } = useAuth();

  if (loading) {
    return null;
  }

  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  switch (user.role_active) {
    case "PARTNER":
      return <Redirect href="/partner" />;
    case "CUSTOMER":
      return <Redirect href="/customer" />;
    case "DRIVER":
      return <Redirect href="/driver" />;
    default:
      return <Redirect href="/(auth)/login" />;
  }
}
