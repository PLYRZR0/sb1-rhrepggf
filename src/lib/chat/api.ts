import { db } from '../database/storage';
import { realtime } from '../realtime';
import { DatabaseError, DB_ERRORS } from '../database/errors';
import type { ChatRoom, ChatMessage } from './types';
import type { Car } from '../cars/types';
import type { Profile } from '../profile/types';

export async function getRooms(userId: string): Promise<ChatRoom[]> {
  const rooms = db.find<ChatRoom>('chat_rooms', {
    $or: [{ buyerId: userId }, { sellerId: userId }]
  });

  // Enrich with car and user details
  return Promise.all(rooms.map(async room => {
    const car = db.findOne<Car>('cars', { id: room.carId });
    const buyer = db.findOne<Profile>('profiles', { userId: room.buyerId });
    const seller = db.findOne<Profile>('profiles', { userId: room.sellerId });

    return {
      ...room,
      car: car ? {
        brand: car.brand,
        model: car.model,
        year: car.year
      } : undefined,
      buyer: buyer ? {
        displayName: buyer.displayName
      } : undefined,
      seller: seller ? {
        displayName: seller.displayName
      } : undefined
    };
  }));
}

export async function getMessages(roomId: string): Promise<ChatMessage[]> {
  return db.find<ChatMessage>('chat_messages', { roomId });
}

export async function createRoom(
  carId: string,
  buyerId: string,
  sellerId: string
): Promise<ChatRoom> {
  // Check if room already exists
  const existing = db.findOne<ChatRoom>('chat_rooms', {
    carId,
    buyerId,
    sellerId
  });

  if (existing) {
    return existing;
  }

  const now = new Date().toISOString();
  return db.insert<ChatRoom>('chat_rooms', {
    carId,
    buyerId,
    sellerId,
    status: 'active',
    createdAt: now,
    updatedAt: now
  });
}

export async function sendMessage(
  roomId: string,
  senderId: string,
  content: string
): Promise<ChatMessage> {
  // Validate room exists
  const room = db.findOne<ChatRoom>('chat_rooms', { id: roomId });
  if (!room) {
    throw new DatabaseError('Chat room not found', DB_ERRORS.NOT_FOUND);
  }

  // Create message
  const message = db.insert<ChatMessage>('chat_messages', {
    roomId,
    senderId,
    content,
    read: false,
    createdAt: new Date().toISOString()
  });

  // Update room timestamp
  db.update<ChatRoom>('chat_rooms', roomId, {
    updatedAt: new Date().toISOString()
  });

  return message;
}

export async function markMessagesAsRead(messageIds: string[]): Promise<void> {
  for (const id of messageIds) {
    db.update<ChatMessage>('chat_messages', id, { read: true });
  }
}