import { httpGet, httpPost, httpPatch } from "@/lib/http";

export const getEarningsSummary = () => httpGet("/payouts/summary");

export const getMyPayouts = () => httpGet("/payouts/mine");

export const getMyStatements = ({ page = 1, limit = 25 } = {}) =>
  httpGet(`/payouts/statements?page=${page}&limit=${limit}`);

export const requestPayout = (payload) =>
  httpPost("/payouts/request", payload);

export const cancelPayout = (id) =>
  httpPatch(`/payouts/${id}/cancel`);
