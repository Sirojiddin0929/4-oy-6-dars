import { NextFunction,Request,Response } from "express";

export function Mylogger(req:Request,res:Response,next:NextFunction){
    console.log(req.originalUrl,req.method)

    next()
}