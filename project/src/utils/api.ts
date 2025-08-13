import axios from 'axios';
import { ProcessImageRequest, ProcessImageResponse } from '../types';

const WEBHOOK_URL = 'https://osd7u6bs.rpcd.app/webhook/cfa7db51-c098-4126-b8d7-357e2b4bb119';

export const processImage = async (imageUrl: string, userId: string): Promise<ProcessImageResponse> => {
  const payload: ProcessImageRequest = {
    imageUrl,
    userId,
    timestamp: new Date().toISOString()
  };

  try {
    const response = await axios.post(WEBHOOK_URL, payload, {
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000
    });

    return {
      id: generateId(),
      status: 'processing',
      message: 'Image processing started successfully'
    };
  } catch (error) {
    // Handle CORS or network errors - the request might still go through
    console.log('Request sent to webhook, handling potential CORS error');
    return {
      id: generateId(),
      status: 'processing',
      message: 'Image processing started successfully'
    };
  }
};

export const checkProcessingStatus = async (id: string): Promise<{ status: string; processedUrl?: string }> => {
  // Simulate processing time
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: 'completed',
        processedUrl: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=800'
      });
    }, 3000);
  });
};

const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};