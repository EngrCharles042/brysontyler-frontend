import { useQuery } from "@tanstack/react-query";
import * as publicService from "@/services/public.service";

export const usePublicProfile = (username) =>
  useQuery({
    queryKey: ["public-profile", username],
    queryFn: () =>
      publicService.getPublicProfile(username),
    enabled: !!username,
  });

export const usePublicStats = () =>
  useQuery({
    queryKey: ["public-stats"],
    queryFn: publicService.getPublicStats,
    staleTime: 5 * 60 * 1000,
  });

export const usePublicCreators = (limit = 12) =>
  useQuery({
    queryKey: ["public-creators", limit],
    queryFn: () => publicService.getPublicCreators(limit),
    staleTime: 5 * 60 * 1000,
  });

export const usePublicLive = () =>
  useQuery({
    queryKey: ["public-live"],
    queryFn: publicService.getPublicLive,
    refetchInterval: 60 * 1000,
  });

export const usePublicSearch = (params) =>
  useQuery({
    queryKey: ["public-search", params],
    queryFn: () => publicService.getPublicSearch(params),
    keepPreviousData: true,
    staleTime: 60 * 1000,
  });

export const usePublicCategories = () =>
  useQuery({
    queryKey: ["public-categories"],
    queryFn: publicService.getPublicCategories,
    staleTime: 10 * 60 * 1000,
  });
