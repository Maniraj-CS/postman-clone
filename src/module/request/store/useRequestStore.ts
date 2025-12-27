

import { create } from "zustand"
import { nanoid } from "nanoid"

export interface RequestRun {
	id: string;
	requestId?: string;
	status?: number;
	statusText?: string;
	headers?: Record<string, string>;
	body?: string | object | null;
	duration?: number;
	createdAt?: string;
	updatedAt?: string;	
}

export interface Result {
	status?:number;
	statusText?: string;
	duration?: number;
	size?: number;
}

export interface ResponseData {
	status: number;
	requestRun: RequestRun;
	result?:Result
}

interface SavedRequest {
	id: string;
	name: string;
	method: string;
	url: string;
	body?: string;
	headers?: string;
	parameters?: string;

}

export type RequestTab = {
	id: string,
	title: string,
	method: string,
	url: string,
	body?: string,
	headers?: string,
	parameters?: string,
	unsavedChange?: boolean,
	requestId?: string,  // 👈 link to DB request
	collectionId?: string,
	workspaceId?: string
}

type PlaygroundState = {
	tabs: RequestTab[];
	activeTabId: string | null;
	addTab: () => void;
	closeTab: (id: string) => void;
	setActiveTab: (id: string) => void;
	updateTab: (id: string, data: Partial<RequestTab>) => void;
	markUnsaved: (id: string, value: boolean) => void;
	openRequestTab: (req: any) => void; // 👈 new
	updateTabFromSavedRequest: (tabId: string, savedRequest: SavedRequest) => void;
	  responseViewerData:ResponseData | null;
	  setResponseViewerData: (data:ResponseData) => void
};

// @ts-ignore
export const useRequesPlaygroundStore = create<PlaygroundState>((set) => ({


     responseViewerData:null,
	  setResponseViewerData:(data:ResponseData) => set({responseViewerData:data}),
	  
	tabs: [],
	activeTabId: null,
	addTab: () =>
		set((state) => {

			const newTap: RequestTab = {
				id: nanoid(),
				title: "Untitled",
				method: "GET",
				url: "",
				body: "",
				headers: "",
				parameters: "",
				unsavedChange: true
			};

			return {
				tabs: [...state.tabs, newTap],
				activeTabId: newTap.id
			}
		}),

	closeTab: (id: string) =>
		set((state) => {
			const filteredTabs = state.tabs.filter((tab) => tab.id !== id);
			const newActive =
				state.activeTabId === id && filteredTabs.length > 0
					? filteredTabs[0].id
					: state.activeTabId

			return {
				tabs: filteredTabs,
				activeTabId: newActive
			}
		}),
	setActiveTab: (id: string) => set({ activeTabId: id }),

	updateTab: (id: string, data: Partial<RequestTab>) =>
		set((state) => ({
			tabs: state.tabs.map((tab) =>
				tab.id === id ? { ...tab, ...data, unsavedChange: true } : tab
			)
		})),

	markUnsaved: (id: string, value: boolean) =>
		set((state) => ({
			tabs: state.tabs.map((tab) =>
				tab.id === id ? { ...tab, unsavedChange: value } : tab
			)
		})),

	openRequestTab: (req: any) =>
		set((state) => {
			// Check if tab with this requestId already exists
			const existingTab = state.tabs.find((tab) => tab.requestId === req.id);
			if (existingTab) {
				return { activeTabId: existingTab.id };
			}

			// Create new tab
			const newTab: RequestTab = {
				id: nanoid(),
				title: req.name || "Untitled",
				method: req.method,
				url: req.url,
				body: req.body,
				headers: req.headers,
				parameters: req.parameters,
				unsavedChange: false,
				requestId: req.id,
				collectionId: req.collectionId,
				workspaceId: req.workspaceId
			};

			return {
				tabs: [...state.tabs, newTab],
				activeTabId: newTab.id
			};
		}),

	updateTabFromSavedRequest: (tabId: string, savedRequest: SavedRequest) =>
		set((state) => ({
			tabs: state.tabs.map((tab) =>
				tab.id === tabId
					? {
						...tab,
						title: savedRequest.name,
						method: savedRequest.method,
						url: savedRequest.url,
						body: savedRequest?.body,
						headers: savedRequest?.headers,
						parameters: savedRequest?.parameters,
						unsavedChange: false,
					}
					: tab
			),

			activeTabId: savedRequest.id
		})),

	//   responseViewerData:null,
	//   setResponseViewerData:(data:ResponseData) => set({responseViewerData:data})
}));    