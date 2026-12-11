import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

import type { Profile } from "../../../types/profile";

interface ProfileEditDialogProps {
  open: boolean;
  profile: Profile;
  onClose: () => void;
  onSave: (profile: Profile) => void;
}

export function ProfileEditDialog({
  open,
  profile,
  onClose,
  onSave,
}: ProfileEditDialogProps) {
  const [formData, setFormData] = useState<Profile>(profile);

  useEffect(() => {
    if (open) {
      setFormData(profile);
    }
  }, [open, profile]);

  function handleChange(field: keyof Profile, value: string) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function handleSubmit() {
    onSave(formData);
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Editar perfil</DialogTitle>

      <DialogContent>
        <TextField
          label="Nome"
          fullWidth
          margin="normal"
          value={formData.name}
          onChange={(event) => handleChange("name", event.target.value)}
        />

        <TextField
          label="E-mail"
          type="email"
          fullWidth
          margin="normal"
          value={formData.email}
          onChange={(event) => handleChange("email", event.target.value)}
        />

        <TextField
          label="Profissão"
          fullWidth
          margin="normal"
          value={formData.profession}
          onChange={(event) => handleChange("profession", event.target.value)}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancelar
        </Button>

        <Button onClick={handleSubmit} variant="contained" color="success">
          Salvar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
