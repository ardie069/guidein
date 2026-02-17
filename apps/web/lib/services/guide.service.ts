import { mockGuides } from '../api/mock';
import { Guide } from '@guidein/shared';

export async function getGuides(): Promise<Guide[]> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockGuides as Guide[]);
    }, 500);
  });
}

export async function suspendGuide(
  guideId: string,
  reason?: string,
): Promise<void> {
  console.log("System Operations: Suspending Provider...", {
    guideId,
    reason,
  });

  // Di sini nanti lo panggil API asli pake axios/fetch

  return Promise.resolve();
}

export async function unsuspendGuide(
  guideId: string,
): Promise<{ success: boolean }> {
  console.log("System Operations: Activating Provider...", guideId);

  return Promise.resolve({ success: true });
}
