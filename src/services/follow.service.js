import { httpGet, httpPost, httpDelete } from "@/lib/http";

export const followCreator = (creatorId) =>
  httpPost(`/follow/${creatorId}`);

export const unfollowCreator = (creatorId) =>
  httpDelete(`/follow/${creatorId}`);

export const getFollowStatus = (creatorId) =>
  httpGet(`/follow/status/${creatorId}`);

export const getMyFollows = () => httpGet("/follow/me");

export const getFollowerCount = (creatorId) =>
  httpGet(`/follow/count/${creatorId}`);
