"use client"
import { Input } from '@/components/ui/input'
import Modal from '@/components/ui/model'
import React, { useState } from 'react'
import { useCreateCollection } from '../hooks/collections'
import { toast } from 'sonner'

type Props = {
   workspaceId : string
   isModelOpen: boolean
   setIsModelOpen: (open : boolean) => void
}

const CreateCollection : React.FC<Props> = ({workspaceId , isModelOpen , setIsModelOpen}) => {
    const [name , setName ] = useState<string>("")
    const {mutateAsync, isPending } = useCreateCollection(workspaceId )

    const handleSubmit = async () => {
          if(!name.trim()) return;
          try {

            await mutateAsync(name)
            toast.success("Collection created successfully")
            setName("")
            setIsModelOpen(false)
          } catch (error) {
            toast.error("Failed to create Collection")
            console.error("Failed to creade Collection : " , error)
          }
    }
  return (
    <Modal
    title="Add New Collection"
    description='Create a new Collection to organize your requests'
    isOpen={isModelOpen}
    onClose={() => setIsModelOpen(false)}
    onSubmit={handleSubmit}
    submitText={ isPending ? "Creating..." : "Create Collection"}
    submitVariant='default'
    >
        <div className='space-y-4'>
            <Input
            className='w-full p-2 border rounded'
            placeholder='Collection name...'
            value={name}
            onChange={(e) => setName(e.target.value)}
            />
        </div>
    </Modal>
  )
}

export default CreateCollection
