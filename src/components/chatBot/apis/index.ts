import axios from "axios";

const BASE_URL = 'https://api.loot.cx/api/';

export async function deleteChat(id: string) {
  axios.delete(`${BASE_URL}gpt/chats/${id}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
}

export async function updateChatTitle(id: string, title: string) {
  axios.put(
    `${BASE_URL}gpt/chats/${id}`,
    { title },
    { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
  );
}

export async function getChatMessages(id: string) {
  const { data } = await axios.get(
    `${BASE_URL}gpt/chats/${id}`,
    { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
  );
  return data;
}

export async function postMessage(id: string, message: string, title?: string, file?: File) {
  const formData = new FormData();
  const urlParams = new URLSearchParams();
  urlParams.append("question", message);
  urlParams.append("chatId", id);
  if (title) urlParams.append("title", title);
  if (file) formData.append("file", file);

  const { data } = await axios.post(
    `${BASE_URL}gpt/chat-plataform?${urlParams.toString()}`,
    formData,
    { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
  );
  return data;
}