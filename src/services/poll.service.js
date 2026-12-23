import { httpGet, httpPost, httpPut, httpDelete } from "@/lib/http";

export const getPoll = (contentId) =>
  httpGet(`/polls/content/${contentId}`);

export const upsertPoll = ({ contentId, question, options, endsAt }) =>
  httpPut(`/polls/content/${contentId}`, { question, options, endsAt });

export const deletePoll = (contentId) =>
  httpDelete(`/polls/content/${contentId}`);

export const votePoll = ({ contentId, optionIndex }) =>
  httpPost(`/polls/content/${contentId}/vote`, { optionIndex });
