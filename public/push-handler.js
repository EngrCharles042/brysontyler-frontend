// Imported from the generated service worker via workbox.importScripts.
// Handles web-push payloads and notification clicks.

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (err) {
    data = { title: "Bryson Tyler", body: event.data?.text() || "" };
  }

  const title = data.title || "Bryson Tyler";
  const options = {
    body: data.body || "",
    icon: data.icon || "/pwa-192x192.png",
    badge: data.badge || "/pwa-192x192.png",
    data: { link: data.link || "/" },
    tag: data.tag,
    renotify: !!data.tag,
    vibrate: [100, 50, 100],
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const link = event.notification.data?.link || "/";

  event.waitUntil(
    (async () => {
      const allClients = await self.clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      });

      for (const client of allClients) {
        if ("focus" in client) {
          try {
            await client.focus();
            if ("navigate" in client) {
              await client.navigate(link);
            }
            return;
          } catch (_) {
            /* fall through */
          }
        }
      }

      if (self.clients.openWindow) {
        await self.clients.openWindow(link);
      }
    })()
  );
});
