import type { FileRecord } from '../types/file.js';

class FileStore {
  private files: Map<string, FileRecord> = new Map();

  addFile(record: FileRecord) {
    this.files.set(record.id, record);
  }

  getFile(id: string): FileRecord | undefined {
    return this.files.get(id);
  }

  getPendingFiles(): FileRecord[] {
    return Array.from(this.files.values()).filter(
      (file) => file.status === 'pending'
    );
  }

  updateFileStatus(id: string, status: FileRecord['status']) {
    const file = this.files.get(id);
    if (file) {
      file.status = status;
    }
  }

  deleteFile(id: string) {
    this.files.delete(id);
  }

  getAllFiles(): FileRecord[] {
    return Array.from(this.files.values());
  }
}

export const fileStore = new FileStore();
