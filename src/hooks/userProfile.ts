import { useUserProfileApi } from "@/client/api";
import { UserProfileChangePasswordRequestDto, UserProfileChangePasswordResponseDto, UserProfileRequestDto } from "@/client/api-back";
import { useState } from "react";

export function useUserProfileHook() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Obter perfil do usuário
  const getUserProfile = async () => {
    setLoading(true);
    try {
      const response = await useUserProfileApi.userProfileControllerGetUserProfile();
      setLoading(false);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Atualizar informações públicas do perfil
  const updateUserProfile = async (profileData: UserProfileRequestDto) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await useUserProfileApi.userProfileControllerUpdatePublicInfos(profileData);
      setLoading(false);
      setSuccess(true);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Atualizar senha
  const updatePassword = async (passwordData: UserProfileChangePasswordRequestDto) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await useUserProfileApi.userProfileControllerUpdatePassword(passwordData);
      setLoading(false);
      setSuccess(true);
      return response.data;
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Atualizar foto de perfil
  const updatePhoto = async (file: File): Promise<UserProfileChangePasswordResponseDto | undefined> => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await useUserProfileApi.userProfileControllerUpdatePhoto(file)
      const user = await getUserProfile()
      setLoading(false);
      setSuccess(true);
      return user
    } catch (e: any) {
      setError(e.data)
    }
  }

  return {
    getUserProfile,
    updateUserProfile,
    updatePassword,
    updatePhoto,
    loading,
    error,
    success,
  }
}
