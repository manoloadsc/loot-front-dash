import { ArrowRight, Rocket } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import LanguageToggle from "./ToogleLanguages";
import { useState, useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ModeToggle } from "@/components/mode-togle";
import LogoLogin from "./LogoLogin";

export default function HeaderLogin() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true); // Estado inicial de carregamento

  // Simula carregamento inicial
  useEffect(() => {
    const simulateLoad = setTimeout(() => {
      setLoading(false);
    }, 800); // Simula 1.5 segundos de carregamento

    return () => clearTimeout(simulateLoad);
  }, []);

  const navigateRegister = () => {
    navigate("/register");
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
            <Skeleton className="h-4 w-32 rounded-full bg-foreground/30" />
          ) : (
            <p className="font-medium text-foreground text-font-1 text-xs md:text-base">
              {t("login.NotAccount")}
            </p>
          )}
          {loading ? (
            <Skeleton className="h-4 w-4 ml-2 bg-foreground/30 rounded-full" />
          ) : (
            <ArrowRight className="h-4" />
          )}
        </div>

        <button
          onClick={navigateRegister}
          className={`gradient-primary text-black rounded-xl py-2 px-6 md:py-2.5 md:px-10 font-medium whitespace-nowrap flex items-center gap-2 ${
            loading && "opacity-50 cursor-not-allowed"
          }`}
          disabled={loading} 
        >
          {loading ? (
            <Skeleton className="h-6 w-24 rounded-xl bg-transparent" />
          ) : (
            t("login.createAccountNow")
          )}
          {loading ? (
            <Skeleton className="h-4 w-4 ml-2 rounded-full bg-transparent" />
          ) : (
            <Rocket className="h-4 ml-2" />
          )}
        </button>
      </div>
    </header>
  );
}
