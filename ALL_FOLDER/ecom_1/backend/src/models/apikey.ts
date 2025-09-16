import mongoose, { Schema, Document } from "mongoose";

export interface IApiKey extends Document {
  keyHash: string;
  revoked: boolean;
  createdAt: Date;
}

const ApiKeySchema = new Schema<IApiKey>({
  keyHash: { type: String, required: true, unique: true, index: true },
  revoked: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export const ApiKey = mongoose.model<IApiKey>("ApiKey", ApiKeySchema);
