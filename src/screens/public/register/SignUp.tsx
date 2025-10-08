import { SignUpDto } from "@/client/api-back";
import { Toaster } from "@/components/ui/toaster";
import { useEffect, useState } from "react";
import HeaderRegister from "@/components/HeaderRegister";
import useUserHook from "@/hooks/useUserHook";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "react-i18next";
import { BokehBackground } from "@/components/ui/bokeh-background";
import { BokehBackgroundWhite } from "@/components/ui/bokeh-background-white";
import { useTheme } from "@/components/theme-provider";
import { HiOutlineMail } from "react-icons/hi";
import { RiLockPasswordLine, RiPhoneLine } from "react-icons/ri";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
// import { parsePhoneNumberFromString } from "libphonenumber-js";
import googleLogo from "../../../assets/7123025_logo_google_g_icon.png";
import useAuthHook from "@/hooks/useAuthHook";
import Pixel from "@/components/pixel-facebook-ads/PixelRegister";

export default function SignUp() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true); // Iniciando como true

  const { loginGoogle } = useAuthHook();
  useEffect(() => {
    // Simula carregamento inicial por 1.5 segundos
    const simulateLoad = setTimeout(() => {
      setLoading(false);
    }, 800);

    const urlParams = new URLSearchParams(window.location.search);
    const planParam = urlParams.get("plan");
    if (planParam) {
      localStorage.setItem("plan", planParam);
    }

    return () => clearTimeout(simulateLoad);
  }, []);

  const { toast } = useToast();
  const { t } = useTranslation();

  const { register } = useUserHook();
  const { theme } = useTheme();

  const handleLogin = () => {
    const data: SignUpDto = {
      user: {
        email,
        name,
        password,
        phone,
      },
    };

    register(data)
      .then((response) => {
        if (response.status === 201) {
          const redirectUrl = new URL("/home", window.location.origin);
          const urlParams = new URLSearchParams(window.location.search);

          urlParams.forEach((value, key) => {
            if (key !== "plan") {
              redirectUrl.searchParams.set(key, value);
            }
          });

          const storedPlan = localStorage.getItem("plan");
          if (storedPlan) {
            redirectUrl.searchParams.set("plan", storedPlan);
          }

          redirectUrl.searchParams.set("name", name);
          redirectUrl.searchParams.set("email", email);

          window.location.assign(redirectUrl.toString());
        } else if (response.status === 422) {
          toast({
            title: t("signup.errors.errorSignup"),
            description: t("signup.errors.emailAlready"),
            duration: 2000,
          });
        } else if (response.status === 400) {
          toast({
            title: t("signup.errors.errorSignup"),
            description: t("signup.errors.fullName"),
            duration: 3000,
          });
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="relative w-full h-screen flex items-center justify-center">
      <Pixel pixelId="2028759807578939" />
      <Pixel pixelId="373785108609491" />
      {theme === "dark" ? (
          <BokehBackground className="absolute inset-0 z-0 " />
        ) : (
          <BokehBackgroundWhite className="absolute inset-0 z-0 " />
        )}
      <Toaster />

      <div className="absolute w-11/12 top-1">
        <HeaderRegister />
      </div>

      <div className="w-full max-w-2xl px-4">
        <div className="flex flex-col gap-6 p-8 mt-[5%] rounded-3xl bg-background backdrop-blur-md border border-foreground/30 shadow-lg">
          <div className="w-full space-y-4">
            <h1 className="text-2xl font-semibold text-center text-foreground">
              {loading ? (
                <div className="flex justify-center">
                  <Skeleton className="h-8 w-32 rounded-xl bg-foreground/30" />
                </div>
              ) : (
                t("signup.registerNow")
              )}
            </h1>
            <p className="text-sm text-center text-foreground/50">
              {loading ? (
                <div className="flex justify-center">
                  <Skeleton className="h-4 w-40 rounded-xl bg-foreground/30" />
                </div>
              ) : (
                t("signup.enterYourCredentials")
              )}
            </p>
          </div>

          <div className="flex gap-4 w-full">
            {loading ? (
              <div className="flex items-center justify-center gap-1.5 w-full py-2.5 px-2 bg-foreground/30 rounded-xl">
                <Skeleton className="h-8 w-8 rounded-xl bg-transparent" />
                <Skeleton className="h-6 w-48 rounded-xl bg-transparent" />
              </div>
            ) : (
              <button onClick={loginGoogle} className="flex items-center justify-center gap-1.5 w-full py-2 px-2 text-sm border border-foreground/30 text-foreground bg-background rounded-xl hover:bg-foreground/5">
                <img src={googleLogo} alt="Google" className="w-8 h-8" />
                <span>Continuar com o Google</span>
              </button>
            )}
            {/* 
              Botão de login com a Amazon desativado
              <button className="flex items-center justify-center gap-1.5 w-full py-2.5 px-2 text-sm text-white bg-[#1d1d1d] rounded-xl hover:bg-[#2d2d2d] transition-colors">
                <img src={amazonLogo} alt="Amazon" className="w-5 h-5" />
                <span>Continuar com a Amazon</span>
              </button>
            */}
          </div>

          {/* <div className="relative flex items-center">
            <div className="flex-grow h-[1px] bg-gray-800"></div>
            <span className="px-4 text-sm text-gray-500">ou</span>
            <div className="flex-grow h-[1px] bg-gray-800"></div>
          </div> */}

          <form
            onSubmit={(e) => {
              e.preventDefault();
            }}
            className="flex flex-col gap-4"
          >
            <div className="relative border-none">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                {loading ? (
                      <Skeleton className="w-6 h-6 rounded-xl bg-foreground/30" />
                    ) : (
                      <FaUser className="w-3 h-3 text-gray-400" />
                    )}
              </div>
              {loading ? (
                <div className="w-full pl-10 pr-4">
                  <Skeleton className="h-11 w-full rounded-xl bg-foreground/30" />
                </div>
              ) : (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("signup.enterYourName")}
                  className="w-full pl-10 pr-4 py-2.5 bg-foreground/10 border border-foreground/30 text-sm placeholder-gray-500 rounded-xl focus:outline-none focus:ring-1 focus:ring-foreground/30"
                />
              )}
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                {loading ? (
                      <Skeleton className="w-6 h-6 rounded-xl bg-foreground/30" />
                    ) : (
                      <HiOutlineMail className="w-4 h-4 text-gray-400" />
                    )}

              </div>
              {loading ? (
                <div className="w-full pl-10 pr-4">
                  <Skeleton className="h-11 w-full rounded-xl bg-foreground/30" />
                </div>
              ) : (
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("signup.enterYourEmail")}
                  className="w-full pl-10 pr-4 py-2.5 bg-foreground/10 border border-foreground/30 text-sm placeholder-gray-500 rounded-xl focus:outline-none focus:ring-1 focus:ring-foreground/30"
                />
              )}
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                {loading ? (
                      <Skeleton className="w-6 h-6 rounded-xl bg-foreground/30" />
                    ) : (
                      <RiPhoneLine className="w-4 h-4 text-gray-400" />
                    )}
              </div>
              {loading ? (
                <div className="w-full pl-10 pr-4">
                  <Skeleton className="h-11 w-full rounded-xl bg-foreground/30" />
                </div>
              ) : (
                <PhoneInput
                  placeholder="Enter phone number"
                  international
                  defaultCountry="BR"
                  value={phone}
                  //@ts-ignore
                  onChange={(e) => setPhone(e)}
                  className="w-full pl-10 pr-4 py-2.5 bg-foreground/10 border border-foreground/30 text-sm placeholder-gray-500 rounded-xl focus:outline-none focus:ring-1 focus:ring-foreground/30 [&_input]:text-black dark:[&_input]:text-white"
                />
              )}
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                {loading ? (
                      <Skeleton className="w-6 h-6 rounded-xl bg-foreground/30" />
                    ) : (
                      <RiLockPasswordLine className="w-4 h-4 text-gray-400" />
                    )}
              </div>
              {loading ? (
                <div className="w-full pl-10 pr-12">
                  <Skeleton className="h-11 w-full rounded-xl bg-foreground/30" />
                </div>
              ) : (
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t("signup.enterYourPassword")}
                  className="w-full pl-10 pr-12 text-foreground py-2.5 bg-foreground/10 border border-foreground/30 text-sm placeholder-gray-500 rounded-xl focus:outline-none focus:ring-1 focus:ring-foreground/30"
                />
              )}
              {loading ? (
                <div className="absolute inset-y-0 right-3 flex items-center">
                  <Skeleton className="h-5 w-5 rounded-xl bg-foreground/30" />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center"
                >
                  {showPassword ? (
                    <IoEyeOutline className="w-5 h-5 text-gray-400" />
                  ) : (
                    <IoEyeOffOutline className="w-5 h-5 text-gray-400" />
                  )}
                </button>
              )}
            </div>

            {loading ? (
  <div className="w-full bg-foreground/30 rounded-xl py-6">
    <Skeleton className="w-32 mx-auto rounded-xl bg-foreground/30" />
  </div>
) : (
  <button
    onClick={handleLogin}
    className={`w-full gradient-primary text-black hover:bg-foreground/90 rounded-xl py-2.5 font-medium`}
    disabled={loading}
  >
    {t("signup.register")}
  </button>
)}

            <p className="text-xs text-center">
              {loading ? (
                <div className="flex justify-center gap-1">
                  <Skeleton className="h-4 w-64 rounded-xl bg-foreground/30" />
                </div>
              ) : (
                <>
                  {t("signup.agreeTerms")}{" "}
                  <a
                    href="https://loot.cx/privacy-policy"
                    className="underline"
                  >
                    {t("signup.termsPrivacy")}
                  </a>
                </>
              )}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
