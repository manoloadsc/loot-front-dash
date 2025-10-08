import { useTheme } from "@/components/theme-provider";

interface LogoProps {
  className?: string;
}

const LogoLogin = ({ className }: LogoProps) => {
  const { theme } = useTheme();
  console.log

  const logoFullSrc = theme === "dark" 
  ? "/images/LOOTBRANCA.png" 
  : "/images/LOOT.png"

  return (
    <div>
      <img
        key={logoFullSrc} // força o React a recarregar a imagem ao mudar o tema
        src={logoFullSrc}
        alt="logo"
        className={className}
      />
    </div>
  );
};

export default LogoLogin;
