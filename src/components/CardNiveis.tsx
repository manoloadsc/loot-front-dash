interface CardNiveisProps {
  titulo: string;
  descricao: string;
  level: string;
  progresso: number;
}

export function CardNiveis({ titulo, descricao, level, progresso }: CardNiveisProps) {
  return (
    <div className="bg-foreground/5 dark:bg-background  rounded-2xl px-4 pt-4 pb-2 flex flex-col">
      <div className="flex items-center gap-4 mb-2">
        <div className="bg-background rounded-lg flex items-center justify-center">
        <div className="bg-gradient-to-r from-[#FFB800] to-[#EECD1E] rounded-lg text-background font-bold w-12 h-12 flex items-center justify-center">
          {level}
        </div>
        </div>
        <div className="flex flex-col">
          <span className="text-foreground font-bold text-lg leading-tight">{titulo}</span>
          <span className="text-xs text-foreground/70 leading-snug">{descricao}</span>
        </div>
      </div>
      <div className="w-full h-2 bg-foreground/5 dark:bg-foreground/10 rounded-full overflow-hidden mt-2">
        <div className="h-2 bg-gradient-to-r from-[#FFB800] to-[#EECD1E] rounded-full" style={{ width: `${progresso}%` }}></div>
      </div>
    </div>
  );
} 