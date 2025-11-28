import { UserRole } from "src/type/user.role";
import { IsString,IsMobilePhone, IsNotEmpty,IsNumber,IsEnum,IsStrongPassword } from "class-validator";

export class RegisterDto{
    @IsString()
    @IsNotEmpty()
    fullname:string
    
    @IsNumber()
    @IsNotEmpty()
    age:number

    @IsMobilePhone()
    phone:string


    @IsStrongPassword()
    @IsString()
    @IsNotEmpty()
    password:string

    @IsEnum(UserRole)
    role:UserRole
}