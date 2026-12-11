import { useMutation, useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import {  useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../store/useAuthStore";
   import { httpPut } from "@/lib/http"; // wherever this file lives
import { toast } from "react-toastify";


   
export const useCreatorSubscribers = () => {
  return useQuery({
    queryKey: ["creator-subscribers"],
    queryFn: async () => {
      const res = await fetch(
        "http://localhost:5000/subscriptions/creator/subscribers",
        {
          headers: {
            Authorization: localStorage.getItem("token"),
          },
        }
      );

      const data = await res.json();

      console.log(data);

      return data;
    },
  });
};




export const useUpdateSubscriptionPrice = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input) => {
      const payload =
        typeof input === "number" ? { price: input } : input;

      return httpPut(
        "/subscriptions/creator/subscription-price",
        payload
      );
    },

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["creator-subscribers"],
      });

      useAuthStore.setState((state) => ({
        user: {
          ...state.user,
          subscriptionPrice: data.subscriptionPrice,
          freeTrial: data.freeTrial,
          trialDays: data.trialDays,
          acceptTips: data.acceptTips,
          privateMessages: data.privateMessages,
          livestreamAccess: data.livestreamAccess,
          downloadableContent: data.downloadableContent,
        },
      }));

      if (data.subscriptionPrice === 0) {
        toast.info("Subscriptions disabled.");
      } else if (typeof data.subscriptionPrice === "number") {
        toast.success(
          `Subscription price set to $${data.subscriptionPrice.toFixed(
            2
          )}/mo.`
        );
      } else {
        toast.success("Subscription settings updated.");
      }
    },

    onError: (err) => {
      toast.error(
        err?.message || "Unable to update subscription settings."
      );
    },
  });
};