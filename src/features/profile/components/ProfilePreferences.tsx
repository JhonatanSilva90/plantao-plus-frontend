import { Card, CardContent, Typography } from "@mui/material";
import LanguageIcon from "@mui/icons-material/Language";
import styles from "./ProfilePreferences.module.scss";

export function ProfilePreferences() {
  return (
    <Card className={styles.card}>
      <CardContent className={styles.content}>
        <Typography variant="h6" className={styles.title}>
          Preferências
        </Typography>

        <div className={styles.preference}>
          <LanguageIcon className={styles.icon} />

          <div className={styles.description}>
            <Typography sx={{ fontWeight: 500 }}>Idioma</Typography>

            <Typography className={styles.subtitle}>Português (BR)</Typography>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
