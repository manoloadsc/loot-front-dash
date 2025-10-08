import ChatListItem from './ChatListItem'
import { useChatBot } from './ChatBot'
import { Plus } from 'lucide-react'
import { Button } from '../ui/button'
import { postMessage } from './apis'
import { useQueryClient } from '@tanstack/react-query'
import { cn } from '@/lib/utils'

export default function ChatList() {
  const { chats, handleSelectChat } = useChatBot()
  const queryClient = useQueryClient()

  async function handleCreateChat() {
    const res = await postMessage("", "", `Novo Chat #${chats.length + 1}`)
    
    handleSelectChat(res.id)
    queryClient.invalidateQueries({queryKey: ["chats"]})
  }

  return (
    <>
    <ul className="flex flex-col gap-2 overflow-auto max-h-[600px] min-h-[600px]">
      {chats?.map((chat) => (
        <ChatListItem chat={chat} key={chat.id} />
      ))}
    </ul>
      <Button className={cn("flex items-center w-full p-2 bg-gradient-to-r from-[#000000] to-[#424242] dark:from-[#FFFFFF] dark:to-[#afafaf] text-background hover:bg-foreground/90 rounded-lg")} onClick={handleCreateChat}><Plus width={16} height={16} /> Criar novo chat</Button>
    </>
  )
}
