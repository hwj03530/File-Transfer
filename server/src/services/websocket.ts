import { WebSocketServer, WebSocket } from 'ws';

interface WebSocketMessage {
  type: 'file_uploaded';
  fileId: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  uploadTime: number;
}

let wss: WebSocketServer | null = null;

export function initWebSocketServer(port: number) {
  wss = new WebSocketServer({ port });

  wss.on('connection', (ws: WebSocket) => {
    console.log('WebSocket client connected');

    ws.on('close', () => {
      console.log('WebSocket client disconnected');
    });
  });

  console.log(`WebSocket server listening on port ${port}`);
}

export function broadcastFileUploaded(fileData: {
  fileId: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  uploadTime: number;
}) {
  const message: WebSocketMessage = {
    type: 'file_uploaded',
    ...fileData
  };

  if (wss) {
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(message));
      }
    });
  }
}

export function getWebSocketClientsCount(): number {
  return wss?.clients.size || 0;
}
