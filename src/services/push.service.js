import { httpGet, httpPost } from "@/lib/http";

export const getVapidPublicKey = () =>
  httpGet("/push/vapid-public-key");

export const savePushSubscription = (subscription) =>
  httpPost("/push/subscribe", subscription);

export const removePushSubscription = (endpoint) =>
  httpPost("/push/unsubscribe", { endpoint });

export const sendTestPush = () => httpPost("/push/test");
