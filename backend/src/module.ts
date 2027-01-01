import {Module} from '@nestjs/common';import {PostmarkController} from './postmark.controller.js';import {PostmarkService} from './postmark.service.js';
@Module({controllers:[PostmarkController],providers:[PostmarkService]}) export class AppModule{}
