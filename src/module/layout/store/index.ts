import { create } from "zustand"

type Workspace = {
    id: string,
    name: string
}

interface WorkspaceState{
    selectWorkspace: Workspace | null,
    setSelectWorkspace: (workspace : Workspace ) => void
}

export const useWorkspaceStore = create<WorkspaceState> ((set) => ({
       selectWorkspace : null,
       setSelectWorkspace : ( workspace) => 
           set(() => ({ selectWorkspace : workspace }))
}))