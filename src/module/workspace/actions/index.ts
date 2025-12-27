"use server"

import db from "@/lib/db"
import User from "@/models/user"
import { currentUser } from "@clerk/nextjs/server"
import Workspace from "@/models/Workspace"
import { MEMBER_ROLE } from "@/models/types" //Enum = Admib | Editor  | Viewer


export const initializeWorkspace = async () => {

    const user = await currentUser();

    if (!user) {
        return {
            success: false,
            error: "User not found"
        }
    }

    try {

        // Connect to MongoDB
        await db;

        // Upsert the workspace
        const workspace = await Workspace.findOneAndUpdate({
            ownerId: user.id,
            name: "Personal Workspace"
        }, {
            $setOnInsert: {
                name: "Personal Workspace",
                description: "Default workspace for personal use",
                ownerId: user.id,
                members: [
                    {
                        userId: user.id,
                        role: MEMBER_ROLE.ADMIN,
                    },
                ],
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        }, { upsert: true, new: true } // create if not exists, return new doc
        )

        return {
            success: true,
            workspace,
        };


    } catch (error) {

        console.error("Error initializing workspace:", error);
        return {
            success: false,
            error: "Failed to initialize workspace",
        };

    }
}


export async function getWorkspaces() {
    const user = await currentUser();

    if (!user) throw new Error("Unauthorized");

    await db; // ensure DB is connected


    const workspaces = await Workspace.find({
        $or: [
            { ownerId: user.id }, // user is owner
            { "members.userId": user.id }, // user is a member
        ],
    }).sort({ createdAt: 1 }); // ascending order by createdAt


    return workspaces.map((w: any) => ({
        id: w._id ? String(w._id) : undefined,
        name: w.name,
        description: w.description ?? null,
        ownerId: w.ownerId,
        members: (w.members || []).map((m: any) => ({
            _id: m._id ? String(m._id) : undefined,
            userId: m.userId,
            role: m.role
        })),
        createdAt: w.createdAt.toString(),
        updatedAt: w.updatedAt.toString()
    }));
}

export async function createWorkspace(name: string) {

    const user = await currentUser();

    if (!user) throw new Error("Unauthroized")

    await db;

    const workspace = await Workspace.create({
        name,
        ownerId: user.id,
        members: [
            {
                userId: user.id,
                role: MEMBER_ROLE.ADMIN,
            },
        ],
    });

    return [];

}

export async function getWorkspaceById(id: string) {

    await db;

    const initWorkspace = await Workspace.findById(id);
    
    const workspace = {
         id :   String(initWorkspace?._id) || undefined,
         name : initWorkspace?.name,
         ownerId: initWorkspace?.ownerId,
         description : initWorkspace?.description,
         members: (initWorkspace?.members || []).map((m: any) => ({
            _id: m._id ? String(m._id) : undefined,
            userId: m.userId,
            role: m.role
        })),
        createdAt: initWorkspace?.createdAt?.toString(),
        updatedAt: initWorkspace?.updatedAt?.toString()
    }
    
    return workspace;
}

