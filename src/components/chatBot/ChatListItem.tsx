import { Button } from "../ui/button";
import { Check, Edit, Save, Trash, X } from "lucide-react";
import { Chat, useChatBot } from "./ChatBot";
import { useState } from "react";
import { Input } from "../ui/input";
import { deleteChat, updateChatTitle } from "./apis";
import { formatCreatedAt } from "@/utils/formatedCreatedAt";

export default function ChatListItem({
  chat: { id, title: originalTitle, createdAt },
}: {
  chat: Chat;
}) {
  const { handleSelectChat, handleDeleteChat } = useChatBot();
  const [title, setTitle] = useState(originalTitle);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setTitle(e.target.value);
  }

  function handleSaveTitle() {
    if (isEditing) {
      updateChatTitle(id, title);
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  }

  function handleConfirmDelete() {
    if (isDeleting) {
      deleteChat(id);
      if(id === localStorage.getItem("selectedChat")) localStorage.removeItem("selectedChat");
      handleDeleteChat(id);
      setIsDeleting(false);
    } else {
      setIsDeleting(true);
    }
  }

  return (
    <li key={id} className="group flex items-center justify-between bg-foreground/5 rounded-lg px-2">
      <Button
        className="flex px-0 items-center gap-2 w-full justify-start"
        onClick={() => !isEditing && handleSelectChat(id)}
      >
        <div className="w-full flex justify-start px-2 ">
          {isEditing ? (
            <Input
              className="w-full bg-transparent p-0 border-none m-0"
              autoFocus
              onChange={handleTitleChange}
              value={title}
            />
          ) : (
            <div className="flex justify-between w-full">
            <p>{title}</p>
            <p className="text-sm text-muted-foreground/40">{formatCreatedAt(createdAt)}</p>
            </div>
          )}
        </div>
      </Button>
      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out">
        {isDeleting ? (
          <>
          <Button
            className="rounded-full bg-white/50 w-7 h-7 p-0 flex items-center justify-center"
            onClick={() => setIsDeleting(false)}
            >
            <X width={15} height={15} />
          </Button>
          <Button
            className="rounded-full bg-red-500 w-7 h-7 p-0 flex items-center justify-center"
            onClick={handleConfirmDelete}
            >
            <Check width={15} height={15} />
          </Button>
            </>
        ) : (
          <>
            <Button
              onClick={handleSaveTitle}
              className="rounded-full border-ring w-9 h-7 p-0 flex items-center justify-center"
            >
              {isEditing ? <Save width={15} height={15} /> : <Edit width={15} height={15} />}
            </Button>
            <Button
              className="w-7 h-7 p-0 flex items-center justify-center"
              onClick={handleConfirmDelete}
            >
              <Trash color="red" width={15} height={15} />
            </Button>
          </>
        )}
      </div>
    </li>
  );
}
