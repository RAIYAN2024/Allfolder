export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ApiKeyData {
  createdAt: Date;
  lastUsed: Date | null;
  usageCount: number;
}

export interface UploadedFile {
  originalname: string;
  filename: string;
  path: string;
  size: number;
  mimetype: string;
}

export interface ProcessedFile extends Omit<UploadedFile, "path"> {
  path: string;
}
