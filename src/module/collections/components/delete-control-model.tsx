import Modal from '@/components/ui/model'
import React from 'react'
import { toast } from 'sonner'
import { useDeleteCollection } from '../hooks/collections'

const DeleteControllModel = (
    {
        isModelOpen,
        setIsModelOpen,
        collectionId
    }: {
        isModelOpen: boolean,
        setIsModelOpen: (open: boolean) => void,
        collectionId: string
    }
) => {

    const { mutateAsync, isPending } = useDeleteCollection(collectionId)

    const handleDelete = async () => {
        try {

            await mutateAsync()
            toast.success("Collection deleted successfully");
            setIsModelOpen(false);
        } catch (error) {
            toast.error("Failed to delete collection");
            console.error("Failed to delete collection:", error);
        }
    }
    return (
        <Modal
            title="Delete Collection"
            description="Are you sure you want to delete this collection? This action cannot be undone."
            isOpen={isModelOpen}
            onClose={() => setIsModelOpen(false)}
            onSubmit={handleDelete}
            submitText={isPending ? "Deleting..." : "Delete"}
            submitVariant="destructive"
        >
            <p className="text-sm text-zinc-500">
                Once deleted, all requests and data in this collection will be permanently removed.
            </p>
        </Modal>
    )
}

export default DeleteControllModel
