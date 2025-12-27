import Header from '@/module/layout/components/header'
import { initializeWorkspace } from '@/module/workspace/actions'
import TabbedLeftPanel from '@/module/workspace/components/tabbed-left-panel'
import { captureRejectionSymbol } from 'events'
import React from 'react'

const RootLayout = async ({ children }: { children: React.ReactNode }) => {

      
      const workspace = await initializeWorkspace();

    return (
        <>
            <Header></Header>
            <main className='max-h-[calc(100vh-4rem)] h-[calc(100vh-4rem)] flex 
               flex-1 overflow-hidden
             '>
                <div className='flex h-full '>
                    <div className='w-12 border-zinc-800 bg-zinc-900'>
                        <TabbedLeftPanel></TabbedLeftPanel>
                    </div>
                </div>
                <div className='flex-1 bg-zinc-900 '>
                    {children}
                </div>
            </main>
        </>
    )
}

export default RootLayout
