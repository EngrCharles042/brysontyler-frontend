import { httpGet, httpPost, httpPatch } from "@/lib/http";

export const getFanWithdrawalSummary = () =>
  httpGet("/fan/withdrawals/summary");

export const getMyFanWithdrawals = () =>
  httpGet("/fan/withdrawals/mine");

export const requestFanWithdrawal = (payload) =>
  httpPost("/fan/withdrawals/request", payload);

export const cancelFanWithdrawal = (id) =>
  httpPatch(`/fan/withdrawals/${id}/cancel`);
