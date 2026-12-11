import { Card, CardContent, Typography } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import styles from "./ProfileAbout.module.scss";

export function ProfileAbout() {
  return (
    <Card className={styles.card}>
      <CardContent className={styles.content}>
        <Typography variant="h6" className={styles.title}>
          Sobre o aplicativo
        </Typography>

        <div className={styles.appInfo}>
          <div className={styles.iconContainer}>
            <InfoOutlinedIcon />
          </div>

          <div className={styles.description}>
            <Typography sx={{ fontWeight: 600 }}>Plantão+</Typography>

            <Typography className={styles.subtitle}>
              Organize seus plantões com facilidade.
            </Typography>
          </div>
        </div>

        <div className={styles.version}>
          <Typography className={styles.subtitle}>Versão</Typography>

          <Typography sx={{ fontWeight: 500 }}>1.0.0</Typography>
        </div>
      </CardContent>
    </Card>
  );
}
