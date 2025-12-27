import React from 'react'
import { useRequesPlaygroundStore } from '../store/useRequestStore'
import { X } from 'lucide-react';
import AddNameModal from './request-rename';

const TabBar = () => {

	const { tabs, activeTabId, setActiveTab, addTab, closeTab } = useRequesPlaygroundStore();
	const [renameModalOpen, setRenameModalOpen] = React.useState<boolean>(false);
	const [selectTabId, setSelectTabId] = React.useState<string | null>(null);

	const requestColorMap: Record<string, string> = {
		"GET": "text-green-500",
		"POST": "text-blue-500",
		"PUT": "text-yellow-500",
		"DELETE": "text-red-500",
		"PATCH": "text-purple-500",
	}

	const onDoubleClick = (tabId: string) => {
		setSelectTabId(tabId);
		setRenameModalOpen(true);
	}


	return (
		<>
			<div className='flex items-center border-b border-zinc-800 bg-zinc-900'>
				{
					tabs.map((tab) => (
						<div
							key={tab.id}
							onDoubleClick={() => onDoubleClick(tab.id)}
							className={`group px-4 py-2 flex items-center gap-2 cursor-pointer ${activeTabId === tab.id ? 'bg-zinc-800 text-white border-t-2 border-indigo-50 rounded-sm mx-2 my-2'
								: 'text-zinc-400 hover:text-white'}
							`}
						>

							<span className={`font-semibold ${requestColorMap[tab.method] || 'bg-gray-500'}`}>
								{tab.method}
							</span>
							<p
								className='max-w-xs truncate font-semibold flex items-center gap-1'
							>
								{tab.title}
								{tab.unsavedChange && (
									<span className='text-red-500 group-hover:hidden transition-all ease-in-out'>
										•
									</span>
								)}

							</p>
							<X
								className="hidden group-hover:inline w-4 h-4 ml-2 hover:text-red-500 transition-all ease-in-out"
								onClick={(e) => {
									e.stopPropagation();
									closeTab(tab.id);
								}}
							/>
						</div>
					))
				}
				<button
					onClick={addTab}
					className='px-3 py-2 text-zinc-400 hover:text-white'
				>
					+ New Tab
				</button>
			</div>
			{
				selectTabId&& (
					<AddNameModal
					isModalOpen={renameModalOpen}
					setIsModalOpen={setRenameModalOpen}
					tabId={selectTabId}
					></AddNameModal>
				)
			}
		</>
	)
}

export default TabBar
