import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Switch,
  TextField,
} from "@mui/material";

import type { NotificationPreferences } from "../../../types/profile";
import {
  getNotificationPreferences,
  updateNotificationPreferences,
} from "../../../services/notificationPreferencesService";

import styles from "./ProfileNotifications.module.scss";

export function ProfileNotifications() {
  const [preferences, setPreferences] =
    useState<NotificationPreferences | null>(null);

  useEffect(() => {
    async function loadPreferences() {
      const data = await getNotificationPreferences();
      setPreferences(data);
    }

    loadPreferences();
  }, []);

  async function handleChange(
    field: keyof NotificationPreferences,
    value: boolean | string,
  ) {
    if (!preferences) return;

    const updatedPreferences = {
      ...preferences,
      [field]: value,
    };

    setPreferences(updatedPreferences);
    await updateNotificationPreferences(updatedPreferences);
  }

  if (!preferences) {
    return <p>Carregando notificações...</p>;
  }

  return (
    <Card className={styles.card}>
      <CardContent className={styles.content}>
        <Typography variant="h6" className={styles.title}>
          Notificações
        </Typography>

        <div className={styles.preference}>
          <div className={styles.description}>
            <Typography sx={{ fontWeight: 500 }}>
              Lembrete no dia anterior
            </Typography>

            <Typography className={styles.subtitle}>
              Receber aviso um dia antes do plantão.
            </Typography>
          </div>

          <Switch
            color="success"
            checked={preferences.remindDayBefore}
            onChange={(event) =>
              handleChange("remindDayBefore", event.target.checked)
            }
          />
        </div>

        <div className={styles.preference}>
          <div className={styles.description}>
            <Typography sx={{ fontWeight: 500 }}>
              Lembrete no dia do plantão
            </Typography>

            <Typography className={styles.subtitle}>
              Receber aviso no dia do plantão.
            </Typography>
          </div>

          <Switch
            color="success"
            checked={preferences.remindOnDay}
            onChange={(event) =>
              handleChange("remindOnDay", event.target.checked)
            }
          />
        </div>

        <div className={styles.timePreference}>
          <Typography sx={{ fontWeight: 500 }}>Horário do lembrete</Typography>

          <TextField
            type="time"
            size="small"
            value={preferences.reminderTime}
            onChange={(event) =>
              handleChange("reminderTime", event.target.value)
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}
