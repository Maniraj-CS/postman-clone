"use client"
import Modal from '@/components/ui/model'
import React from 'react'
import { useEditCollection } from '../hooks/collections'
import { toast } from 'sonner'

type Props = {
  isModelOpen: boolean
  setIsModelOpen: (open: boolean) => void
  collectionId: string
  initialName: string
}

const EditControllModel: React.FC<Props> = ({
  isModelOpen,
  setIsModelOpen,
  collectionId,
  initialName
}) => {

  const [name, setName] = React.useState<string>(initialName)
  const { mutateAsync, isPending } = useEditCollection(collectionId)

  const handleSubmit = async () => {
    if (!name.trim()) return;

    try {

      await mutateAsync(name)
      toast.success("Collection updated successfully");
      setIsModelOpen(false);
    } catch (err) {
      toast.error("Failed to update collection");
      console.error("Failed to update collection:", err);

    }
  }
  return (
    <Modal
      title="Edit Collection"
      description="Rename your collection"
      isOpen={isModelOpen}
      onClose={() => setIsModelOpen(false)}
      onSubmit={handleSubmit}
      submitText={isPending ? "Saving..." : "Save Changes"}
      submitVariant="default"
    >
      <div className="space-y-4">
        <input
          className="w-full p-2 border rounded"
          placeholder="Collection name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
    </Modal>
  )
}

export default EditControllModel
