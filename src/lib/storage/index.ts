import { DatabaseError, DB_ERRORS } from '../database/errors';

class FileStorage {
  private storage: Map<string, string> = new Map();

  async upload(bucket: string, path: string, file: File): Promise<string> {
    try {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const key = `${bucket}/${path}`;
          this.storage.set(key, reader.result as string);
          const publicUrl = this.getPublicUrl(bucket, path);
          resolve(publicUrl);
        };
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
      });
    } catch (err) {
      throw new DatabaseError('Failed to upload file', DB_ERRORS.STORAGE, err);
    }
  }

  getPublicUrl(bucket: string, path: string): string {
    const key = `${bucket}/${path}`;
    const data = this.storage.get(key);
    if (!data) {
      throw new DatabaseError('File not found', DB_ERRORS.NOT_FOUND);
    }
    return data;
  }

  async remove(bucket: string, path: string): Promise<void> {
    const key = `${bucket}/${path}`;
    this.storage.delete(key);
  }
}

export const storage = new FileStorage();