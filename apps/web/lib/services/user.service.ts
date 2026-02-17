import { mockUsers } from "../api/mock";
import { User, UserSchema } from "@guidein/shared";

export async function fetchUsers(): Promise<User[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const validatedUsers = UserSchema.array().parse(mockUsers);
      resolve(validatedUsers);
    }, 500);
  });
}

export async function suspendUser(userId: string, reason?: string) {
  console.log("System Operations: Suspending User...", { userId, reason });
  return Promise.resolve();
}

export async function unsuspendUser(userId: string) {
  console.log("System Operations: Activating User...", userId);
  return Promise.resolve();
}
