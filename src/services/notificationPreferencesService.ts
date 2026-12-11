import type { NotificationPreferences } from "../types/profile";
import { mockNotificationPreferences } from "./mock/notificationPreferences";

const STORAGE_KEY = "plantao-plus-notification-preferences";

export async function getNotificationPreferences(): Promise<NotificationPreferences> {
  const storedPreferences = localStorage.getItem(STORAGE_KEY);

  if (storedPreferences) {
    return JSON.parse(storedPreferences) as NotificationPreferences;
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(mockNotificationPreferences),
  );

  return mockNotificationPreferences;
}

export async function updateNotificationPreferences(
  preferences: NotificationPreferences,
): Promise<NotificationPreferences> {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));

  return preferences;
}
