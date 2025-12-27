"use client"

import { useEffect } from "react"
import { useUser } from "@clerk/nextjs"
import { Loader } from "lucide-react";


import { saveUserIfNotExists } from "../actions/saveUser";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup
} from "@/components/ui/resizable"
import { useWorkspaceStore } from "@/module/layout/store";
import { useGetWorkspace } from "@/module/workspace/hooks/workspace";
import TabbedSidebar from "@/module/collections/components/sidebar";
import RequestPlayGround from "@/module/request/components/request-playground";



export default function Home() {
  const { user, isLoaded } = useUser();

  useEffect(() => {
    if (isLoaded && user) saveUserIfNotExists();
  }, [isLoaded, user]);

  const { selectWorkspace } = useWorkspaceStore();

  const { data: currentWorkspace, isPending } = useGetWorkspace(selectWorkspace?.id!)

  if (isPending) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <Loader className="animate-spin h-6 w-6 text-indigo-500"></Loader>
      </div>
    )
  }

  return (
    <ResizablePanelGroup 
     className="h-screen w-full"
     >

      <ResizablePanel defaultSize={65} minSize={40}>
        <RequestPlayGround></RequestPlayGround>
      </ResizablePanel>

      <ResizableHandle withHandle></ResizableHandle>

      <ResizablePanel  maxSize={500} minSize={48}  className="flex">
        <TabbedSidebar currentWorkspace={currentWorkspace as any}></TabbedSidebar>
      </ResizablePanel>


    </ResizablePanelGroup>
  )
}
