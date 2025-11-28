import { BadRequestException, Controller, Get, Post, UseFilters } from '@nestjs/common';
import { AppService } from './app.service';

import { MyHttpExceptionFilter } from './exceptionFilter/http-exception';

@UseFilters(MyHttpExceptionFilter)
@Controller("users1312321323")
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get("all")
  
  getHello(): string {
    
    return this.appService.getHello();
  }

  @Post()
  createUser(){
    throw new BadRequestException()
  }
}
