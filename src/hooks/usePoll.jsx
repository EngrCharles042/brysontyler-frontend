import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import * as pollService from "@/services/poll.service";

export const usePoll = (contentId) =>
  useQuery({
    queryKey: ["poll", contentId],
    queryFn: () => pollService.getPoll(contentId),
    enabled: !!contentId,
    staleTime: 30 * 1000,
  });

export const useUpsertPoll = (contentId) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ question, options, endsAt }) =>
      pollService.upsertPoll({ contentId, question, options, endsAt }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["poll", contentId] });
      toast.success("Poll saved.");
    },
    onError: (err) => {
      toast.error(err?.message || "Could not save poll.");
    },
  });
};

export const useDeletePoll = (contentId) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => pollService.deletePoll(contentId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["poll", contentId] });
      toast.success("Poll removed.");
    },
    onError: (err) => {
      toast.error(err?.message || "Could not remove poll.");
    },
  });
};

export const useVotePoll = (contentId) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (optionIndex) =>
      pollService.votePoll({ contentId, optionIndex }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["poll", contentId] });
    },
    onError: (err) => {
      toast.error(err?.message || "Could not record vote.");
    },
  });
};
