"use client"
import React from 'react'
import Model from "@/components/ui/model"
import { useCreateWorkspace } from '@/module/workspace/hooks/workspace'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'

const CreateWorkspace = (
    { IsModalOpen , setIsModalOpen } : {
         IsModalOpen : boolean;
         setIsModalOpen : ( open : boolean) => void
    }
) => {

     const [ name , setName ] = React.useState<string>("")
     const { mutateAsync , isPending} = useCreateWorkspace()

     const handlerSubmit = async () => {
           if(!name.trim()) return
        try {

            await mutateAsync(name);
            toast.success("Workspace created successfully")
            setName("")
            setIsModalOpen(false)
        } catch (error) {
            toast.error("Failed to create workspace")
            console.error("Failed to create workspace : " , error)
        }

     }

     return (
         <Model
           title="Add New Workspace"
           description='Create a new workspace to organize your project'
           isOpen={IsModalOpen}
           onClose={() => setIsModalOpen(false)}
           onSubmit={ handlerSubmit }
           submitText={ isPending ? "Creating..." : "Create Workspace"}
           submitVariant='default'
         >
             <div className='space-y-4'>
                  <Input
                   className='w-full p-2 border rounded-sm'
                   placeholder='Workspace Name'
                   value={name}
                   onChange={(e) => setName(e.target.value)}
                  />
             </div>
         </Model>
     )

}

export default CreateWorkspace