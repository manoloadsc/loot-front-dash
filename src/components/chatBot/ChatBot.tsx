import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { ArrowLeft, BotMessageSquare } from "lucide-react";
import { createContext, useContext, useEffect, useState } from "react";
import ChatList from "./ChatList";
import Chat from "./Chat";
import { Button } from "../ui/button";
import { postMessage } from "./apis";


interface ChatBotContext {
  chats: Chat[]
  selectedChat: string | null
  handleSelectChat: (chatId: string) => void
  handleDeleteChat: (chatId: string) => void
}

export interface Chat {
  id: string;
  title: string;
  createdAt: string;
}

async function getChats() {
  const {data} = await axios.get('https://api.loot.cx/api/gpt/chats', {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    }
  })
  return data as Chat[]
} 

const ChatBotContext = createContext({} as ChatBotContext)

export default function ChatBot() {
  const {data: chats} = useQuery({ queryKey: ['chats'], queryFn: getChats, refetchInterval: 100000 })
  const [selectedChat, setSelectedChat] = useState<string | null>(localStorage?.getItem('selectedChat') || null);
  const [chatList, setChatList] = useState<Chat[]>(chats || []);
  const queryClient = useQueryClient()

  function handleSelectChat(chatId: string | null) {
    setSelectedChat(chatId);
  }

  function handleDeleteChat(chatId: string) {
    setChatList(chatList.filter(chat => chat.id !== chatId));
  }

  const chatName = selectedChat ? chats?.find(chat => chat.id === selectedChat)?.title : null

  async function createChatIfDoesntExist() {
    const {data} = await postMessage("", "", "Seu primeiro Chat!");
    queryClient.invalidateQueries({queryKey: ["chats"]})
    setSelectedChat(data.id)
  }

  useEffect(() => {
    if(chats?.length === 0) {
      createChatIfDoesntExist()
    }
    if(chats?.length === 1) {
      setSelectedChat(chats[0].id)
    }
    setChatList(chats || [])
  }, [chats])

  if(!chats) return null
  
  return (
    <ChatBotContext.Provider value={{chats: chatList, selectedChat, handleSelectChat, handleDeleteChat}}>
      <header className="flex items-center gap-1 border-b border-foreground/30 p-2 max-h-[200px]">
        {
          selectedChat && (
            <Button className="p-1" onClick={() => handleSelectChat(null)}>
              <ArrowLeft />
            </Button>
          )
        }
        <div className="flex items-center gap-2 w-full">
          <div className="px-2 flex items-center py-2 border border-foreground/30 rounded-full bg-black/50">
            <BotMessageSquare className="h-4 w-4" /> 
          </div>
          <div className="flex flex-col">
            <p className="w-fit">Mini Jeff Bezos</p>
            <p className="w-fit text-[10px] text-muted-foreground">Online {chatName && `: ${chatName}`}</p>
          </div>
        </div>
      </header>
      <main className="p-2 h-full">
        {selectedChat ? (
          <Chat key={selectedChat} />
        ) : 
          <ChatList/>
        }
      </main>
    </ChatBotContext.Provider>
  )
}

export function useChatBot() {
  return useContext(ChatBotContext)
}
