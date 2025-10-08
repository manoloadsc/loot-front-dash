import { useEffect, useState } from "react";
import Pixel from "@/components/pixel-facebook-ads/PixelThankYou";
import { useTranslation } from "react-i18next";
import { BokehBackground } from "@/components/ui/bokeh-background";
import { BokehBackgroundWhite } from "@/components/ui/bokeh-background-white";
import { useTheme } from "@/components/theme-provider";
import LogoLogin from "@/components/LogoLogin";

export default function ThankYou() {
  const [secondsLeft, setSecondsLeft] = useState(10); // Estado para armazenar a contagem regressiva

  const { t } = useTranslation()
  const { theme } = useTheme()

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("sellerId");
    window.location.href = "/login";
  };

  // Efeito para lidar com o redirecionamento e a contagem regressiva
  useEffect(() => {
    // Atualiza a contagem regressiva a cada segundo
    const countdown = setInterval(() => {
      setSecondsLeft((prevSeconds) => prevSeconds - 1);
    }, 1000);

    // Redireciona após 10 segundos
    const timer = setTimeout(() => {
      window.location.href = "/login";
    }, 10000);

    // Limpa os timers ao desmontar o componente
    return () => {
      clearInterval(countdown);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="w-full h-full min-w-[100vw] flex justify-center items-center min-h-[100vh] relative">
      <Pixel pixelId="2028759807578939" />
      <Pixel pixelId="373785108609491" />
      {theme === "dark" ? (
        <BokehBackground className="absolute inset-0 z-0 " />
      ) : (
        <BokehBackgroundWhite className="absolute inset-0 z-0 " />
      )}

      <div className="w-full flex flex-col items-center justify-center gap-4">
        <div className="absolute w-11/12 top-1">
          <header className="h-16 flex items-center justify-center px-4 flex-wrap sm:flex-nowrap">
            <LogoLogin className="h-16 object-contain hidden sm:block" />
          </header>
        </div>

        <div className="w-full max-w-[350px] md:max-w-[520px] rounded-3xl opacity-90 bg-background border border-foreground/30 flex flex-col items-center justify-center gap-4 p-8 relative">
          <LogoLogin className="h-12 object-contain sm:hidden" />
          <h1 className="font-bold text-3xl text-center text-font-1">
            {t("thankYou.congratulationsAss")}
          </h1>
          <p className="font-normal text-font-1 text-center">
            {t("thankYou.message")}{" "}
            <span className="underline text-foreground">
              {secondsLeft} {t("thankYou.seconds")}
            </span>
            {t("thankYou.notEvent")}{" "}
            <button onClick={logout} className="underline text-foreground">
              {t("thankYou.pressHere")}
            </button>{" "}
            {t("thankYou.enterNow")}
          </p>
        </div>
      </div>
    </div>
  );
}
