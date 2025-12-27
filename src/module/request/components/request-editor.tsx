"use client"
import React from 'react'
import { useRequesPlaygroundStore } from '../store/useRequestStore'
import RequestBar from './request-bar'
import RequestEditorArea from './request-editor-area'
import ResponseViewer from './responce-viewer-data'

const RequestEditor = () => {

    const { tabs , activeTabId , updateTab , responseViewerData } = useRequesPlaygroundStore() 
    const activeTab = tabs.find(tab => tab.id === activeTabId) || tabs[0];

    if(!activeTabId) {
        return null;
    }
  return (
    <div
     className="flex flex-col items-center justify-start pp-4"
    >
      <RequestBar tab={activeTab} updateTab={updateTab}></RequestBar>

      <div className='flex flex-1 flex-col w-full justify-start mt-4 items-center '>
          <RequestEditorArea tab={activeTab} updateTab={updateTab} />
      </div>
      {
        responseViewerData && <ResponseViewer data={responseViewerData} />
      }
    </div>
  )
}

export default RequestEditor
