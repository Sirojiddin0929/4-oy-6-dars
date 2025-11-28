import { ConflictException,NotFoundException } from "@nestjs/common";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
import * as bcrypt from "bcrypt"
import { JwtService } from "@nestjs/jwt";
import { UserRole } from "src/type/user.role";

export class AuthService{
    users:any[]=[]
    constructor(private jwtService:JwtService){}

    private generateToken(payload:{id:number,role:UserRole}){
        return {
            success:true,
            accessToken:this.jwtService.sign(payload)
        }
    }

    async register(payload: RegisterDto){
        const alive= await this.users.find(x=> payload.phone === x.phone)
        if(alive) throw new ConflictException()

        const newUser={
            id:this.users.length ? this.users[this.users.length-1].id+1 : 1,
            fullname:payload.fullname,
            age:payload.age,
            phone:payload.phone,
            password: await bcrypt.hash(payload.password,10),
            role:payload.role
        }

        this.users.push(newUser)

        return this.generateToken({id:newUser.id,role:newUser.role})
    }
    
    async login(payload:LoginDto){
        const alive= await this.users.find(el=>payload.phone === el.phone)

        if(!alive) throw new NotFoundException("User not found !")
        
        if(!await bcrypt.compare(payload.password,alive.password)) throw new NotFoundException("User phone or password not found or incorrect")
        return this.generateToken(alive.id)
    }
}