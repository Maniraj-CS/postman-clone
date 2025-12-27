
import { ObjectId } from "mongoose";



export interface IUser {
  _id: String
  name: String
  email: String
  image: String
}

export enum MEMBER_ROLE {
  ADMIN = "ADMIN",
  EDITOR = "EDITOR",
  VIEWER = "VIEWER",
}

// 1️⃣ Define TypeScript interface for a workspace member
export interface IWorkspaceMember {
  _id?: string;
  userId: string;
  role: "ADMIN" | "EDITOR" | "VIEWER";
}

// 2️⃣ Define TypeScript interface for Workspace
export interface IWorkspace {
  _id?: string;
  name: string;
  description?: string;
  ownerId: string;
  members: IWorkspaceMember[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IWorkspaceDocument extends IWorkspace, Document { }

export interface ICollectionDocument extends Document {
  name: string;
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

export enum REST_METHOD {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  PATCH = "PATCH",
  DELETE = "DELETE",
}

export interface RequestRun {
  _id?: string;
  requestId: IRequest;
  request?: any;
  status?: number;
  satatusText?: string;
  headers?: any;
  body?: any;
  duration?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IRequest {
  _id?: string;
  name: string;
  method: REST_METHOD;
  url: string;
  parameters?: any;
  headers?: any;
  body?: any;
  response?: any;
  collection : ICollectionDocument;
  run?: RequestRun[];
  createdAt : Date;
  updatedAt : Date;
}

