export declare class CreateBookDto {
    start_date: string;
    end_date: string;
    note?: string;
}
export declare class UpdateBookStatusDto {
    status: 'accept' | 'reject';
}
export declare class FilterBookDto {
    status?: 'pending' | 'accept' | 'reject';
    tanggal?: string;
    kos_id?: string;
}
export declare class HistoryBookDto {
    bulan?: string;
    tanggal_awal?: string;
    tanggal_akhir?: string;
}
