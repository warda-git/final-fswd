import {Body,Controller,Get,Param,Post,Query,BadRequestException,NotFoundException} from '@nestjs/common';import {PostmarkService} from './postmark.service.js';
@Controller() export class PostmarkController{constructor(private readonly service:PostmarkService){}
@Post('charter/:id/analyse') analyse(@Param('id') id:string,@Body() body:any){try{return this.service.saveCharter(id,body);}catch(e){throw new BadRequestException({message:e.message,diagnostics:e.diagnostics||[]});}}
@Get('charter/:id') charter(@Param('id') id:string){const c=this.service.getCharter(id);if(!c)throw new NotFoundException();return c;}
@Post('hearing/:id/open') open(@Param('id') id:string,@Body() body:any){try{return this.service.open(id,body.startIndex??0);}catch(e){throw new BadRequestException(e.message);}}
@Post('hearing/:id/deliver') deliver(@Param('id') id:string,@Body() body:any){try{return this.service.deliver(id,body.letter);}catch(e){throw new BadRequestException(e.message);}}
@Post('hearing/:id/seal') seal(@Param('id') id:string){try{return this.service.transition(id,'Sealed');}catch(e){throw new BadRequestException(e.message);}}
@Post('hearing/:id/publish') publish(@Param('id') id:string){try{return this.service.transition(id,'Published');}catch(e){throw new BadRequestException(e.message);}}
}
