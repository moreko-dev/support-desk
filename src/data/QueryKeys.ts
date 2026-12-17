export const ticketsQueryKeys = {
  single: (id?: string) => ["ticket", id] as const,
  all: ["tickets"] as const,
  activity: (ticketId?: string) => ["ticket_activity_log", ticketId] as const,
  comment: (tickerId?: string) => ["ticket_comments", tickerId] as const,
};

export const customerQueryKeys = {
  single: (id?: string) => ["customer", id] as const,
  all: ["customers"] as const,
};

export const categoryQueryKeys = {
  single: (id?: string) => ["category", id] as const,
  all: ["categories"] as const,
};

export const activityQueryKeys = {
  single: (id?: string) => ["activity", id] as const,
  all: ["activities"] as const,
};

export const commentQueryKeys = {
  single: (id?: string) => ["comment", id] as const,
  all: ["comments"] as const,
};
