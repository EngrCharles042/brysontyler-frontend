import { httpGet, httpPatch, httpPost } from "@/lib/http";

export const restartKYC = (payload) =>
    httpPost("/kyc/restart", payload);

export const getKYCStatus = () =>
  httpGet("/kyc/status");

export const updateCreatorProfile = (payload) =>
  httpPatch("/kyc/creator-profile", payload);