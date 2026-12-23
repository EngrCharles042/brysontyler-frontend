import { httpGet } from "@/lib/http";

export const getPublicProfile = (username) =>
  httpGet(`/auth/public/profile/${username}`);

export const getPublicStats = () =>
  httpGet("/public/stats");

export const getPublicCreators = (limit = 12) =>
  httpGet(`/public/creators?limit=${limit}`);

export const getPublicLive = () =>
  httpGet("/public/live");

export const getPublicSearch = ({ q = "", category, mediaType, limit = 24 } = {}) => {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category && category !== "All") params.set("category", category);
  if (mediaType && mediaType !== "all") params.set("mediaType", mediaType);
  params.set("limit", String(limit));
  return httpGet(`/public/search?${params.toString()}`);
};

export const getPublicCategories = () =>
  httpGet("/public/categories");
