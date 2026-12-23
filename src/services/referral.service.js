import { httpGet } from "@/lib/http";

export const getMyReferral = () => httpGet("/referrals/me");

export const getMyReferralHistory = ({ page = 1 } = {}) =>
  httpGet(`/referrals/me/history?page=${page}&limit=25`);

export const getReferrerPreview = (code) =>
  httpGet(`/referrals/preview/${encodeURIComponent(code)}`);
