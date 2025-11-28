import { Body, Controller, DefaultValuePipe, Get,ParseIntPipe, Post, Query, UseFilters, UseGuards, UsePipes } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserSchema, JoiValidationPipe } from 'src/pipe/validation/joi';
import { AuthGuard } from '../guards/jwt-auth.guard';
import { UserRole } from 'src/type/user.role';
import { Roles } from 'src/decorator/roles';
import { RoleGuard } from '../guards/role.guard';
import { MyHttpExceptionFilter } from 'src/exceptionFilter/http-exception';

@UseFilters(MyHttpExceptionFilter)
@Controller('users')
export class UsersController {
    constructor(private readonly usersService : UserService){}

    @UseGuards(AuthGuard,RoleGuard)
    @Roles(UserRole.ADMIN,UserRole.USER) 
    @Get()
    getUsers(@Query("id",new DefaultValuePipe(100),ParseIntPipe) id : number){
        return "Users info"
    }

    @Post()
    @UsePipes(new JoiValidationPipe(CreateUserSchema))
    createUser(@Body() payload:any){
        return "success"
    }
}
