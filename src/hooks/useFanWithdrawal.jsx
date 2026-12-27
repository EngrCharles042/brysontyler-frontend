import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as svc from "@/services/fanWithdrawal.service";

export const useFanWithdrawalSummary = () =>
  useQuery({
    queryKey: ["fan-withdrawal-summary"],
    queryFn: svc.getFanWithdrawalSummary,
    staleTime: 30 * 1000,
  });

export const useMyFanWithdrawals = () =>
  useQuery({
    queryKey: ["my-fan-withdrawals"],
    queryFn: svc.getMyFanWithdrawals,
  });

export const useRequestFanWithdrawal = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: svc.requestFanWithdrawal,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fan-withdrawal-summary"] });
      qc.invalidateQueries({ queryKey: ["my-fan-withdrawals"] });
      qc.invalidateQueries({ queryKey: ["fan-wallet"] });
      qc.invalidateQueries({ queryKey: ["me"] });
    },
  });
};

export const useCancelFanWithdrawal = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: svc.cancelFanWithdrawal,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fan-withdrawal-summary"] });
      qc.invalidateQueries({ queryKey: ["my-fan-withdrawals"] });
      qc.invalidateQueries({ queryKey: ["fan-wallet"] });
      qc.invalidateQueries({ queryKey: ["me"] });
    },
  });
};
