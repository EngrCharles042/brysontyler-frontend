import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getKYCStatus,
  restartKYC,
  updateCreatorProfile,
} from "@/services/kyc.service";

export const useRestartKYC = () =>
  useMutation({
    mutationFn: restartKYC,
  });

export const useKYCStatus = ({ enabled = true, poll = false } = {}) =>
  useQuery({
    queryKey: ["kyc-status"],
    queryFn: getKYCStatus,
    enabled,
    refetchInterval: poll ? 5000 : false,
    refetchOnWindowFocus: true,
  });

export const useUpdateCreatorProfile = () =>
  useMutation({
    mutationFn: updateCreatorProfile,
  });