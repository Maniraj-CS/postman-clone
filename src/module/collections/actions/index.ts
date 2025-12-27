"use server"

import db from "@/lib/db"
import Collection from "@/models/colloctions";


export const createCollection = async (workspaceId: string, name: string) => {

    //  connecting db
    await db;

    await Collection.create({
         name,
          workspaceId: workspaceId
    })

}

export const getCollection = async (workspaceId : string) => {
      
      await db;

      const wihtStringCollections = await Collection.find({workspaceId})

      const collections  = wihtStringCollections.map((w) => ({
            id: String(w?._id),
            name: w?.name,
            workspaceId: String(w?.workspaceId),
            createdAt : w?.createdAt?.toString(),
            updatedAt : w?.updatedAt?.toString()
      }))

       
      return collections
}

export const deleteCollections = async (collectionId : string) => {
   
     await db;

     await Collection.findByIdAndDelete({ _id : collectionId })
}

export const editCollection = async (collectionId:string , name : string) => {
      
      await db;

      await Collection.findByIdAndUpdate(collectionId , {
         name
      })
}