import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto, ReplyReviewDto } from './dto/review.dto';
export declare class ReviewService {
    private prisma;
    constructor(prisma: PrismaService);
    private reviewSelect;
    findByKos(kosId: number): Promise<{
        total: number;
        data: {
            created_at: Date;
            id: number;
            user: {
                name: string;
                avatar: string;
                id: number;
            };
            comment: string;
            reply: string;
            replied_at: Date;
        }[];
    }>;
    create(kosId: number, userId: number, dto: CreateReviewDto): Promise<{
        message: string;
        data: {
            created_at: Date;
            id: number;
            user: {
                name: string;
                avatar: string;
                id: number;
            };
            comment: string;
            reply: string;
            replied_at: Date;
        };
    }>;
    remove(reviewId: number, userId: number): Promise<{
        message: string;
    }>;
    findOwnerReviews(ownerId: number): Promise<{
        total: number;
        data: {
            created_at: Date;
            kos: {
                name: string;
                id: number;
            };
            id: number;
            user: {
                name: string;
                avatar: string;
                id: number;
            };
            comment: string;
            reply: string;
            replied_at: Date;
        }[];
    }>;
    reply(reviewId: number, ownerId: number, dto: ReplyReviewDto): Promise<{
        message: string;
    }>;
}
