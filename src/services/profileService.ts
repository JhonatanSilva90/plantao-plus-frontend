import type { Profile } from "../types/profile";
import { mockProfile } from "./mock/profile";

const STORAGE_KEY = "plantao-plus-profile";

export async function getProfile(): Promise<Profile> {
  const storedProfile = localStorage.getItem(STORAGE_KEY);

  if (storedProfile) {
    return JSON.parse(storedProfile) as Profile;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockProfile));

  return mockProfile;
}

export async function updateProfile(profile: Profile): Promise<Profile> {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));

  return profile;
}
