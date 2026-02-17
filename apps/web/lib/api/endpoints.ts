export const API_ENDPOINTS = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
  },

  guides: {
    list: "/guides",
    create: "/guides",
    detail: (id: string) => `/guides/${id}`,
  },

  bookings: {
    list: "/bookings",
    detail: (id: string) => `/bookings/${id}`,
  },

  transactions: {
    list: "/transactions",
    detail: (id: string) => `/transactions/${id}`,
  },
} as const;
