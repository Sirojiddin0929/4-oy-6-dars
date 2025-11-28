import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Mylogger } from './middleware/logger';
import { CheckToken } from './middleware/checkToken';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/user.module';
import { JwtModule } from '@nestjs/jwt';
import { RoleGuard } from './modules/guards/role.guard';
import { AuthGuard } from './modules/guards/jwt-auth.guard';

@Module({
  imports: [
    JwtModule.register({
      secret: "shaftoli",
    }),
    AuthModule, 
    UsersModule
  ],
  controllers: [AppController],
  providers: [AppService,RoleGuard,AuthGuard],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    // consumer.apply(MyLogger,CheckToken).forRoutes({path:"users/all",method:RequestMethod.GET})

    // consumer.apply(CheckToken).forRoutes({path:"users",method:RequestMethod.POST})

    // consumer
    // .apply(CheckToken)
    // .exclude("users/all")
    // .forRoutes("*")
  }



}
