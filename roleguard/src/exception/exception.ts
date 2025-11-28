import { HttpException} from "@nestjs/common"


export class MyBadRequestException extends HttpException{
    constructor(message:string,statusCode:number){
        super(message,statusCode)
    }
}