import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import * as reactionService from "@/services/reaction.service";

export const useReactions = (contentId) =>
  useQuery({
    queryKey: ["reactions", contentId],
    queryFn: () => reactionService.getReactions(contentId),
    enabled: !!contentId,
    staleTime: 30 * 1000,
  });

export const useSetReaction = (contentId) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (type) => reactionService.setReaction({ contentId, type }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reactions", contentId] });
    },
    onError: (err) => {
      toast.error(err?.message || "Could not react.");
    },
  });
};
