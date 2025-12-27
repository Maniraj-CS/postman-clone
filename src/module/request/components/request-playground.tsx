"use client"
import React, { use } from 'react'
import { useRequesPlaygroundStore } from '../store/useRequestStore'
import { useSaveRequest } from '../hooks/request'
import { Unplug } from 'lucide-react'
import TabBar from './tab-bar'
import { useHotkeys } from 'react-hotkeys-hook'
import { toast } from 'sonner'
import RequestEditor from './request-editor'
import { REST_METHOD } from '@/models/types'
import SaveRequestToCollectionModal from '@/module/collections/components/add-request'

const RequestPlayGround = () => {

  const { tabs, activeTabId, addTab } = useRequesPlaygroundStore()

  const activeTab = tabs.find(tab => tab.id === activeTabId)

  const { mutateAsync, isPending } = useSaveRequest(activeTab?.requestId!)
  const [showSaveModal, setShowSaveModal] = React.useState<boolean>(false)

  const getCurrentRequestData = () => {
    if(!activeTab) return {
       name:"Untitled Request",
       method: REST_METHOD.GET,
       url: "https://echo.hoppscotch.io",
    }
    
    return {
      name: activeTab.title,
      method: activeTab.method as REST_METHOD,
      url: activeTab.url,
    } 

  }


  useHotkeys("ctrl+s", async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if(!activeTab) {
      toast.error("No active request to save")
      return;
    }

    if(activeTab.collectionId){
      try {

        await mutateAsync({
          url: activeTab.url || "https://echo.hoppscotch.io",
          method: activeTab.method as REST_METHOD,
          name: activeTab.title || "Untitled Request",
          headers: activeTab.headers,
          body: activeTab.body,
          parameters: activeTab.parameters,
        })
        
        toast.success("Request saved successfully")

      } catch (error) {
        console.error("Error saving request: ", error)
        toast.error("Failed to save request")

      }
    }else{
      setShowSaveModal(true);
    }

  }, {
    preventDefault: true,
    enableOnFormTags: true,
  } , [activeTab]);

  useHotkeys("ctrl+g", (event) => {
    event.preventDefault();
    event.stopPropagation();
    addTab();
    toast.success("New Request Tab Created")
  }, {
    preventDefault: true,
    enableOnFormTags: true,
  } , []);

  if (!activeTab) {
    return (
      <div className="flex space-y-4 flex-col h-full items-center justify-center">
        <div className="flex flex-col justify-center items-center h-40 w-40 border rounded-full bg-zinc-900">
          <Unplug size={80} className='text-indigo-400' />
        </div>


        <div className="bg-zinc-900 p-4 rounded-lg space-y-2">
          <div className="flex justify-between items-center gap-8">
            <kbd className="px-2 py-1 bg-zinc-800 text-indigo-400 text-sm rounded border">Ctrl+G</kbd>
            <span className="text-zinc-400 font-semibold">New Request</span>
          </div>
          <div className="flex justify-between items-center gap-8">
            <kbd className="px-2 py-1 bg-zinc-800 text-indigo-400 text-sm rounded border">Ctrl+S</kbd>
            <span className="text-zinc-400 font-semibold">Save Request</span>
          </div>
        </div>
      </div>
    );
  }
return (
  <div className="flex flex-col h-full">
    <TabBar></TabBar>
    <div className='flex-1 overflow-auto'>
       <RequestEditor />
    </div>
    <SaveRequestToCollectionModal
    isModelOpen={showSaveModal}
    setIsModelOpen={setShowSaveModal}
    requestData={getCurrentRequestData()}
    initialName={getCurrentRequestData().name}
    ></SaveRequestToCollectionModal>
  </div>
)
}

export default RequestPlayGround
