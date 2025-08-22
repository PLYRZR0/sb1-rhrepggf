type Subscriber = (data: any) => void;

class RealtimeClient {
  private subscribers = new Map<string, Set<Subscriber>>();

  subscribe(channel: string, callback: Subscriber): () => void {
    if (!this.subscribers.has(channel)) {
      this.subscribers.set(channel, new Set());
    }
    
    this.subscribers.get(channel)?.add(callback);

    return () => {
      this.subscribers.get(channel)?.delete(callback);
      if (this.subscribers.get(channel)?.size === 0) {
        this.subscribers.delete(channel);
      }
    };
  }

  publish(channel: string, data: any): void {
    queueMicrotask(() => {
      this.subscribers.get(channel)?.forEach(callback => {
        try {
          callback(data);
        } catch (err) {
          console.error(`Error in realtime callback for channel ${channel}:`, err);
        }
      });
    });
  }
}

export const realtime = new RealtimeClient();