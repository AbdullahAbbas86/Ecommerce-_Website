import { create } from 'zustand';

const useNotificationStore = create((set, get) => ({
  notifications: [],
  unreadCount: 0,

  // Add notification
  addNotification: (notif) =>
    set((state) => ({
      notifications: [
        { id: Date.now(), timestamp: new Date(), ...notif },
        ...state.notifications
      ],
      unreadCount: state.unreadCount + 1
    })),

  // Mark as read
  markAsRead: (notifId) =>
    set((state) => ({
      notifications: state.notifications.map(n =>
        n.id === notifId ? { ...n, read: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1)
    })),

  // Mark all as read
  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map(n => ({ ...n, read: true })),
      unreadCount: 0
    })),

  // Remove notification
  removeNotification: (notifId) =>
    set((state) => ({
      notifications: state.notifications.filter(n => n.id !== notifId)
    })),

  // Clear all
  clearAll: () =>
    set({ notifications: [], unreadCount: 0 })
}));

export default useNotificationStore;
