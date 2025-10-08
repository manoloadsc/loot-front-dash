import { useQuery } from "@tanstack/react-query";
import Message, { ProductResponseComponent } from "./Message";
import { useChatBot } from "./ChatBot";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { ArrowLeft, FileText, Paperclip, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { getChatMessages, postMessage } from "./apis";
import { useToast } from "@/hooks/use-toast";

async function listenForAssistantResponse(
  id: string,
  handleServerEvent: (
    data: string,
    extraData: Array<ProductResponseComponent>
  ) => void,
  onClose?: (
    fullData: string,
    extraData: Array<ProductResponseComponent>
  ) => void
) {
  const response = await fetch(
    "https://api.loot.cx/api/gpt/stream?chatId=" + id,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  let fullText = "";

  if (!response.ok) {
    return;
  }

  const reader = response.body?.getReader();
  const decoder = new TextDecoder();

  let buffer = "";
  let extraData = [];

  while (true) {
    const str = await reader?.read();
    const value = str?.value;
    const done = str?.done;

    if (done) {
      onClose?.(fullText, extraData);
      break;
    }

    buffer += decoder.decode(value, { stream: true });

    let lines = buffer.split("\n\n");
    buffer = lines.pop() ?? "";

    for (const event of lines) {
      const eventLines = event.split("\n");
      const dataLines = eventLines
        .filter((line) => line.startsWith("data:"))
        .map((line) => line.replace("data: ", ""));

      const eventData = dataLines.join("\n");

      if (eventData) {
        try {
          const data = JSON.parse(eventData);
          const isValidExtraData =
            Array.isArray(data) &&
            data.length > 0 &&
            data.some(
              (d) =>
                d &&
                typeof d === "object" &&
                Object.keys(d).length > 0 &&
                (!Array.isArray(d.data) || d.data.length > 0)
            );

          if (isValidExtraData) {
            extraData = data;
          } else {
            fullText += eventData;
          }
        } catch (error) {
          fullText += eventData;
        }
        handleServerEvent(eventData, extraData);
      }
    }
  }
}

export interface Message {
  id: string;
  message: string;
  role: "assistant" | "user" | "tool";
  createdAt: Date;
  fileMetadata?: {
    name: string;
    size: number;
    type: string;
  }[];
  data: Array<ProductResponseComponent>;
}

export default function Chat() {
  const { selectedChat: id } = useChatBot();
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["chats", id],
    queryFn: () => getChatMessages(id ?? ""),
  });
  const [prompt, setPrompt] = useState("");
  const [isFilePopupOpen, setIsFilePopupOpen] = useState(false);
  const [file, setFile] = useState<File | undefined>(undefined);
  const ChatRef = useRef<HTMLUListElement>(null); 
  const {toast} = useToast();
  const chatMessages: Message[] = data?.messages ?? [];
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState(chatMessages);

  useEffect(() => {
    setMessages(chatMessages);
    localStorage.setItem("selectedChat", id ?? "");
    if(chatMessages.length > 0 && chatMessages.at(-1)?.role === "user") {
      handleAssistantType()
    }
  }, [data]);

  const scrollToBottom = () => {
    if (ChatRef?.current) {
      ChatRef.current.scrollTo({ top: ChatRef.current.scrollHeight });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleAssistantType = useCallback(function () {
    listenForAssistantResponse(
          id ?? "",
          async (chunk) => {
            setMessages((old) => {
              const existingIndex = old.findIndex(
                (m) => m.id === "assistant-stream"
              );

              if (existingIndex !== -1) {
                const updated = [...old];
                updated[existingIndex] = {
                  ...updated[existingIndex],
                  message: updated[existingIndex].message + chunk,
                };
                return updated;
              } else {
                return [
                  ...old,
                  {
                    id: "assistant-stream",
                    role: "assistant",
                    message: chunk,
                    createdAt: new Date(),
                    data: [],
                  },
                ];
              }
            });
          },
          () => {
            refetch();
            setPrompt("")
            setIsTyping(false);
          }
        );
  }, [id, refetch])

  async function handleSendMessage() {
    if (prompt === "") return;
    setPrompt("");
    setFile(undefined);
    try {
      const res = await postMessage(id ?? "", prompt, undefined, file);
      setMessages((old) => [...old, res]);
      setIsTyping(true);
      handleAssistantType()
      scrollToBottom();
    } catch (error) {
      console.error(error);
      toast({title: "Erro ao enviar a mensagem", description: "Tente novamente mais tarde.", variant: "destructive"});
      return
    }
  }

  function handlePrompt(event: React.ChangeEvent<HTMLInputElement>) {
    setPrompt(event.target.value);
  }

  function handleSelectFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if(!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast({title: "O arquivo deve ter no máximo 5MB", description: "Por favor, envie um arquivo menor.", variant: "destructive"});
      return;
    }
    setFile(file);
    setIsFilePopupOpen(false);
  }

  return (
    <>
      <ul
        className="pb-2 px-3 flex flex-col gap-2 min-h-[600px] max-h-[600px] max-w-full overflow-y-scroll thin-scrollbar"
        ref={ChatRef}
      >
        <Message message={{ id: "assistant", role: "assistant", message: `Olá, sou o Mini Jeff Bezzos, a IA da Loot. Estou aqui para te ajudar na sua operação de vendas da Amazon. \n\n Tenho todo conhecimento de um Mentor da Amazon e posso te ajudar com: \n\n- Análise de produto\n- Dúvidas sobre a Amazon\n-  Quais produtos vender\n- Como vender\n\nPergunte o que quiser, estou aqui para ajudar!`, createdAt: new Date(), data: [] }} />
        {isLoading && <p>Carregando...</p>}
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
      </ul>
      <div className="flex bg-[#151515] rounded-3xl py-1 px-2 items-center border-2 border-foreground/10 relative">
        {isFilePopupOpen && <div className="bg-black flex flex-col absolute -top-0 -translate-y-full rounded-lg border border-foreground/10 p-3">
          <p className="text-sm bold">Envie arquivos</p>
          <p className="text-[10px] mb-3 text-[#858585]">Tamanho máximo: 5MB</p>

          <Button className="flex gap-3 bg-foreground/10 rounded-lg px-3 py-2" onClick={() => document.getElementById("upload")?.click()}><FileText color="#fff" />Envie seu arquivo</Button>
        </div>}
        { file && (
          <div className="flex items-center gap-2 border-2 border-foreground/10 bg-black rounded-lg px-3 py-2 absolute -top-0 -translate-y-full">
            <p className="text-sm">{file.name}</p>
            <button onClick={() => setFile(undefined)}>
              <X color="#fff" />
            </button>
          </div>
        )}
        <input 
        className="hidden"
        type="file" id="upload" accept="application/pdf,application/vnd.ms-excel,.doc,.docx,.xml,.xlsm,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"  onChange={handleSelectFile} />
        <Button className="p-1" onClick={() => setIsFilePopupOpen(!isFilePopupOpen)}>
          <Paperclip color="#fff" width={20} height={20} />
        </Button>
        <Input
          type="text"
          value={prompt}
          className="w-full bg-transparent outline-none p-1"
          onChange={handlePrompt}
          disabled={isTyping}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
        />
        <Button
          className="flex items-center justify-center rounded-full bg-[#d9d9d9] p-0 w-8 h-8"
          onClick={handleSendMessage}
        >
          <ArrowLeft
            color="#000"
            className="rotate-90"
            width={20}
            height={20}
          />
        </Button>
      </div>
    </>
  );
}
