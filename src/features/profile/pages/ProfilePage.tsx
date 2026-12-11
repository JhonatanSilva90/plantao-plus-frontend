import { useEffect, useState } from "react";
import type { Profile } from "../../../types/profile";
import { getProfile } from "../../../services/profileService";
import { ProfileUserCard } from "../components/ProfileUserCard";
import { updateProfile } from "../../../services/profileService";
import { ProfileEditDialog } from "../components/ProfileEditDialog";
import { ProfilePreferences } from "../components/ProfilePreferences";
import { ProfileNotifications } from "../components/ProfileNotifications";
import { ProfileAbout } from "../components/ProfileAbout";
import styles from "./ProfilePage.module.scss";

export function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await getProfile();
        setProfile(data);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);
  async function handleSave(updatedProfile: Profile) {
    const savedProfile = await updateProfile(updatedProfile);
    setProfile(savedProfile);
    setEditOpen(false);
  }

  if (loading) {
    return <p>Carregando perfil...</p>;
  }

  if (!profile) {
    return <p>Não foi possível carregar o perfil.</p>;
  }

  return (
    <div className={styles.container}>
      <ProfileUserCard
        name={profile.name}
        email={profile.email}
        profession={profile.profession}
        onEdit={() => setEditOpen(true)}
      />

      <ProfileNotifications />

      <ProfilePreferences />

      <ProfileAbout />

      <ProfileEditDialog
        open={editOpen}
        profile={profile}
        onClose={() => setEditOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
