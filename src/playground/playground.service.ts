import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class PlaygroundService {
    private messages = ['Welcome to the Playground!'];

    welcome(){
        return this.messages;
    }

    create(message: string){
        this.messages.push(message);
        return 'Message created!';
    }

    update(message: string){
        if(this.messages.length > 1){
            this.messages[this.messages.length - 1] = message;
            return 'Message updated!';
        }
        return 'No message to update!';
    }

    delete(){
        if(this.messages.length > 1){
            this.messages.pop();
            return 'Message deleted!';
        }
        return 'No message to delete!';
    }

    about(){
        return 'This is the Playground!';
    }

    submit(message: string){
        // this.messages.push(message);
        return 'Message submitted!';
    }

    greet(username: string){
        return `Hello ${username}, welcome to the Playground!`;
    }

    multiple(num1: number, num2: number){
        return num1 * num2;
    }

    details(params: any){
        return `ID: ${params.id}, Role: ${params.role}`;
    }

    search(term: string){
        return `Searching for: ${term}`;
    }

    filter(term: string, sortBy: string){
        return `Filtering for: ${term}, sorted by: ${sortBy}`;
    }

    profile(query: any){
        return `Profile query: ${JSON.stringify(query)}`;
    }

    createUser(body: any){
        return `User created with data: ${JSON.stringify(body)}`;
    }

    userDetails(id: string, include:string, body: any){
        return `User ID: ${id}, Include: ${include}, Details: ${JSON.stringify(body)}`;
    }

    validateUser(body: any){
        if(!body.username || !body.password){
            throw new BadRequestException('Invalid user data!');
        }
        else{
            return `User validated with data: ${JSON.stringify(body)}`;
        }
    }
}
