import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getLiveSessions,
  getMyLiveSessions,
  getLiveSession,
  createLiveSession,
  scheduleLiveSession,
  joinLiveSession,
  leaveLiveSession,
  endLiveSession,
  deleteLiveSession,
  updateLiveGoal,
} from "@/services/live.service";

import { toast } from "react-toastify";

import { httpPost } from "@/lib/http";

/* ===========================
   QUERIES
=========================== */

export const useLiveSessions = () =>
  useQuery({
    queryKey: ["live-sessions"],
    queryFn: getLiveSessions,
  });

export const useMyLiveSessions = () =>
  useQuery({
    queryKey: ["my-live-sessions"],
    queryFn: getMyLiveSessions,
  });

export const useLiveSession = (id) =>
  useQuery({
    queryKey: ["live-session", id],
    queryFn: () => getLiveSession(id),
    enabled: !!id,
  });

/* ===========================
   CREATE LIVE
=========================== */

export const useCreateLive = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createLiveSession,

    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["my-live-sessions"],
      });

      qc.invalidateQueries({
        queryKey: ["live-sessions"],
      });

      toast.success("Live stream created.");
    },

    onError: (err) => {
      toast.error(
        err?.message || "Unable to create live stream."
      );
    },
  });
};

/* ===========================
   SCHEDULE LIVE
=========================== */

export const useScheduleLive = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: scheduleLiveSession,

    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["my-live-sessions"],
      });

      toast.success("Live stream scheduled.");
    },

    onError: (err) => {
      toast.error(
        err?.message || "Unable to schedule stream."
      );
    },
  });
};

/* ===========================
   JOIN LIVE
=========================== */

export const useJoinLive = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: joinLiveSession,

    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["live-sessions"],
      });
    },

    onError: (err) => {
      toast.error(
        err?.message || "Unable to join stream."
      );
    },
  });
};

/* ===========================
   LEAVE LIVE
=========================== */

export const useLeaveLive = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: leaveLiveSession,

    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["live-sessions"],
      });
    },
  });
};

/* ===========================
   END LIVE
=========================== */

export const useEndLive = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: endLiveSession,

    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["my-live-sessions"],
      });

      qc.invalidateQueries({
        queryKey: ["live-sessions"],
      });

      toast.success("Live stream ended.");
    },

    onError: (err) => {
      toast.error(
        err?.message || "Unable to end stream."
      );
    },
  });
};

export const useDeleteLive = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: deleteLiveSession,

    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["my-live-sessions"] });
      qc.invalidateQueries({ queryKey: ["live-sessions"] });
      toast.success("Stream deleted.");
    },

    onError: (err) => {
      toast.error(err?.message || "Unable to delete stream.");
    },
  });
};

export const useUpdateLiveGoal = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updateLiveGoal,

    onSuccess: (_, variables) => {
      qc.invalidateQueries({ queryKey: ["live-session", variables.id] });
      qc.invalidateQueries({ queryKey: ["live-sessions"] });
      qc.invalidateQueries({ queryKey: ["my-live-sessions"] });
      qc.invalidateQueries({ queryKey: ["public-live"] });
      toast.success("Goal updated.");
    },

    onError: (err) => {
      toast.error(err?.message || "Could not update goal.");
    },
  });
};

export const useLikeLive = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (sessionId) => httpPost(`/live/${sessionId}/like`),

    onSuccess: (_, sessionId) => {
      queryClient.invalidateQueries(["live-session", sessionId]);
    },

    onError: (err) => {
      toast.error(err?.message || "Unable to like stream.");
    },
  });
};

export const useTipLive = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ sessionId, coinType, quantity }) =>
            httpPost(`/live/${sessionId}/tip`, { coinType, quantity }),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries([
                "live-session",
                variables.sessionId,
            ]);

            queryClient.invalidateQueries([
                "auth-user",
            ]);
        },

        onError: (err) => {
            toast.error(err?.message || "Unable to send tip.");
        },
    });
};