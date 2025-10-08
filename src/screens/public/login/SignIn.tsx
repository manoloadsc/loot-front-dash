import { AuthLoginDto } from "@/client/api-back";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useAuthHook from "@/hooks/useAuthHook";
import { useState, useEffect } from "react";
import HeaderLogin from "@/components/HeaderLogin";
import { useTranslation } from "react-i18next";
import { Skeleton } from "@/components/ui/skeleton";
import { BokehBackground } from "@/components/ui/bokeh-background";
import { BokehBackgroundWhite } from "@/components/ui/bokeh-background-white";
import { HiOutlineMail } from "react-icons/hi";
import { RiLockPasswordLine } from "react-icons/ri";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import googleLogo from "../../../assets/7123025_logo_google_g_icon.png";
import Pixel from "@/components/pixel-facebook-ads/PixelPageView";
import { useTheme } from "@/components/theme-provider";

const SignIn = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  const { t } = useTranslation();
  const { login, loginGoogle } = useAuthHook();
  const { theme } = useTheme();
  
  useEffect(() => {
    const simulateLoad = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(simulateLoad);
  }, []);
  

  const handleLogin = () => {
    setError(false);
    setErrorMessage("");
    const data: AuthLoginDto = {
      email,
      password,
    };
    login(data)
      .then((response) => {
        if (response.status === 201) {
          setError(false);
          window.location.href = "/home";
        } else if (response.status === 401) {
          setError(true);
          setErrorMessage(t("login.errors.emailOrPassword"));
        } else {
          setError(true);
          setErrorMessage(t("login.errors.emailOrPassword"));
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center">
      <Pixel pixelId="2028759807578939" />
      <Pixel pixelId="373785108609491" />
      {theme === "dark" ? (
          <BokehBackground className="absolute inset-0 z-0 " />
        ) : (
          <BokehBackgroundWhite className="absolute inset-0 z-0 " />
        )}
      <div className="absolute w-11/12 top-1">
        <HeaderLogin />
      </div>

      <div className="w-full max-w-2xl px-4">
        <div className="flex flex-col gap-6 p-8 rounded-3xl bg-background backdrop-blur-md border border-foreground/30 shadow-lg items-center justify-center">
          <div className="w-full space-y-4">
            <h1 className="text-2xl font-semibold text-center text-foreground">
              {loading ? (
                <div className="flex justify-center">
                  <Skeleton className="h-8 w-32 bg-foreground/30 rounded-xl" />
                </div>
              ) : (
                t("login.signin")
              )}
            </h1>
            <p className="text-sm -mt-2 text-center text-foreground/50">
              {loading ? (
                <div className="flex justify-center"><Skeleton className="h-4 w-40 bg-foreground/30 rounded-xl" /></div>
                
              ) : (
                t("login.enterYourCredentials")
              )}
            </p>

            <div className="flex gap-4 w-full">
            {loading ? (
              <div className="flex items-center justify-center gap-1.5 w-full py-2.5 px-2 bg-foreground/30 rounded-xl">
                <Skeleton className="h-8 w-8 rounded-xl bg-transparent" />
                <Skeleton className="h-6 w-48 rounded-xl bg-transparent" />
              </div>
            ) : (
              <button 
                onClick={loginGoogle}
                className="flex items-center justify-center border border-border gap-1.5 w-full py-2 px-2 text-sm text-foreground bg-background rounded-xl hover:bg-foreground/5">
                <img src={googleLogo} alt="Google" className="w-8 h-8" />
                <span>Continuar com o Google</span>
              </button>
            )}
            {/* <button className="flex items-center justify-center gap-1.5 w-full py-2.5 px-2 text-sm text-white bg-[#1d1d1d] rounded-xl hover:bg-[#2d2d2d] transition-colors">
              <img src={amazonLogo} alt="Amazon" className="w-5 h-5" />
              <span>Continuar com a Amazon</span>
            </button> */}
          </div>

          {/* <div className="relative flex items-center">
            <div className="flex-grow h-[1px] bg-gray-800"></div>
            <span className="px-4 text-sm text-gray-500">ou</span>
            <div className="flex-grow h-[1px] bg-gray-800"></div>
          </div> */}

            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm text-gray-400">
                  {loading ? (
                    <Skeleton className="h-4 w-24 mb-2 bg-foreground/30 rounded-xl" />
                  ) : (
                    t("login.email")
                  )}
                </Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none hover:border-none">
                    {loading ? (
                      <Skeleton className="w-5 h-5 rounded-xl bg-foreground/30" />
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t("login.enterYourEmail")}
                      className="w-full pl-10 pr-4 py-2.5 bg-foreground/10 border border-foreground/30 rounded-xl text-foreground placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-foreground/30"
                    />
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm text-gray-400">
                  {loading ? (
                    <Skeleton className="h-4 w-24 mb-2 bg-foreground/30 rounded-xl" />
                  ) : (
                    t("login.password")
                  )}
                </Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    {loading ? (
                      <Skeleton className="w-5 h-5 rounded-xl bg-foreground/30" />
                    ) : (
                      <RiLockPasswordLine className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  {loading ? (
                    <div className="w-full pl-10 pr-12">
                      <Skeleton className="h-11 w-full rounded-xl bg-foreground/30" />
                    </div>
                  ) : (
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t("login.enterYourPassword")}
                      className="w-full pl-10 pr-4 py-2.5 bg-foreground/10 border border-foreground/30 rounded-xl text-foreground placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-foreground/30"
                    />
                  )}
                  {loading ? (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300">
                      <Skeleton className="h-5 w-5 rounded-xl bg-foreground/30" />
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/30 hover:text-foreground"
                    >
                      {showPassword ? (
                        <IoEyeOutline size={20} />
                      ) : (
                        <IoEyeOffOutline size={20} />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {error && (
                <p className="text-sm text-red-600 my-[-8px] text-start w-full">
                  {errorMessage}
                </p>
            )}

            {loading ? (
              <div className="w-full bg-foreground/30 rounded-xl py-6">
                <Skeleton className="w-32 mx-auto rounded-xl bg-foreground/30" />
              </div>
            ) : (
              <Button
                onClick={handleLogin}
                className="w-full gradient-primary text-black hover:bg-foreground/90 rounded-xl py-6 font-medium"
              >
                Entrar agora
              </Button>
            )}
            {loading ? (
              <div className="text-center mt-4">
                <Skeleton className="h-4 w-32 mx-auto rounded-xl bg-foreground/30" />
              </div>
            ) : (
              <div className="flex justify-center p-0 m-0">
                <Button
                  type="button"
                  onClick={() => (window.location.href = "/forgot-password")}
                  className="text-foreground/70 text-sm mt-2 text-center hover:text-foreground p-0 -m-4"
                >
                  {t("login.forgotPassword")}
                </Button>
              </div>
            )}

            {/* {loading ? (
              <div className="text-center mt-4">
                <Skeleton className="h-4 w-80 mx-auto rounded-xl bg-foreground/30" />
              </div>
            ) : (
              <p className="text-center text-xs">Ao criar a conta você concorda com os <a href="https://www.loot.cx/privacy-policy" className="underline">Termos de uso e Privacidade</a></p>
            )} */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
