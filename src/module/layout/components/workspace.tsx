"use client"
import React, { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Hint } from '@/components/ui/hint'
import { Loader, Plus, User } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import { Separator } from '@/components/ui/separator'
import { useWorkspaces } from '@/module/workspace/hooks/workspace'
import { useWorkspaceStore } from '../store'
import CreateWorkspace from './create-workspace'

const Workspace = () => {

  const { data: workspaces = [], isLoading } = useWorkspaces()
  const [ IsModalOpen , setIsModalOpen ] = React.useState<boolean>(false)



  const { selectWorkspace, setSelectWorkspace } = useWorkspaceStore()

  useEffect(() => {

    if (workspaces && workspaces.length > 0 && !selectWorkspace) {
      setSelectWorkspace(workspaces[0] as any)
    }



  }, [workspaces, selectWorkspace, setSelectWorkspace])
  if (isLoading) {
    return (
      <Loader className='animate-spin size-4 text-indigo-400'></Loader>
    )
  }

  if (!workspaces || workspaces.length === 0) {
    return <div className='font-semibold text-indigo-400'>No Workspace Found</div>
  }

  return (
    <>
      <Hint label='Change Workspace'>
        <Select
          value={selectWorkspace?.id}
          onValueChange={(id) => {
            const ws = workspaces.find((w) => w.id === id)
            if (ws) setSelectWorkspace(ws as any)
          }}
        >
          <SelectTrigger
            className='border border-indigo-400 bg-indigo-400/10 hover:bg-indigo-400/20
             text-indigo-400 hover:text-indigo-300 flex flex-row items-center space-x-1
        '
          >
            <User className='size-4 text-indigo-400'></User>
            <span className='text-sm text-indigo-400 font-semibold'>
              <SelectValue placeholder="Select workspace"></SelectValue>
            </span>
          </SelectTrigger>
          <SelectContent className='relative top-10 '>
            {workspaces.map((ws) => (
              <SelectItem key={ws.id} value={ws.id as string}>
                {ws.name}
              </SelectItem>
            ))}
            <Separator className="my-1" />
            <div className="p-2 flex flex-row justify-between items-center">
              <span className="text-sm font-semibold text-zinc-600">My Workspaces</span>
              <Button size="icon" variant="outline" onClick={() => setIsModalOpen(true)}>
                <Plus size={16} className="text-indigo-400" />
              </Button>
            </div>
          </SelectContent>
        </Select>
      </Hint>

      <CreateWorkspace IsModalOpen={IsModalOpen} setIsModalOpen={setIsModalOpen}></CreateWorkspace>

    </>
  )
}

export default Workspace
