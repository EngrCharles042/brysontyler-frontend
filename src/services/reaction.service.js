import { httpGet, httpPost } from "@/lib/http";

export const getReactions = (contentId) =>
  httpGet(`/reactions/content/${contentId}`);

export const setReaction = ({ contentId, type }) =>
  httpPost(`/reactions/content/${contentId}`, { type });
