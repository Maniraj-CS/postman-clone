'use client'
import RealtimeConnectionBar from '@/module/realtime/components/realtime-connection-bar'
import RealtimeMessageEditor from '@/module/realtime/components/realtime-message-editor'
import React from 'react'

const Realtime = () => {
	return (
		<div className='flex flex-col h-full'>
			<div className='p-6 space-y-2'>
				<h1 className='text-2xl font-bold'>WebSocket</h1>
				<p className='text-sm text-muted-foreground'>
					 Connect to Websocket server and start testing.
				</p>
				<RealtimeConnectionBar></RealtimeConnectionBar>
			</div>
			<div className='flex-1 overflow-auto flex flex-col px-6 pb-6'>
				 <RealtimeMessageEditor></RealtimeMessageEditor>
			</div>
		</div>
	)
}

export default Realtime
