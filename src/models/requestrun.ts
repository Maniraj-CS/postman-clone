"use server"
import mongoose, { model, models, Mongoose } from "mongoose";
import type { RequestRun } from "./types";


const requestSchem = new mongoose.Schema<RequestRun>({
    requestId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Request",
        required: true,
    },
    request: {
        type: mongoose.Schema.Types.Mixed, // store the request snapshot
    },
    status: {
        type: Number,
    },
    satatusText:{
        type: String,
    },
    headers: {
        type: mongoose.Schema.Types.Mixed,
    },
    body: {
        type: mongoose.Schema.Types.Mixed,
    },
    duration: {
        type: Number,
    },
}, { timestamps: true });
   


const RequestRun = models.RequestRun || model<RequestRun>("RequestRun", requestSchem);

export default RequestRun