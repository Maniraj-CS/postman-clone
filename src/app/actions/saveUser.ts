"use server";

import db from "@/lib/db";
import User from "@/models/user";
import { currentUser } from "@clerk/nextjs/server";

export async function saveUserIfNotExists() {
  await db; // wait for DB connection

  const user = await currentUser();
  if (!user) return;

  const existingUser = await User.findById(user.id);
  if (existingUser) return;

  await User.create({
    _id: user.id,
    name: user.fullName ?? "",
    email: user.primaryEmailAddress?.emailAddress ?? "",
    image: user.imageUrl,
  });
}
