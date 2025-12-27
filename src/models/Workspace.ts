"use server"
import mongoose, { Schema, model, models, Model, Document } from "mongoose";
import {  IWorkspaceDocument } from "./types";


// 3️⃣ Extend Mongoose Document to include IUser


// 4️⃣ Define Mongoose schema
const workspaceSchema = new Schema<IWorkspaceDocument>({
  name: { type: String,  required: true },
  description: String,
  ownerId: { type: String, ref: "User", required: true  },
  members: [
    {
      userId: { type: String, ref: "User", required: true },
      role: { type: String, enum: ["ADMIN", "EDITOR", "VIEWER"], default: "ADMIN" },
    },
  ],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// // Compound index: ensures one Personal Workspace per user
workspaceSchema.index({ name: 1 }, { unique: true });


// 5️⃣ Create or reuse the model
const Workspace: Model<IWorkspaceDocument> =
  models.Workspace || model<IWorkspaceDocument>("Workspace", workspaceSchema);

export default Workspace;
