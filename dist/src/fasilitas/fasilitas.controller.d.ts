import { FasilitasService } from './fasilitas.service';
import { AddFasilitasDto, UpdateFasilitasDto, ReplaceFasilitasDto } from './dto/fasilitas.dto';
export declare class FasilitasController {
    private fasilitasService;
    constructor(fasilitasService: FasilitasService);
    findByKos(kosId: number): Promise<{
        data: {
            created_at: Date;
            id: number;
            fasility: string;
            kos_id: number;
        }[];
    }>;
    add(kosId: number, ownerId: number, dto: AddFasilitasDto): Promise<{
        message: string;
    }>;
    replace(kosId: number, ownerId: number, dto: ReplaceFasilitasDto): Promise<{
        message: string;
    }>;
    update(id: number, ownerId: number, dto: UpdateFasilitasDto): Promise<{
        message: string;
        data: {
            created_at: Date;
            id: number;
            fasility: string;
            kos_id: number;
        };
    }>;
    remove(id: number, ownerId: number): Promise<{
        message: string;
    }>;
}
