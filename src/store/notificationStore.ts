import { create } from "zustand";
import type { Notification } from "@/types/farm";
import { mockNotifications } from "@/services/mockData";

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllRead: () => void;
  addNotification: (notification: Notification) => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: mockNotifications,
  get unreadCount() {
    return get().notifications.filter((n) => !n.read).length;
  },
  markAsRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    })),
  markAllRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    })),
  addNotification: (notification) =>
    set((s) => ({ notifications: [notification, ...s.notifications] })),
}));
