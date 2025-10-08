import { useTheme } from "@/components/theme-provider";

interface LogoProps {
  className?: string;
  open: boolean;
}

const Logo = ({ className, open }: LogoProps) => {
  const { theme } = useTheme();
  console.log

  // Verifica o tema e define o caminho da logo
  const logoSrc = theme === "dark"
    ? "/images/logo-icon-branca.png"
    : "/images/logo-icon.png";

  const logoFullSrc = theme === "dark" 
  ? "/images/LOOTBRANCA.png" 
  : "/images/LOOT.png"

  return (
    <div>
      <img
        key={logoSrc} // força o React a recarregar a imagem ao mudar o tema
        src={open ? logoFullSrc : logoSrc}
        alt="logo"
        className={className}
      />
    </div>
  );
};

export default Logo;
