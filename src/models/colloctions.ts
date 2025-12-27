"use server"
import mongoose, { Schema, model, models, Document } from "mongoose";
import { ICollectionDocument } from "./types";



const collectionSchema = new Schema<ICollectionDocument>(
  {
    name: { type: String, required: true },
    workspaceId : {
        type: String,
        ref:"Workspace",
        required : true
    },
  },
  { timestamps: true } // automatically adds createdAt and updatedAt
);

const Collection = models.Collection || model<ICollectionDocument>("Collection", collectionSchema);

export default Collection;
