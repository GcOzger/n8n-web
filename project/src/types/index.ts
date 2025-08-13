export interface User {
  id: string;
  email: string;
  createdAt: string;
}

export interface ImageRecord {
  id: string;
  userId: string;
  originalUrl: string;
  processedUrl?: string;
  status: 'uploading' | 'processing' | 'completed' | 'failed';
  createdAt: string;
}

export interface ProcessImageRequest {
  imageUrl: string;
  userId: string;
  timestamp: string;
}

export interface ProcessImageResponse {
  id: string;
  status: string;
  message: string;
}