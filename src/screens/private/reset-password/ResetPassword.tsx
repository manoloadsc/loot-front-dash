import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import useOtpHook from "@/hooks/useOtpHook";
import { useToast } from "@/components/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { BokehBackground } from "@/components/ui/bokeh-background";
import { BokehBackgroundWhite } from "@/components/ui/bokeh-background-white";
import { useTheme } from "@/components/theme-provider";
import LogoLogin from "@/components/LogoLogin";



export default function ResetPassword() {

  const { toast } = useToast();
  const { t } = useTranslation()
  const { theme } = useTheme();

  const query = new URLSearchParams(window.location.search);
  const token = query.get("auth");


  if (!token) {
    window.location.href = "/login";
  }

  const [password, setPassword] = useState<string>("");
  const [passwordConfirm, setPasswordConfirm] = useState<string>("");


  const { otpControllerChangePassword } = useOtpHook();

  const handleChangePassword = () => {
    if (!password || !passwordConfirm) {
      toast({
        description: t("resetPassword.completeFields"),
        title: "Erro",
        variant: "destructive",
      });

      return;
    }
    if (password.length < 8) {
      toast({
        description: t("resetPassword.minPassword"),
        title: "Erro",
        variant: "destructive",
      });
      return;
    }
    if (password !== passwordConfirm) {
      toast({
        description: t("resetPassword.passwordNotEquals"),
        title: "Erro",
        variant: "destructive",
      });
      return;
    }
    if (!token) {
      window.location.href = "/login";
      return;
    }

    const tokenValid = token.replace(/\s/g, "+");
    otpControllerChangePassword(tokenValid, password)
      .then((response) => {
        if (response.status === 201) {
          window.location.href = "/home";
        } else {
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center">
      {theme === "dark" ? (
          <BokehBackground className="absolute inset-0 z-0 " />
        ) : (
          <BokehBackgroundWhite className="absolute inset-0 z-0 " />
        )}

      <div className="w-full flex flex-col items-center justify-center gap-4">
        <div className="absolute w-11/12 top-1">
          <header className="h-16 flex items-center justify-center px-4 flex-wrap sm:flex-nowrap">
            <LogoLogin className="h-10 object-contain hidden sm:block" />
          </header>
        </div>

        <div className="w-full max-w-[350px] md:max-w-[520px] rounded-3xl bg-background border border-foreground/30 flex flex-col items-center justify-center gap-4 p-8 relative">
          <LogoLogin className="h-10 object-contain sm:hidden" />
          <h1 className="font-bold text-3xl text-font-1">{t("resetPassword.resetPassword")}</h1>
          <div className="w-full">
            <Label htmlFor="password">{t("resetPassword.writeNewPassword")}</Label>
            <Input
              type="password"
              placeholder="Digite sua nova senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-foreground/30 rounded-xl bg-foreground/5 focus:outline-none focus:ring-1 focus:ring-foreground/30"
            />
          </div>
          <div className="w-full">
            <Label htmlFor="password">{t("resetPassword.confirmPassword")}</Label>
            <Input
              type="password"
              placeholder="Digite sua nova senha"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              className="border border-foreground/30 rounded-xl bg-foreground/5 focus:outline-none focus:ring-1 focus:ring-foreground/30"
            />
          </div>
          <Button
            className="rounded-xl gradient-primary text-black hover:bg-foreground/90 w-full"
            onClick={() => handleChangePassword()}
          >
            {t("resetPassword.resetMyPassword")}
          </Button>
        </div>
        {!token && (
          <p className="text-sm md:text-base text-black font-bold pb-4">
            {t("resetPassword.NotAccount")}{" "}
            <span className="">
              <a href="" className="underline">
                {t("resetPassword.registerNow")}
              </a>
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
