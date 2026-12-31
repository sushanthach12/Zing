/** Every internal API path. No other file may spell out a URL path. */
export const ENDPOINTS = {
  auth: { register: "/api/register" },
  users: { settings: "/api/settings" },
  conversations: {
    root: "/api/conversations",
    byId: (id: string) => `/api/conversations/${encodeURIComponent(id)}`,
    seen: (id: string) => `/api/conversations/${encodeURIComponent(id)}/seen`,
  },
  messages: { root: "/api/messages" },
  realtime: { authorize: "/api/pusher/auth" },
} as const;
