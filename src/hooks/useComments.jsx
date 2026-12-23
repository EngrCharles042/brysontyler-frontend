import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import * as commentService from "@/services/comment.service";

export const useComments = (contentId) =>
  useQuery({
    queryKey: ["comments", contentId],
    queryFn: () => commentService.listComments(contentId),
    enabled: !!contentId,
    staleTime: 30 * 1000,
  });

export const useCreateComment = (contentId) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ text, parentId }) =>
      commentService.createComment({ contentId, text, parentId }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["comments", contentId] });
    },
    onError: (err) => {
      toast.error(err?.message || "Could not post comment.");
    },
  });
};

export const useDeleteComment = (contentId) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => commentService.deleteComment(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["comments", contentId] });
      toast.success("Comment deleted.");
    },
    onError: (err) => {
      toast.error(err?.message || "Could not delete comment.");
    },
  });
};

export const useToggleCommentLike = (contentId) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => commentService.toggleLikeComment(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["comments", contentId] });
    },
    onError: (err) => {
      toast.error(err?.message || "Could not update like.");
    },
  });
};
