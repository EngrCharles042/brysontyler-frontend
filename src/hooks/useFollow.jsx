import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as followService from "@/services/follow.service";
import { useAuthStore } from "@/store/useAuthStore";

export const useFollowStatus = (creatorId) => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: ["follow-status", creatorId],
    queryFn: () => followService.getFollowStatus(creatorId),
    enabled: !!creatorId && isAuthenticated,
    staleTime: 30 * 1000,
  });
};

export const useFollowerCount = (creatorId) =>
  useQuery({
    queryKey: ["follower-count", creatorId],
    queryFn: () => followService.getFollowerCount(creatorId),
    enabled: !!creatorId,
    staleTime: 60 * 1000,
  });

export const useMyFollows = () => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return useQuery({
    queryKey: ["my-follows"],
    queryFn: followService.getMyFollows,
    enabled: isAuthenticated,
    staleTime: 60 * 1000,
  });
};

export const useToggleFollow = (creatorId) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (currentlyFollowing) =>
      currentlyFollowing
        ? followService.unfollowCreator(creatorId)
        : followService.followCreator(creatorId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["follow-status", creatorId] });
      qc.invalidateQueries({ queryKey: ["follower-count", creatorId] });
      qc.invalidateQueries({ queryKey: ["my-follows"] });
    },
  });
};
