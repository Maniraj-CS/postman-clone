"use server"
import mongoose, { Schema, model, models , Model } from "mongoose";
import { IUser } from "./types";

const userSchema = new Schema<IUser>({
  _id: String, // use Clerk user.id
  name: String,
  email: { type: String, unique: true },
  image: String,
});

const User: Model<IUser> = models.User || model<IUser>("User", userSchema);
export default User;
