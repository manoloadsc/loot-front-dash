import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import HeaderLogin from "@/components/HeaderLogin";
import useOtpHook from "@/hooks/useOtpHook";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useTranslation } from "react-i18next";
import { BokehBackground } from "@/components/ui/bokeh-background";
import { HiOutlineMail } from "react-icons/hi";
import { BokehBackgroundWhite } from "@/components/ui/bokeh-background-white";
import { useTheme } from "@/components/theme-provider";
import { Skeleton } from "@/components/ui/skeleton";

const ForgotPassword = () => {
  const [email, setEmail] = useState<string>("");
  const [token, setToken] = useState<string>("");
  const [step, setStep] = useState<number>(1);
  const [otp, setOtp] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const { theme } = useTheme();

  const { t } = useTranslation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const { otpControllerForgotPassword, otpControllerValidateOtp } =
    useOtpHook();

  const handleForgotPassword = () => {
    setLoading(true);
    otpControllerForgotPassword(email)
      .then((response) => {
        if (response.status === 201) {
          setToken(response.data.token);
          setStep(2);
        }
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  const handleValidCodePassword = () => {
    setLoading(true);
    otpControllerValidateOtp(token, parseInt(otp))
      .then((response) => {
        if (response.status === 201) {
          window.location.href = `/reset-password?auth=${response.data.token}`;
        }
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center">
            {theme === "dark" ? (
          <BokehBackground className="absolute inset-0 z-0 " />
        ) : (
          <BokehBackgroundWhite className="absolute inset-0 z-0 " />
        )}
      <div className="absolute w-11/12 top-1">
        <HeaderLogin />
      </div>

      <div className="w-full max-w-2xl px-4">
        <div className="flex flex-col gap-6 p-8 rounded-3xl bg-background backdrop-blur-md border border-foreground/30 shadow-lg">
          <div className="w-full space-y-4">
            <h1 className="text-2xl font-semibold text-center text-foreground">
              {loading ? (
                <div className="flex justify-center">
                  <Skeleton className="h-6 w-60 bg-foreground/30 rounded-xl" />
                </div>
              ) : (
                t("forgoPassword.forgoPassword")
              )}
            </h1>
            <p className="text-sm text-center text-foreground/50">
              {loading ? (
                <div className="flex justify-center">
                  <Skeleton className="h-4 w-80 bg-foreground/30 rounded-xl" />
                </div>
              ) : (
                t("forgoPassword.willReceive")
              )}
            </p>

            {step === 1 ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm text-gray-400">
                    {loading ? (
                      <Skeleton className="h-4 w-24 mb-2 bg-foreground/30 rounded-full" />
                    ) : (
                      t("login.email")
                    )}
                  </Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      {loading ? (
                        <Skeleton className="w-5 h-5 rounded-full bg-foreground/30" />
                      ) : (
                        <HiOutlineMail className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    {loading ? (
                      <div className="w-full pl-10 pr-4">
                        <Skeleton className="h-11 w-full rounded-xl bg-foreground/30" />
                      </div>
                    ) : (
                      <Input
                        type="email"
                        placeholder={t("login.enterYourEmail")}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-foreground/5 border border-foreground/30 rounded-xl text-foreground placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-foreground/30"
                      />
                    )}
                  </div>
                </div>

                {loading ? (
                  <div className="w-full">
                    <Skeleton className="h-10 w-full rounded-xl bg-foreground/30" />
                  </div>
                ) : (
                  <Button
                    onClick={() => handleForgotPassword()}
                    className="w-full gradient-primary text-black hover:bg-foreground/90 rounded-xl py-2.5 font-medium"
                  >
                    {t("forgoPassword.resetPassword")}
                  </Button>
                )}
              </div>
            ) : (
              <div className="w-full flex flex-col gap-4">
                <div className="w-full justify-center flex flex-col items-center gap-2">
                  {loading ? (
                    <Skeleton className="h-4 w-48 rounded-xl bg-foreground/30" />
                  ) : (
                    <Label htmlFor="email" className="text-foreground/50">
                      {t("forgoPassword.codeVerification")}
                    </Label>
                  )}
                  <InputOTP
                    onChange={(e: any) => setOtp(e)}
                    maxLength={6}
                    className="flex justify-center w-full gap-2"
                  >
                    <InputOTPGroup>
                      <InputOTPSlot
                        index={0}
                        className="bg-foreground/5 border-foreground/30 text-foreground"
                      />
                      <InputOTPSlot
                        index={1}
                        className="bg-foreground/5 border-foreground/30 text-foreground"
                      />
                      <InputOTPSlot
                        index={2}
                        className="bg-foreground/5 border-foreground/30 text-foreground"
                      />
                      <InputOTPSlot
                        index={3}
                        className="bg-foreground/5 border-foreground/30 text-foreground"
                      />
                      <InputOTPSlot
                        index={4}
                        className="bg-foreground/5 border-foreground/30 text-foreground"
                      />
                      <InputOTPSlot
                        index={5}
                        className="bg-foreground/5 border-foreground/30 text-foreground"
                      />
                    </InputOTPGroup>
                  </InputOTP>
                </div>

                {loading ? (
                  <div className="w-full">
                    <Skeleton className="h-10 w-full rounded-xl bg-foreground/30" />
                  </div>
                ) : (
                  <Button
                    onClick={() => handleValidCodePassword()}
                    className="w-full gradient-primary text-black hover:bg-foreground/90 rounded-xl py-2.5 font-medium"
                  >
                    {t("forgoPassword.verifyCode")}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
