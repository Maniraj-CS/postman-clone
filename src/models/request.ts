"use server"
import mongoose, { model, models, Mongoose } from "mongoose";
import { REST_METHOD } from "./types";
import { IRequest } from "./types";


const requestSchem = new mongoose.Schema<IRequest>({
    name: {
        type: String,
        required: true,
    },
    method: {
        type: String,
        enum: REST_METHOD,
        default: REST_METHOD.GET
    },
    url: {
        type: String,
        required: true,
    },

    parameters: {
        type: mongoose.Schema.Types.Mixed, // Json?
    },

    headers: {
        type: mongoose.Schema.Types.Mixed, 
    },
    body: {
      type: mongoose.Schema.Types.Mixed, // Json / text
    },
    response: {
      type: mongoose.Schema.Types.Mixed, // last response
    },
    collection : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Collection",
        required : true
    },
    run : {
        type : mongoose.Schema.Types.ObjectId,
        ref:"RequestRun",
        default: null
    }
} , { timestamps : true})

const Request = models.Request || model<IRequest>("Request", requestSchem);

export default Request