import { httpGet, httpPost, httpDelete } from "@/lib/http";

export const listComments = (contentId, { page = 1, limit = 30 } = {}) =>
  httpGet(`/comments/content/${contentId}?page=${page}&limit=${limit}`);

export const createComment = ({ contentId, text, parentId }) =>
  httpPost(`/comments/content/${contentId}`, { text, parentId });

export const deleteComment = (id) => httpDelete(`/comments/${id}`);

export const toggleLikeComment = (id) => httpPost(`/comments/${id}/like`);
