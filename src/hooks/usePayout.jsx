import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as payoutService from "@/services/payout.service";

export const useEarningsSummary = () =>
  useQuery({
    queryKey: ["earnings-summary"],
    queryFn: payoutService.getEarningsSummary,
    staleTime: 30 * 1000,
  });

export const useMyPayouts = () =>
  useQuery({
    queryKey: ["my-payouts"],
    queryFn: payoutService.getMyPayouts,
  });

export const useMyStatements = ({ page = 1, limit = 25 } = {}) =>
  useQuery({
    queryKey: ["my-statements", page, limit],
    queryFn: () => payoutService.getMyStatements({ page, limit }),
    keepPreviousData: true,
  });

export const useRequestPayout = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: payoutService.requestPayout,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["my-payouts"] });
      qc.invalidateQueries({ queryKey: ["earnings-summary"] });
    },
  });
};

export const useCancelPayout = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: payoutService.cancelPayout,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["my-payouts"] });
      qc.invalidateQueries({ queryKey: ["earnings-summary"] });
    },
  });
};
