import { KosService } from './kos.service';
import { CreateKosDto, UpdateKosDto, FilterKosDto } from './dto/kos.dto';
export declare class KosController {
    private kosService;
    constructor(kosService: KosService);
    findAll(dto: FilterKosDto): Promise<{
        total: number;
        data: any[];
    }>;
    findMyKos(ownerId: number): Promise<{
        total: number;
        data: any[];
    }>;
    findOne(id: number): Promise<{
        data: any;
    }>;
    create(ownerId: number, dto: CreateKosDto, files: Express.Multer.File[]): Promise<{
        message: string;
        data: any;
    }>;
    update(id: number, ownerId: number, dto: UpdateKosDto, files: Express.Multer.File[]): Promise<{
        message: string;
        data: any;
    }>;
    remove(id: number, ownerId: number): Promise<{
        message: string;
    }>;
    removeImage(imageId: number, ownerId: number): Promise<{
        message: string;
    }>;
}
