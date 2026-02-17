import { mockGuides } from "@/lib/api/mock";
import type { Guide, GuideStatus } from "@guidein/shared";

export async function fetchGuides(): Promise<Guide[]> {
  return Promise.resolve(mockGuides);
}

export async function createGuide(data: {
  name: string;
  status: GuideStatus;
}): Promise<void> {
  console.log("CREATE GUIDE", data);
  return Promise.resolve();
}

export async function updateGuide(
  id: string,
  data: {
    name: string;
    status: GuideStatus;
  }
): Promise<void> {
  console.log("UPDATE GUIDE", id, data);
  return Promise.resolve();
}
