"use server"

import db from "@/lib/db"
import Request from "@/models/request"
import RequestRun from "@/models/requestrun"
import { REST_METHOD } from "@/models/types"
import axios , { AxiosRequestConfig } from "axios"


export type IRequest = {
	name: string,
	method: REST_METHOD,
	url: string,

	body?: string
	headers?: string
	parameters?: string
}


export const addRequestToCollection = async (collectionId: string, value: IRequest) => {

	await db;

	if (!collectionId) {
        throw new Error("collectionId is required")
    }

	 const responce =  await Request.create({
		collection:collectionId,
		name: value.name,
		method: value.method,
		url: value.url,
		body: value.body,
		headers: value.headers,
		parameters: value.parameters
	})
   
    const res = {
		name : responce?.name,
		id: String(responce?._id),
		collectionId: String(responce?.collectionId),
		method: responce?.method,
		url : responce?.url,
		body: responce?.body || "",
		headers: responce?.headers || "",
		parameters: responce?.parameters || "",
		createdAt: responce?.createdAt.toString(),
		updatedAt: responce?.updatedAt.toString(),
	}

	return res;
}

export const saveRequst = async (id: string, value: IRequest) => {

	await db;

	const responce = await Request.findByIdAndUpdate(id, {
		name: value.name,
		method: value.method,
		url: value.url,
		body: value.body,
		headers: value.headers,
		parameters: value.parameters
	})
	const res = {
		name : responce?.name,
		id: String(responce?._id),
		collectionId: String(responce?.collectionId),
		method: responce?.method,
		url : responce?.url,
		body: responce?.body || "",
		headers: responce?.headers || "",
		parameters: responce?.parameters || "",
		createdAt: responce?.createdAt.toString(),
		updatedAt: responce?.updatedAt.toString(),
	}

	return res;
}

export const getAllRequestFromCollection = async (collectionId: string) => {
	await db;


	const responces = await Request.find({ 
	collection:collectionId }).sort({ createdAt : 1}).lean();

	const res = responces.map((responce) => ( {
		name : responce?.name ,
		id: String(responce?._id),
		collectionId: String(responce?.collectionId),
		method: responce?.method,
		url : responce?.url,
		body: responce?.body || "",
		headers: responce?.headers || "",
		parameters: responce?.parameters || ""
	}))
    

	return res
}

export async function sendRequest(req: {
	method: string,
	url: string,
	headers?: Record<string, string>,
	body?: any,
	params?: Record<string, string>
}) {

	const config : AxiosRequestConfig = {
		method: req.method,
		url: req.url,
		headers: req.headers,
		params: req.params,
		data: req.body,
		validateStatus: () => true, // Accept all HTTP status codes
	};

	const start = performance.now();
	try {

		const response = await axios(config);
		const duration = performance.now() - start;

		const size = req.headers && req.headers['Content-Length'] ? 
		              parseInt(req.headers['Content-Length']) : 
		              new TextEncoder().encode(JSON.stringify(response.data)).length;
		return {
			status: response.status,
			statusText: response.statusText,
			headers: Object.fromEntries(Object.entries(response.headers)),
		    size,
			data: response.data,
			duration:Math.round(duration),
		};
		
	} catch (error : any) {
		const duration = performance.now() - start;
		return {
			error: error.message || "Unknown error",
			duration:Math.round(duration),
		};
	}

}		

export async function run(requestId: string) {
	await db;
   
	 try{

		const request = await Request.findById(requestId).lean();
		if(!request){
			throw new Error("Request not found");
		}

		const requestConfig = {
			method: request.method,
			headers: (request.headers as Record<string, string>) || undefined,
			body: request.body || undefined,
			url: request.url,
			params: (request.parameters as Record<string, string>) || undefined,
		};

		const result = await sendRequest(requestConfig);

		const requestRun = await RequestRun.create({
			requestId: request._id,
			status: result.status || 0,
			statusText: result.statusText || (result.error ? "Error" : null),
			headers: result.headers || "",
			body: result.data ? (typeof result.data === "string" ? result.data : JSON.stringify(result.data)) : "",
			duration: result.duration || 0,
		});
        
		return{
			success: true,
			data: {
				id: String(requestRun._id),
				requestId: String(requestRun.requestId),
				status: requestRun.status,
				statusText: requestRun.statusText,
				headers: requestRun.headers,
				body: requestRun.body,
				duration: requestRun.duration,
				createdAt: requestRun.createdAt.toString(),
				updatedAt: requestRun.updatedAt.toString(),
			},
           result
		}

		
	 }catch(err){
		try {

			const failedRun = await RequestRun.create({
				requestId: requestId,
				status: 0,
				statusText: "Error",
				headers: "",
				body: "",
				duration: 0,
			});

			return{
				success: false,
				data: {
					id: String(failedRun._id),
					requestId: String(failedRun.requestId),
					status: failedRun.status,
					statusText: failedRun.statusText,
					headers: failedRun.headers,
					body: failedRun.body,
					duration: failedRun.duration,
					createdAt: failedRun.createdAt.toString(),
					updatedAt: failedRun.updatedAt.toString(),
				},
				error: err instanceof Error ? err.message : "Unknown error"
			}

		} catch (dbError) {
			return{
				success: false,
				error: dbError instanceof Error ? dbError.message : "Unknown error"
			}
		}
	 }
}
