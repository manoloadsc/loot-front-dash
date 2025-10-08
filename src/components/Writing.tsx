import { BotMessageSquare } from "lucide-react";
import { Avatar } from "./ui/avatar";

export function Writing() {
  return (
    <div className="flex w-full gap-2">
      <Avatar className="w-10 h-10 rounded-full bg-background flex items-center justify-center border border-foreground/30">
        <BotMessageSquare />
      </Avatar>

      <p className="p-4 bg-background border border-foreground/30 rounded-tr-xl rounded-b-xl max-w-[90%] sm:max-w-96 break-words">
        <span className="inline-flex space-x-1 items-center h-6 pl-2">
          <span className="w-1 h-1 rounded-full bg-current animate-[bounce_0.6s_infinite_ease-in-out] [animation-delay:-0.32s]"></span>
          <span className="w-1 h-1 rounded-full bg-current animate-[bounce_0.6s_infinite_ease-in-out] [animation-delay:-0.16s]"></span>
          <span className="w-1 h-1 rounded-full bg-current animate-[bounce_0.6s_infinite_ease-in-out]"></span>
        </span>
      </p>
    </div>
  );
}
