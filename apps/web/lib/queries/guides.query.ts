import { useQuery } from "@tanstack/react-query";
import { getGuides } from "../services/guide.service";

export function useGuides() {
  return useQuery({
    queryKey: ["guides"],
    queryFn: getGuides,
    staleTime: 1000 * 60 * 5,
  });
}
