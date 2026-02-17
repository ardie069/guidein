import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  suspendGuide,
  unsuspendGuide,
} from "../services/guide.service";

export function useSuspendGuide() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      guideId,
      reason,
    }: {
      guideId: string;
      reason?: string;
    }) => {
      await new Promise((res) => setTimeout(res, 3000));
      return suspendGuide(guideId, reason);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["guides"] });
    },
  });
}

export function useUnsuspendGuide() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (guideId: string) => {
      await new Promise((res) => setTimeout(res, 3000));
      return unsuspendGuide(guideId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["guides"] });
    },
  });
}
