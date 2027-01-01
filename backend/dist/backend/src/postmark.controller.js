var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Get, Param, Post, BadRequestException, NotFoundException } from '@nestjs/common';
import { PostmarkService } from './postmark.service.js';
let PostmarkController = class PostmarkController {
    constructor(service) {
        this.service = service;
    }
    analyse(id, body) { try {
        return this.service.saveCharter(id, body);
    }
    catch (e) {
        throw new BadRequestException({ message: e.message, diagnostics: e.diagnostics || [] });
    } }
    charter(id) { const c = this.service.getCharter(id); if (!c)
        throw new NotFoundException(); return c; }
    open(id, body) { try {
        return this.service.open(id, body.startIndex ?? 0);
    }
    catch (e) {
        throw new BadRequestException(e.message);
    } }
    deliver(id, body) { try {
        return this.service.deliver(id, body.letter);
    }
    catch (e) {
        throw new BadRequestException(e.message);
    } }
    seal(id) { try {
        return this.service.transition(id, 'Sealed');
    }
    catch (e) {
        throw new BadRequestException(e.message);
    } }
    publish(id) { try {
        return this.service.transition(id, 'Published');
    }
    catch (e) {
        throw new BadRequestException(e.message);
    } }
};
__decorate([
    Post('charter/:id/analyse'),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PostmarkController.prototype, "analyse", null);
__decorate([
    Get('charter/:id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PostmarkController.prototype, "charter", null);
__decorate([
    Post('hearing/:id/open'),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PostmarkController.prototype, "open", null);
__decorate([
    Post('hearing/:id/deliver'),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], PostmarkController.prototype, "deliver", null);
__decorate([
    Post('hearing/:id/seal'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PostmarkController.prototype, "seal", null);
__decorate([
    Post('hearing/:id/publish'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PostmarkController.prototype, "publish", null);
PostmarkController = __decorate([
    Controller(),
    __metadata("design:paramtypes", [PostmarkService])
], PostmarkController);
export { PostmarkController };
//# sourceMappingURL=postmark.controller.js.map