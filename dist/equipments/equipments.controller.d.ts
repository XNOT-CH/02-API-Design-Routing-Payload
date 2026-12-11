import { EquipmentsService } from './equipments.service.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
export declare class EquipmentsController {
    private readonly equipmentsService;
    constructor(equipmentsService: EquipmentsService);
    findAll(type?: string, status?: string, page?: string, limit?: string): {
        data: import("./equipments.data.js").Equipment[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q?: string): {
        data: import("./equipments.data.js").Equipment[];
    };
    findOne(id: number): import("./equipments.data.js").Equipment;
    create(dto: CreateEquipmentDto): import("./equipments.data.js").Equipment;
    update(id: number, dto: UpdateEquipmentDto): import("./equipments.data.js").Equipment;
    remove(id: number): void;
}
