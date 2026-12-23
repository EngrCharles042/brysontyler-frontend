import { useQuery } from "@tanstack/react-query";
import * as referralService from "@/services/referral.service";
import { useAuthStore } from "@/store/useAuthStore";

export const useMyReferral = () => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return useQuery({
    queryKey: ["referral-me"],
    queryFn: referralService.getMyReferral,
    enabled: isAuthenticated,
    staleTime: 60 * 1000,
  });
};

export const useReferralHistory = (page = 1) => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return useQuery({
    queryKey: ["referral-history", page],
    queryFn: () => referralService.getMyReferralHistory({ page }),
    enabled: isAuthenticated,
    staleTime: 60 * 1000,
  });
};

export const useReferrerPreview = (code) =>
  useQuery({
    queryKey: ["referrer-preview", code],
    queryFn: () => referralService.getReferrerPreview(code),
    enabled: !!code,
    staleTime: 10 * 60 * 1000,
  });
