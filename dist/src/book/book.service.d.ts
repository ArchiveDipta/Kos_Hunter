import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto, UpdateBookStatusDto, FilterBookDto, HistoryBookDto } from './dto/book.dto';
export declare class BookService {
    private prisma;
    constructor(prisma: PrismaService);
    private bookSelect;
    create(kosId: number, userId: number, dto: CreateBookDto): Promise<{
        message: string;
        data: {
            created_at: Date;
            kos: {
                name: string;
                id: number;
                owner: {
                    name: string;
                    email: string;
                    phone: string;
                    id: number;
                };
                address: string;
                price_per_month: import("@prisma/client/runtime/library").Decimal;
                gender: import(".prisma/client").$Enums.Gender;
            };
            id: number;
            user: {
                name: string;
                email: string;
                phone: string;
                id: number;
            };
            start_date: Date;
            end_date: Date;
            status: import(".prisma/client").$Enums.BookStatus;
            note: string;
        };
    }>;
    findMyBookings(userId: number): Promise<{
        total: number;
        data: {
            created_at: Date;
            kos: {
                name: string;
                id: number;
                owner: {
                    name: string;
                    email: string;
                    phone: string;
                    id: number;
                };
                address: string;
                price_per_month: import("@prisma/client/runtime/library").Decimal;
                gender: import(".prisma/client").$Enums.Gender;
            };
            id: number;
            user: {
                name: string;
                email: string;
                phone: string;
                id: number;
            };
            start_date: Date;
            end_date: Date;
            status: import(".prisma/client").$Enums.BookStatus;
            note: string;
        }[];
    }>;
    findOne(bookId: number, userId: number): Promise<{
        data: {
            created_at: Date;
            kos: {
                name: string;
                id: number;
                owner: {
                    name: string;
                    email: string;
                    phone: string;
                    id: number;
                };
                address: string;
                price_per_month: import("@prisma/client/runtime/library").Decimal;
                gender: import(".prisma/client").$Enums.Gender;
            };
            id: number;
            user: {
                name: string;
                email: string;
                phone: string;
                id: number;
            };
            start_date: Date;
            end_date: Date;
            status: import(".prisma/client").$Enums.BookStatus;
            note: string;
        };
    }>;
    cancel(bookId: number, userId: number): Promise<{
        message: string;
    }>;
    findOwnerBookings(ownerId: number, dto: FilterBookDto): Promise<{
        total: number;
        data: {
            created_at: Date;
            kos: {
                name: string;
                id: number;
                owner: {
                    name: string;
                    email: string;
                    phone: string;
                    id: number;
                };
                address: string;
                price_per_month: import("@prisma/client/runtime/library").Decimal;
                gender: import(".prisma/client").$Enums.Gender;
            };
            id: number;
            user: {
                name: string;
                email: string;
                phone: string;
                id: number;
            };
            start_date: Date;
            end_date: Date;
            status: import(".prisma/client").$Enums.BookStatus;
            note: string;
        }[];
    }>;
    updateStatus(bookId: number, ownerId: number, dto: UpdateBookStatusDto): Promise<{
        message: string;
    }>;
    getHistory(ownerId: number, dto: HistoryBookDto): Promise<{
        total: number;
        total_pendapatan: number;
        data: {
            created_at: Date;
            kos: {
                name: string;
                id: number;
                owner: {
                    name: string;
                    email: string;
                    phone: string;
                    id: number;
                };
                address: string;
                price_per_month: import("@prisma/client/runtime/library").Decimal;
                gender: import(".prisma/client").$Enums.Gender;
            };
            id: number;
            user: {
                name: string;
                email: string;
                phone: string;
                id: number;
            };
            start_date: Date;
            end_date: Date;
            status: import(".prisma/client").$Enums.BookStatus;
            note: string;
        }[];
    }>;
}
