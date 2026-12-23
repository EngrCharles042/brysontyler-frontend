import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import * as communityService from "@/services/community.service";
import { useAuthStore } from "@/store/useAuthStore";

export const useCommunityFeed = (page = 1) => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return useQuery({
    queryKey: ["community-feed", page],
    queryFn: () => communityService.getCommunityFeed({ page }),
    enabled: isAuthenticated,
    staleTime: 30 * 1000,
  });
};

export const useCreatorUpdates = (username, page = 1) =>
  useQuery({
    queryKey: ["community-creator", username, page],
    queryFn: () => communityService.getCreatorUpdates(username, { page }),
    enabled: !!username,
    staleTime: 30 * 1000,
  });

export const useCreateStatusPost = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: communityService.createStatusPost,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["community-feed"] });
      qc.invalidateQueries({ queryKey: ["community-creator"] });
      toast.success("Posted!");
    },
    onError: (err) => {
      toast.error(err?.message || "Could not post.");
    },
  });
};
