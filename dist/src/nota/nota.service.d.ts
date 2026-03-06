import { PrismaService } from '../prisma/prisma.service';
import { Response } from 'express';
export declare class NotaService {
    private prisma;
    constructor(prisma: PrismaService);
    private getBookingData;
    private formatRupiah;
    private calcDuration;
    private formatDate;
    private generateNomorNota;
    getNotaData(bookId: number, userId: number): Promise<{
        data: {
            nomor_nota: string;
            tanggal_cetak: string;
            status: import(".prisma/client").$Enums.BookStatus;
            pemesan: {
                nama: string;
                email: string;
                phone: string;
            };
            kos: {
                nama: string;
                alamat: string;
                gender: import(".prisma/client").$Enums.Gender;
                fasilitas: string[];
                harga_per_bulan: string;
            };
            owner: {
                nama: string;
                phone: string;
                email: string;
            };
            pemesanan: {
                tanggal_masuk: string;
                tanggal_keluar: string;
                durasi_bulan: number;
                catatan: string;
            };
            pembayaran: {
                harga_per_bulan: string;
                durasi: string;
                total: string;
            };
        };
    }>;
    downloadPdf(bookId: number, userId: number, res: Response): Promise<void>;
}
