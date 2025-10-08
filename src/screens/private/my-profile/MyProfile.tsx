import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { useEffect, useState } from "react";
import { useUserProfileHook } from "@/hooks/userProfile";
import * as Yup from "yup";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";
import { UserProfileChangePasswordRequestDto, UserProfileChangePasswordResponseDto } from "@/client/api-back";
import { getInitialsFromTwoNames } from "@/utils/formatName";
import { useTranslation } from "react-i18next";
import SkeletonProfile from "@/components/SkeletonProfile";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { ModeToggle } from "@/components/mode-togle";

export default function MyProfile() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userData, setUserData] = useState<UserProfileChangePasswordResponseDto | undefined>();
  const { getUserProfile, updateUserProfile, updatePassword, updatePhoto } = useUserProfileHook();
  const { toast } = useToast();
  const { t } = useTranslation()
  const photoToShow = selectedFile
    ? URL.createObjectURL(selectedFile)
    : userData?.picture || "#";

  useEffect(() => {
    const fetchUserProfile = async () => {
      const data = await getUserProfile();
      setUserData(data);
      setIsLoading(false)
    };
    fetchUserProfile();
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setSelectedFile(file || null);
  };

  const handleUpdateName = async (values: { firstName: string; lastName: string }) => {
    try {
      const response = await updateUserProfile(values);
      if (response) {
        // @ts-expect-error: Type mismatch
        setUserData((prev) => ({ ...prev, ...values }));
        toast({ title: "Nome Alterado", description: "Nome alterado com sucesso", duration: 2000 });
      }
    } catch {
      toast({ title: "Erro ao alterar nome", description: "Ocorreu um erro ao alterar o nome", duration: 2000 });
    }
  };

  const handleChangePassword = async (
    values: UserProfileChangePasswordRequestDto,
    { resetForm }: { resetForm: (nextState?: any) => void }
  ) => {
    try {
      const response = await updatePassword(values);
      // @ts-expect-error: Type mismatch
      if (response) {
        toast({ title: "Senha Alterada", description: "Senha alterada com sucesso", duration: 2000 });
        resetForm({ values: { password: "", newPassword: "", confirmPassword: "" } });
      }
    } catch {
      toast({ title: "Erro ao alterar senha", description: "Ocorreu um erro ao alterar a senha", duration: 2000 });
    }
  };

  const validationSchemaName = Yup.object({
    firstName: Yup.string().min(2).max(50).required("O nome é obrigatório"),
    lastName: Yup.string().min(2).max(50).required("O sobrenome é obrigatório"),
  });

  const validationSchemaPassword = Yup.object({
    password: Yup.string().required("A senha atual é obrigatória"),
    newPassword: Yup.string()
      .min(6, "A nova senha deve ter pelo menos 6 caracteres")
      .required("A nova senha é obrigatória")
      .notOneOf([Yup.ref("password")], "A nova senha não pode ser igual à atual"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("newPassword")], "As senhas não coincidem")
      .required("A confirmação da senha é obrigatória"),
  });

  return (
    <div>
      <SidebarProvider className="overflow-y-auto">
        <AppSidebar />
        <SidebarInset className="overflow-y-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 justify-between">
            <SidebarTrigger className="h-4 w-4" />

            <div className="flex items-center gap-4">
              <ModeToggle />

              {/* {notificationDrawer ? (
              <NotificationDrawer
                className="hover:bg-accent"
                hasMore={hasMore}
                isLoading={isLoading}
                lastItemRef={lastItemRef}
                deleteNotification={deleteNotification}
                data={notifications}
              />
            ) : (
              <NotificationProductsDropdown
                className="hover:bg-accent"
                lastItemRef={lastItemRef}
                hasMore={hasMore}
                deleteNotification={deleteNotification}
                isLoading={isLoading}
                data={notifications}
              />
            )} */}
            </div>
          </header>
          <Toaster />
          {isLoading ? (
            <SkeletonProfile />
          ) : (
            <div className="w-full flex flex-col p-4 md:p-4 gap-1 overflow-y-auto max-h-dvh pb-4">
              <div className="flex flex-col gap-3 w-full">
                <h1 className="font-bold text-3xl">{t("myProfile.myProfile")}</h1>
                <p className="text-sm mb-2">{t("myProfile.updateProfileAndInformation")}</p>
              </div>

              <Separator />

              {/* Foto de perfil */}
              <div className="flex flex-col md:flex-row justify-between items-center w-full gap-4">
                <div className="flex gap-4 items-center">
                  <Avatar className="w-24 h-24 rounded-full">
                    <AvatarImage className="bg-contain" src={photoToShow} />
                    <AvatarFallback>
                      {getInitialsFromTwoNames(userData?.fistName || "AN", userData?.lastName || "AN")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <h1 className="font-bold text-2xl text-foreground">{t("myProfile.photoProfile")}</h1>
                    <p className="text-sm text-foreground">{t("myProfile.maxMbPhoto")}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-4 w-full md:flex-row md:w-auto">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="text-foreground bg-foreground/5 cursor-pointer w-full rounded-full [&::file-selector-button]:text-foreground"
                  />
                  <Button
                    onClick={() => selectedFile && updatePhoto(selectedFile)}
                    className="bg-gradient-to-r from-[#000000] to-[#424242] dark:from-[#FFFFFF] dark:to-[#afafaf] text-background hover:bg-foreground/90 rounded-full w-full md:w-auto"
                  >
                    {t("myProfile.updatePhoto")}
                  </Button>
                  <Button className="bg-red-500 text-white w-full md:w-auto rounded-full">{t("myProfile.delete")}</Button>
                </div>
              </div>

              <Separator />

              {/* Nome completo */}
              <div className="flex flex-col gap-2 w-full">
                <h1 className="font-bold text-3xl">{t("myProfile.fullName")}</h1>
                <p className="text-sm mb-2">{t("myProfile.updateNameCase")}</p>
                <Formik
                  validationSchema={validationSchemaName}
                  enableReinitialize
                  initialValues={{
                    firstName: userData?.fistName || "",
                    lastName: userData?.lastName || "",
                  }}
                  onSubmit={handleUpdateName}
                >
                  <Form className="flex flex-col md:flex-row md:items-end gap-4 py-2">
                    <div className="flex-1 flex flex-col gap-2">
                      <Label>{t("signup.name")}</Label>
                      <Field
                        type="text"
                        name="firstName"
                        className="px-4 py-2 border bg-foreground/5 border-foreground/20 rounded-full"
                        placeholder={t("signup.name")}
                      />
                      <ErrorMessage name="firstName" component="div" className="text-red-500 text-sm" />
                    </div>
                    <div className="flex-1 flex flex-col gap-2">
                      <Label>{t("myProfile.lastName")}</Label>
                      <Field
                        type="text"
                        name="lastName"
                        className="px-4 py-2 border bg-foreground/5 border-foreground/20 rounded-full"
                        placeholder={t("myProfile.lastName")}
                      />
                      <ErrorMessage name="lastName" component="div" className="text-red-500 text-sm" />
                    </div>
                    <Button type="submit" className="bg-gradient-to-r from-[#000000] to-[#424242] dark:from-[#FFFFFF] dark:to-[#afafaf] text-background hover:bg-foreground/90 rounded-full w-full md:w-auto mt-4 md:mt-0">
                      {t("myProfile.updateName")}
                    </Button>
                  </Form>
                </Formik>
              </div>

              <Separator />

              {/* E-mail */}
              <div className="flex flex-col gap-2 w-full">
                <h1 className="font-bold text-3xl">Email</h1>
                <p className="text-sm mb-6">{t("myProfile.notAlterEmail")}</p>
                <Input
                  type="text"
                  value={userData?.email || ""}
                  readOnly
                  className="px-4 py-2 border bg-foreground/5 border-foreground/20 rounded-full"
                />
              </div>

              <Separator />

              {/* Senha */}
              <div className="flex flex-col gap-2 w-full">
                <h1 className="font-bold text-3xl">{t("login.password")}</h1>
                <p className="text-sm mb-6">{t("myProfile.updatePasswordCase")}</p>
                <Formik
                  validationSchema={validationSchemaPassword}
                  initialValues={{
                    password: "",
                    newPassword: "",
                    confirmPassword: "",
                  }}
                  onSubmit={handleChangePassword}
                >
                  <Form className="flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="flex-1 flex flex-col gap-2">
                        <Label>{t("myProfile.currentPassword")}</Label>
                        <Field
                          type="password"
                          name="password"
                          className="px-4 py-2 border bg-foreground/5 border-foreground/20 rounded-full"
                          placeholder={t("myProfile.currentPassword")}
                        />
                        <ErrorMessage name="password" component="div" className="text-red-500 text-sm" />
                      </div>
                      <div className="flex-1 flex flex-col gap-2">
                        <Label>{t("myProfile.newPassword")}</Label>
                        <Field
                          type="password"
                          name="newPassword"
                          className="px-4 py-2 border bg-foreground/5 border-foreground/20 rounded-full"
                          placeholder={t("myProfile.newPassword")}
                        />
                        <ErrorMessage name="newPassword" component="div" className="text-red-500 text-sm" />
                      </div>
                      <div className="flex-1 flex flex-col gap-2">
                        <Label>{t("myProfile.confirmNewPassword")}</Label>
                        <Field
                          type="password"
                          name="confirmPassword"
                          className="px-4 py-2 border bg-foreground/5 border-foreground/20 rounded-full"
                          placeholder={t("myProfile.confirmNewPassword")}
                        />
                        <ErrorMessage name="confirmPassword" component="div" className="text-red-500 text-sm" />
                      </div>
                    </div>
                    <Button type="submit" className="bg-gradient-to-r from-[#000000] to-[#424242] dark:from-[#FFFFFF] dark:to-[#afafaf] text-background hover:bg-foreground/90 rounded-full w-full md:w-auto mt-4">
                      {t("myProfile.updatePassword")}
                    </Button>
                  </Form>
                </Formik>
              </div>
            </div>
          )}
          </SidebarInset>
          </SidebarProvider>
        </div>
        );
}
