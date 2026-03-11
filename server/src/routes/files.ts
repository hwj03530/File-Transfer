import express from 'express';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import type { FileRecord } from '../types/file.js';
import { fileStore } from '../services/fileStore.js';
import { broadcastFileUploaded } from '../services/websocket.js';

const router = express.Router();

/**
 * 辅助函数：修复 Latin-1 编码的字符串为 UTF-8
 * multer/busboy 默认使用 Latin-1 编码解析文件名，需要转换为 UTF-8
 */
function fixLatin1ToUtf8(str: string): string {
  try {
    // 将 Latin-1 编码的字符串转换为 Buffer，再以 UTF-8 解码
    const bytes = Buffer.from(str, 'latin1');
    return bytes.toString('utf8');
  } catch (error) {
    console.error('Failed to fix encoding:', error);
    return str;
  }
}

/**
 * 中间件：修复 multer 文件名的编码问题
 */
function fixFilenameEncoding(req: express.Request, res: express.Response, next: express.NextFunction) {
  if (req.file && req.file.originalname) {
    const originalName = req.file.originalname;
    const fixedName = fixLatin1ToUtf8(originalName);

    console.log('Filename encoding fix:', {
      original: originalName,
      fixed: fixedName
    });

    // 直接修改 req.file.originalname
    req.file.originalname = fixedName;
  }
  next();
}

/**
 * 辅助函数：编码 Content-Disposition 头的文件名
 * 支持 RFC 5987 格式，确保中文文件名正确显示
 */
function encodeContentDisposition(filename: string): string {
  // RFC 5987 格式：filename*=UTF-8''<URL-encoded-filename>
  // 同时提供 fallback 的 ASCII filename
  const encodedFilename = encodeURIComponent(filename);

  // 尝试提取扩展名
  const extMatch = filename.match(/(\.[^.]+)$/);
  const ext = extMatch ? extMatch[1] : '';

  // 创建一个简单的 ASCII 文件名作为 fallback
  const asciiFallback = `file${ext}`;

  return `attachment; filename="${asciiFallback}"; filename*=UTF-8''${encodedFilename}`;
}

// 配置 multer 使用内存存储
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 }, // 限制 100MB
});

/**
 * 上传文件
 * POST /api/v1/files/upload
 * Body: FormData with 'file' field
 */
router.post('/upload', upload.single('file'), fixFilenameEncoding, (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: '没有上传文件' });
    }

    const fileId = uuidv4();
    const fileRecord: FileRecord = {
      id: fileId,
      name: file.originalname,
      size: file.size,
      mimeType: file.mimetype,
      status: 'pending',
      uploadTime: Date.now(),
      buffer: file.buffer
    };

    fileStore.addFile(fileRecord);

    // 通知所有 WebSocket 客户端
    broadcastFileUploaded({
      fileId: fileRecord.id,
      fileName: fileRecord.name,
      fileSize: fileRecord.size,
      mimeType: fileRecord.mimeType,
      uploadTime: fileRecord.uploadTime
    });

    res.json({
      success: true,
      file: {
        id: fileRecord.id,
        name: fileRecord.name,
        size: fileRecord.size,
        mimeType: fileRecord.mimeType,
        uploadTime: fileRecord.uploadTime
      }
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: '文件上传失败' });
  }
});

/**
 * 获取等待下载的文件列表
 * GET /api/v1/files/pending
 */
router.get('/pending', (req, res) => {
  const pendingFiles = fileStore.getPendingFiles().map(file => ({
    id: file.id,
    name: file.name,
    size: file.size,
    mimeType: file.mimeType,
    uploadTime: file.uploadTime
  }));

  res.json({ files: pendingFiles });
});

/**
 * 下载文件
 * GET /api/v1/files/:id/download
 */
router.get('/:id/download', (req, res) => {
  try {
    const { id } = req.params;
    const fileRecord = fileStore.getFile(id);

    if (!fileRecord) {
      return res.status(404).json({ error: '文件不存在' });
    }

    // 设置响应头 - 使用 RFC 5987 格式编码中文文件名
    res.setHeader('Content-Type', fileRecord.mimeType);
    res.setHeader('Content-Disposition', encodeContentDisposition(fileRecord.name));
    res.setHeader('Content-Length', fileRecord.size);

    // 发送文件内容
    res.send(fileRecord.buffer);

    // 更新文件状态为已下载
    fileStore.updateFileStatus(id, 'downloaded');
  } catch (error) {
    console.error('Download error:', error);
    res.status(500).json({ error: '文件下载失败' });
  }
});

/**
 * 删除文件
 * DELETE /api/v1/files/:id
 */
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const fileRecord = fileStore.getFile(id);

    if (!fileRecord) {
      return res.status(404).json({ error: '文件不存在' });
    }

    fileStore.deleteFile(id);
    res.json({ success: true });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: '文件删除失败' });
  }
});

/**
 * 获取所有文件
 * GET /api/v1/files
 */
router.get('/', (req, res) => {
  const allFiles = fileStore.getAllFiles().map(file => ({
    id: file.id,
    name: file.name,
    size: file.size,
    mimeType: file.mimeType,
    status: file.status,
    uploadTime: file.uploadTime
  }));

  res.json({ files: allFiles });
});

export default router;
