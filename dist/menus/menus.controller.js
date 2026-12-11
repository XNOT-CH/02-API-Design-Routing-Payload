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
import { BadRequestException, Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query, } from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
const MAX_LIMIT = 50;
let MenusController = class MenusController {
    menusService;
    constructor(menusService) {
        this.menusService = menusService;
    }
    findAll(shop, maxPrice, page = '1', limit = '10') {
        let maxPriceNumber = undefined;
        if (maxPrice !== undefined) {
            maxPriceNumber = Number(maxPrice);
            if (maxPrice.trim() === '' || !Number.isInteger(maxPriceNumber) || maxPriceNumber < 0) {
                throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
            }
        }
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (!Number.isInteger(pageNumber) || pageNumber < 1) {
            throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
        }
        if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
            throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
        }
        return this.menusService.findAll(shop, maxPriceNumber, pageNumber, limitNumber);
    }
    search(q) {
        if (!q || q.trim() === '') {
            throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
        }
        return { data: this.menusService.search(q) };
    }
    findOne(id) {
        return this.menusService.findOne(id);
    }
    create(dto) {
        return this.menusService.create(dto);
    }
    update(id, dto) {
        return this.menusService.update(id, dto);
    }
    remove(id) {
        this.menusService.remove(id);
    }
};
__decorate([
    Get(),
    __param(0, Query('shop')),
    __param(1, Query('maxPrice')),
    __param(2, Query('page')),
    __param(3, Query('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "findAll", null);
__decorate([
    Get('search'),
    __param(0, Query('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "search", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "findOne", null);
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateMenuDto]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "create", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateMenuDto]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], MenusController.prototype, "remove", null);
MenusController = __decorate([
    Controller({ path: 'menus', version: '1' }),
    __metadata("design:paramtypes", [MenusService])
], MenusController);
export { MenusController };
//# sourceMappingURL=menus.controller.js.map