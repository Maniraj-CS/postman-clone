import {
    useMutation,
    useQuery,
    useQueryClient
} from "@tanstack/react-query";

import {
    createCollection,
    getCollection,
    deleteCollections,
    editCollection
} from "../actions/index"


export function useCollection(workspaceId: string) {
    return useQuery({
        queryKey: ["collections", workspaceId],
        queryFn: async () => getCollection(workspaceId)
    })
}

export function useCreateCollection(workspaceId: string) {

    const querryClient = useQueryClient()

    return useMutation({
        mutationFn: async (name: string) => createCollection(workspaceId, name),
        onSuccess: () => {
            querryClient.invalidateQueries({ queryKey: ["collections", workspaceId] })
        }
    })
}

export function useDeleteCollection(collectionId: string) {

    const querryClient = useQueryClient()

    return useMutation({
        mutationFn: async () => deleteCollections(collectionId),
        onSuccess: () => {
            querryClient.invalidateQueries({ queryKey: ["collections"] })
        }
    })
}

export function useEditCollection(collectionId: string) {


    const querryClient = useQueryClient()

    return useMutation({
        mutationFn: async (name: string) => editCollection(collectionId, name),
        onSuccess: () => {
            querryClient.invalidateQueries({ queryKey: ["collections"] })
        }
    })

}