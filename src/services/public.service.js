import { httpGet } from "@/lib/http";

export const getPublicProfile = (username) =>
  httpGet(`/auth/public/profile/${username}`);

export const getPublicStats = () =>
  httpGet("/public/stats");

export const getPublicCreators = (limit = 12) =>
  httpGet(`/public/creators?limit=${limit}`);

export const getPublicLive = () =>
  httpGet("/public/live");
