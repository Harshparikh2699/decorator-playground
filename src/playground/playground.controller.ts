import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { PlaygroundService } from './playground.service';

@Controller('playground')
export class PlaygroundController {
    constructor(private readonly playgroundService: PlaygroundService) {}
    @Get()
    welcome(){
        return this.playgroundService.welcome();
    }

    @Post()
    create(@Body('message') message: string){
        return this.playgroundService.create(message);
    }

    @Put()
    update(@Body('message') message: string){
        return this.playgroundService.update(message);
    }

    @Delete()
    delete(){
        return this.playgroundService.delete();
    }

    @Get('about')
    about(){
        return this.playgroundService.about();
    }

    @Post('submit')
    submit(@Body('message') message: string){
        return this.playgroundService.submit(message);
    }

    @Get('greet/:username')
    greet(@Param('username') username: string){
        return this.playgroundService.greet(username);
    }

    @Get('multiple/:num1/:num2')
    multiple(@Param('num1') num1: number, @Param('num2') num2: number){
        return this.playgroundService.multiple(num1, num2);
    }

    @Get('details/:id/:role')
    details(@Param() params: any){
        return this.playgroundService.details(params);
    }

    @Get('search')
    search(@Query('term') term: string){
        return this.playgroundService.search(term);
    }

    @Get('filter')
    filter(@Query('term') term: string, @Query('sortBy') sortBy: string){
        return this.playgroundService.filter(term, sortBy);
    }

    @Get('profile')
    profile(@Query() query: any){
        return this.playgroundService.profile(query);
    }

    @Post('createUser')
    createUser(@Body() body: any){
        return this.playgroundService.createUser(body);
    }

    @Post('user/:id/details')
    userDetails(@Param('id') id: string, @Query('include') include:string, @Body() body: any){
        return this.playgroundService.userDetails(id, include, body);
    }

    @Post('validateUser')
    validateUser(@Body() body: any){
        return this.playgroundService.validateUser(body);
    }
}
