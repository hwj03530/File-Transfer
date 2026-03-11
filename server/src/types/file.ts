export interface FileRecord {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  status: 'pending' | 'downloaded' | 'deleted';
  uploadTime: number;
  buffer: Buffer;
}
