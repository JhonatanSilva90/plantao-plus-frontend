export interface Profile {
  name: string;
  email: string;
  profession: string;
}

export interface NotificationPreferences {
  remindDayBefore: boolean;
  remindOnDay: boolean;
  reminderTime: string;
}
