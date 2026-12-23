import { httpGet, httpPost } from "@/lib/http";

export const createStatusPost = ({ text, image, visibility }) =>
  httpPost("/community/posts", { text, image, visibility });

export const getCommunityFeed = ({ page = 1 } = {}) =>
  httpGet(`/community/feed?page=${page}&limit=20`);

export const getCreatorUpdates = (username, { page = 1 } = {}) =>
  httpGet(`/community/creator/${encodeURIComponent(username)}?page=${page}&limit=20`);
