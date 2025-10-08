import { useUserProfileHook } from "@/hooks/userProfile";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useQuery } from "@tanstack/react-query";
import { BotMessageSquare, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { getInitialsFromTwoNames } from "@/utils/formatName";
import TextMessage from "./TextMessage";
import ProductMessage from "./ProductMessage";
import type { Message } from "./Chat";
import { memo } from "react";

interface ProductChatAI {
  image: string;
  title: string;
  tags: string[];
  price: number;
  monthlySales: number;
  category: string;
  subcategory: string;
  rating: number;
  url: string;
}

export type ProductResponseComponent = {
  data: ProductChatAI[];
  type: "product";
};

export default memo(function Message({
  message,
  ref,
}: {
  message: Message;
  ref?: React.ForwardedRef<HTMLDivElement>;
}) {
  const { getUserProfile } = useUserProfileHook();
  async function getAvatar() {
    const profile = await getUserProfile();
    return profile;
  }

  const { data: profile } = useQuery({
    queryKey: ["avatar"],
    queryFn: getAvatar,
  });

  const data =
    typeof message.data === "string" ? JSON.parse(message.data) : message.data;

  const ComponentByMessage = {
    assistant: <TextMessage message={message} />,
    user: <TextMessage message={message} />,
    tool: <ProductMessage products={data} />,
  };

  if (
    message.role === "tool" &&
    (!data || data.length === 0 || data?.[0]?.data?.length === 0)
  )
    return null;

  return (
    <>
      <div
        className={cn("flex gap-2 items-start", {
          "flex-row-reverse": message.role === "user",
        })}
        ref={ref}
      >
        {message.role === "user" ? (
          <Avatar className="w-8 h-8 rounded-full">
            <AvatarImage className="bg-contain" src={profile?.picture || ""} />
            <AvatarFallback className="rounded-full bg-background text-foreground text-sm">
              {getInitialsFromTwoNames(
                profile?.fistName || "AN",
                profile?.lastName || "AN"
              )}
            </AvatarFallback>
          </Avatar>
        ) : (
          <div className="px-2 flex items-center py-2 border border-foreground/30 rounded-full bg-black/50">
            <BotMessageSquare className="h-4 w-4" />
          </div>
        )}
        <div
          className={cn(
            "relative flex w-full max-w-[calc(100%-16px)] flex-col gap-2",
            {
              "items-start": message.role === "assistant",
              "items-end": message.role === "user",
            }
          )}
        >
          {ComponentByMessage[message.role]}
        </div>
      </div>
      {message.role === "user" &&
        message?.fileMetadata &&
        message?.fileMetadata?.length > 0 && (
          <div
            className={cn("flex gap-2 items-start flex-row-reverse")}
          >
            <Avatar className="w-8 h-8 rounded-full">
              <AvatarImage
                className="bg-contain"
                src={profile?.picture || ""}
              />
              <AvatarFallback className="rounded-full bg-background text-foreground text-sm">
                {getInitialsFromTwoNames(
                  profile?.fistName || "AN",
                  profile?.lastName || "AN"
                )}
              </AvatarFallback>
            </Avatar>
            <div className="px-2 flex items-center py-2 border border-foreground/30 rounded-lg rounded-tr-none bg-black gap-2">
              <FileText color="#fff" />
              <span className="text-sm text-foreground">
                {message.fileMetadata[0].name}
              </span>
            </div>
          </div>
        )}
    </>
  );
});
