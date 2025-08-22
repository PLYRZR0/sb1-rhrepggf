import { request } from '../api';
import type { ChatRoom, ChatMessage } from '../../types/chat';

export async function getRooms() {
  return request<ChatRoom[]>('/chat/rooms');
}

export async function getMessages(roomId: string) {
  return request<ChatMessage[]>(`/chat/rooms/${roomId}/messages`);
}

export async function sendMessage(roomId: string, content: string) {
  return request<ChatMessage>(`/chat/rooms/${roomId}/messages`, {
    method: 'POST',
    body: JSON.stringify({ content }),
  });
}

export async function createRoom(carId: string, sellerId: string) {
  return request<ChatRoom>('/chat/rooms', {
    method: 'POST',
    body: JSON.stringify({ carId, sellerId }),
  });
}