import {
    useMutation ,
    useQueryClient,
    useQuery
} from "@tanstack/react-query"
import {
    addRequestToCollection,
    saveRequst,
    getAllRequestFromCollection,
    type IRequest,
    run
} from "../actions/index"
import { useRequesPlaygroundStore, RequestRun, Result } from "../store/useRequestStore"


function useAddRequest(collectionId : string){
    const { updateTabFromSavedRequest , activeTabId} = useRequesPlaygroundStore()
      const queryClient = useQueryClient()
      return useMutation({
        mutationFn: (value : IRequest) => addRequestToCollection(collectionId , value),
        onSuccess: (data) => {
            queryClient.invalidateQueries({queryKey:["requests" , collectionId] })
            updateTabFromSavedRequest( activeTabId! , data)
        }
      })
}

function useGetAllRequest(collectionId : string){
     return useQuery({
        queryKey:["requests" , collectionId],
        queryFn:async () => getAllRequestFromCollection(collectionId)
     })
}

function useSaveRequest(id : string){
    const { updateTabFromSavedRequest , activeTabId} = useRequesPlaygroundStore()
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: async (value : IRequest ) => saveRequst(id , value),
        onSuccess: (data) => {
            queryClient.invalidateQueries({queryKey:["requests"]})
            updateTabFromSavedRequest(activeTabId! , data)
        }
    })
}

function useRunRequest(requestId : string){
    const queryClient = useQueryClient()
    const { setResponseViewerData } = useRequesPlaygroundStore()
    return useMutation({
        mutationFn: async () => run(requestId),
        onSuccess: (data) => {
            queryClient.invalidateQueries({queryKey:["requests"]});
            
            if (data.success) {
                setResponseViewerData({
                    status: data.result!.status || 0,
                    requestRun: data.data as RequestRun,
                    result: data.result as Result
                });
            }
        }
    })
}
export {
    useAddRequest,
    useSaveRequest,
    useGetAllRequest,
    useRunRequest
}