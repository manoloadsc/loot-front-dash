import { ArrowRight, CircleUser } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import LanguageToggle from "./ToogleLanguages";
import { ModeToggle } from "@/components/mode-togle";
import LogoLogin from "./LogoLogin";

export default function HeaderRegister() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true); // Estado de carregamento

  useEffect(() => {
    // Simula um carregamento inicial
    const simulateLoad = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(simulateLoad);
  }, []);

  const navigateLogin = () => {
    navigate("/login");
  };

  return (
    <header className="h-16 flex items-center justify-between px-4 flex-wrap sm:flex-nowrap">
      <button
        onClick={() => (window.location.href = "https://loot.cx/")}
      >
        {loading ? (
          <Skeleton className="h-8 w-32 hidden rounded-xl sm:block bg-foreground/30" />
        ) : (
          <LogoLogin className="h-10 object-contain hidden sm:block" />
        )}
      </button>

      <div className="flex items-center space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto gap-2 justify-center sm:justify-end">
        {loading ? (
                  <Skeleton className="h-8 w-8 hidden sm:flex bg-foreground/30 rounded-full" />
                ) : (
                  <ModeToggle className="hidden sm:flex" />
                )}
        
        {loading ? (
          <Skeleton className="h-8 w-8 rounded-full bg-foreground/30" />
        ) : (
          <LanguageToggle />
        )}

        <div className="flex items-center p-0 m-0">
          {loading ? (
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-32 rounded-full bg-foreground/30" />
              <Skeleton className="h-4 w-4 rounded-full bg-foreground/30" />
            </div>
          ) : (
            <>
              <p className="font-medium text-font-1 text-xs md:text-base">
                {t("signup.haveAccount")}
              </p>
              <ArrowRight className="h-4" />
            </>
          )}
        </div>

        {loading ? (
          <button
            className={`bg-foreground/60 rounded-xl py-2 px-6 md:py-2.5 md:px-8 font-medium whitespace-nowrap flex items-center gap-2 ${
              loading && "opacity-50 cursor-not-allowed"
            }`}
            onClick={navigateLogin}
            disabled={loading}
          >
            <Skeleton className="h-6 w-24 rounded-full bg-transparent" />
            <Skeleton className="h-4 w-4 ml-2 rounded-full bg-transparent" />
          </button>
        ) : (
          <button
            className={`gradient-primary text-black rounded-xl py-2 px-6 md:py-2.5 md:px-8 font-medium whitespace-nowrap flex items-center gap-2`}
            onClick={navigateLogin}
          >
            {t("signup.loginNow")}
            <CircleUser className="h-4 ml-2" />
          </button>
        )}
      </div>
    </header>
  );
}
