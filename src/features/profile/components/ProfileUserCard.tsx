import { Card, CardContent, Typography, Button, Avatar } from "@mui/material";

import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";

import styles from "./ProfileUserCard.module.scss";

interface ProfileUserCardProps {
  name: string;
  email: string;
  profession: string;
  onEdit: () => void;
}

export function ProfileUserCard({
  name,
  email,
  profession,
  onEdit,
}: ProfileUserCardProps) {
  return (
    <Card className={styles.card}>
      <CardContent className={styles.content}>
        <div className={styles.userInfo}>
          <Avatar className={styles.avatar}>
            <PersonRoundedIcon />
          </Avatar>

          <div className={styles.userDetails}>
            <Typography variant="h6" className={styles.name}>
              {name}
            </Typography>

            <Typography className={styles.description}>{email}</Typography>

            <Typography className={styles.description}>{profession}</Typography>
          </div>
        </div>

        <Button
          variant="outlined"
          color="success"
          startIcon={<EditOutlinedIcon />}
          onClick={onEdit}
        >
          Editar perfil
        </Button>
      </CardContent>
    </Card>
  );
}
