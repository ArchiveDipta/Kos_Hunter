import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Response } from 'express';
import PDFDocument from 'pdfkit';

@Injectable()
export class NotaService {
  constructor(private prisma: PrismaService) {}

  // ─── Ambil data booking lengkap ──────────────────────────────
  private async getBookingData(bookId: number, userId: number) {
    const book = await this.prisma.book.findFirst({
      where: { id: bookId, user_id: userId },
      include: {
        kos: {
          include: {
            owner:      { select: { id: true, name: true, phone: true, email: true } },
            fasilities: { select: { fasility: true } },
          },
        },
        user: { select: { id: true, name: true, email: true, phone: true } },
      },
    });

    if (!book) throw new NotFoundException('Data pemesanan tidak ditemukan.');
    return book;
  }

  // ─── Format Rupiah ────────────────────────────────────────────
  private formatRupiah(amount: number): string {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
  }

  // ─── Hitung durasi & total biaya ──────────────────────────────
  private calcDuration(startDate: Date, endDate: Date) {
    const msPerDay   = 1000 * 60 * 60 * 24;
    const days       = Math.ceil((endDate.getTime() - startDate.getTime()) / msPerDay);
    const months     = Math.ceil(days / 30);
    return { days, months };
  }

  // ─── Format tanggal Indonesia ─────────────────────────────────
  private formatDate(date: Date): string {
    return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(date));
  }

  // ─── Generate Nomor Nota ──────────────────────────────────────
  private generateNomorNota(bookId: number, createdAt: Date): string {
    const year  = createdAt.getFullYear();
    const month = String(createdAt.getMonth() + 1).padStart(2, '0');
    const id    = String(bookId).padStart(4, '0');
    return `KH-${year}${month}-${id}`;
  }

  // ─── GET DATA NOTA (JSON) ─────────────────────────────────────
  // GET /api/nota/:bookId
  async getNotaData(bookId: number, userId: number) {
    const book = await this.getBookingData(bookId, userId);
    const { months } = this.calcDuration(book.start_date, book.end_date);
    const pricePerMonth = Number(book.kos.price_per_month);
    const totalBiaya    = pricePerMonth * months;

    return {
      data: {
        nomor_nota:    this.generateNomorNota(book.id, book.created_at),
        tanggal_cetak: this.formatDate(new Date()),
        status:        book.status,
        pemesan: {
          nama:  book.user.name,
          email: book.user.email,
          phone: book.user.phone,
        },
        kos: {
          nama:         book.kos.name,
          alamat:       book.kos.address,
          gender:       book.kos.gender,
          fasilitas:    book.kos.fasilities.map((f) => f.fasility),
          harga_per_bulan: this.formatRupiah(pricePerMonth),
        },
        owner: {
          nama:  book.kos.owner.name,
          phone: book.kos.owner.phone,
          email: book.kos.owner.email,
        },
        pemesanan: {
          tanggal_masuk:  this.formatDate(book.start_date),
          tanggal_keluar: this.formatDate(book.end_date),
          durasi_bulan:   months,
          catatan:        book.note ?? '-',
        },
        pembayaran: {
          harga_per_bulan: this.formatRupiah(pricePerMonth),
          durasi:          `${months} bulan`,
          total:           this.formatRupiah(totalBiaya),
        },
      },
    };
  }

  // ─── DOWNLOAD NOTA PDF ────────────────────────────────────────
  // GET /api/nota/:bookId/pdf
  async downloadPdf(bookId: number, userId: number, res: Response) {
    const book          = await this.getBookingData(bookId, userId);
    const { months }    = this.calcDuration(book.start_date, book.end_date);
    const pricePerMonth = Number(book.kos.price_per_month);
    const totalBiaya    = pricePerMonth * months;
    const nomorNota     = this.generateNomorNota(book.id, book.created_at);

    // ─── Setup PDF Document ───────────────────────────────────
    const doc = new PDFDocument({ size: 'A4', margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=nota-${nomorNota}.pdf`);
    doc.pipe(res);

    // ─── Warna & konstanta ────────────────────────────────────
    const PRIMARY   = '#1a56db';
    const DARK      = '#111827';
    const GRAY      = '#6b7280';
    const LIGHT_BG  = '#f3f4f6';
    const GREEN     = '#059669';
    const RED       = '#dc2626';
    const PENDING   = '#d97706';
    const pageWidth = doc.page.width - 100; // margin kiri+kanan

    // ─── HEADER ───────────────────────────────────────────────
    // Background biru header
    doc.rect(0, 0, doc.page.width, 110).fill(PRIMARY);

    // Logo / Judul
    doc.fillColor('white')
       .fontSize(26)
       .font('Helvetica-Bold')
       .text('🏠 KOS HUNTER', 50, 28);

    doc.fillColor('white')
       .fontSize(11)
       .font('Helvetica')
       .text('Sistem Pencarian & Pemesanan Kos', 50, 60);

    doc.fillColor('white')
       .fontSize(10)
       .text('SMK Telkom Malang | UKK RPL 2025/2026', 50, 78);

    // Nomor Nota di kanan
    doc.fillColor('white')
       .fontSize(12)
       .font('Helvetica-Bold')
       .text(nomorNota, 350, 35, { align: 'right', width: 200 });

    doc.fillColor('rgba(255,255,255,0.8)')
       .fontSize(9)
       .font('Helvetica')
       .text('BUKTI PEMESANAN', 350, 55, { align: 'right', width: 200 });

    // Tanggal cetak
    doc.fillColor('rgba(255,255,255,0.8)')
       .fontSize(9)
       .text(`Dicetak: ${this.formatDate(new Date())}`, 350, 70, { align: 'right', width: 200 });

    // ─── STATUS BADGE ──────────────────────────────────────────
    const statusColor = book.status === 'accept' ? GREEN : book.status === 'reject' ? RED : PENDING;
    const statusLabel = book.status === 'accept' ? '✓ DITERIMA' : book.status === 'reject' ? '✗ DITOLAK' : '⏳ MENUNGGU';

    doc.roundedRect(50, 120, pageWidth, 36, 6).fill(LIGHT_BG);
    doc.fillColor(statusColor)
       .fontSize(12)
       .font('Helvetica-Bold')
       .text(`Status Pemesanan: ${statusLabel}`, 65, 131);

    // ─── INFO SECTION HELPER ──────────────────────────────────
    let currentY = 170;

    const sectionTitle = (title: string, y: number) => {
      doc.fillColor(PRIMARY).fontSize(11).font('Helvetica-Bold').text(title, 50, y);
      doc.moveTo(50, y + 16).lineTo(50 + pageWidth, y + 16).lineWidth(1).strokeColor(PRIMARY).stroke();
      return y + 24;
    };

    const row = (label: string, value: string, y: number, bold = false) => {
      doc.fillColor(GRAY).fontSize(9).font('Helvetica').text(label, 50, y, { width: 140 });
      doc.fillColor(DARK).fontSize(9).font(bold ? 'Helvetica-Bold' : 'Helvetica').text(value, 200, y, { width: pageWidth - 150 });
      return y + 18;
    };

    // ─── DATA PEMESAN ─────────────────────────────────────────
    currentY = sectionTitle('DATA PEMESAN', currentY);
    currentY = row('Nama Lengkap',  book.user.name,           currentY);
    currentY = row('Email',         book.user.email,          currentY);
    currentY = row('No. Telepon',   book.user.phone ?? '-',   currentY);
    currentY += 16;

    // ─── DATA KOS ─────────────────────────────────────────────
    currentY = sectionTitle('DATA KOS', currentY);
    currentY = row('Nama Kos',       book.kos.name,    currentY, true);
    currentY = row('Alamat',         book.kos.address, currentY);
    currentY = row('Jenis Kelamin',  book.kos.gender === 'male' ? 'Putra' : book.kos.gender === 'female' ? 'Putri' : 'Campur', currentY);

    const fasilitasList = book.kos.fasilities.map((f) => f.fasility).join(', ') || '-';
    currentY = row('Fasilitas',      fasilitasList,    currentY);
    currentY += 8;
    currentY = row('Nama Owner',     book.kos.owner.name,          currentY);
    currentY = row('Kontak Owner',   book.kos.owner.phone ?? '-',  currentY);
    currentY += 16;

    // ─── DETAIL PEMESANAN ─────────────────────────────────────
    currentY = sectionTitle('DETAIL PEMESANAN', currentY);
    currentY = row('Tanggal Masuk',  this.formatDate(book.start_date), currentY);
    currentY = row('Tanggal Keluar', this.formatDate(book.end_date),   currentY);
    currentY = row('Durasi',         `${months} bulan`,                currentY);
    currentY = row('Catatan',        book.note ?? '-',                 currentY);
    currentY += 16;

    // ─── RINCIAN BIAYA (BOX) ──────────────────────────────────
    currentY = sectionTitle('RINCIAN BIAYA', currentY);

    // Box biaya
    doc.roundedRect(50, currentY, pageWidth, 90, 6).fill(LIGHT_BG);

    // Baris harga
    doc.fillColor(GRAY).fontSize(9).font('Helvetica')
       .text('Harga per Bulan', 65, currentY + 14);
    doc.fillColor(DARK).fontSize(9).font('Helvetica')
       .text(this.formatRupiah(pricePerMonth), 300, currentY + 14, { align: 'right', width: pageWidth - 260 });

    doc.fillColor(GRAY).fontSize(9).font('Helvetica')
       .text('Durasi Sewa', 65, currentY + 32);
    doc.fillColor(DARK).fontSize(9).font('Helvetica')
       .text(`${months} bulan`, 300, currentY + 32, { align: 'right', width: pageWidth - 260 });

    // Divider
    doc.moveTo(65, currentY + 52).lineTo(50 + pageWidth - 15, currentY + 52).lineWidth(0.5).strokeColor('#d1d5db').stroke();

    // Total
    doc.fillColor(DARK).fontSize(11).font('Helvetica-Bold')
       .text('TOTAL BIAYA', 65, currentY + 60);
    doc.fillColor(PRIMARY).fontSize(13).font('Helvetica-Bold')
       .text(this.formatRupiah(totalBiaya), 300, currentY + 58, { align: 'right', width: pageWidth - 260 });

    currentY += 110;

    // ─── CATATAN / SYARAT ─────────────────────────────────────
    if (currentY > 680) { doc.addPage(); currentY = 50; }

    doc.roundedRect(50, currentY, pageWidth, 68, 6).stroke('#e5e7eb').lineWidth(0.5);
    doc.fillColor(DARK).fontSize(9).font('Helvetica-Bold').text('Catatan:', 62, currentY + 10);
    doc.fillColor(GRAY).fontSize(8).font('Helvetica')
       .text('• Dokumen ini merupakan bukti pemesanan kos, bukan bukti pembayaran.', 62, currentY + 24)
       .text('• Pembayaran dilakukan langsung kepada owner kos sesuai kesepakatan.', 62, currentY + 36)
       .text('• Hubungi owner jika ada pertanyaan lebih lanjut mengenai pemesanan ini.', 62, currentY + 48);

    currentY += 85;

    // ─── TANDA TANGAN ─────────────────────────────────────────
    if (currentY > 700) { doc.addPage(); currentY = 50; }

    const colW = pageWidth / 2 - 10;

    doc.fillColor(DARK).fontSize(9).font('Helvetica').text('Pemesan,', 50, currentY, { width: colW, align: 'center' });
    doc.fillColor(DARK).fontSize(9).font('Helvetica').text('Owner Kos,', 50 + colW + 20, currentY, { width: colW, align: 'center' });

    // Kotak tanda tangan
    doc.rect(50, currentY + 14, colW, 55).stroke('#d1d5db');
    doc.rect(50 + colW + 20, currentY + 14, colW, 55).stroke('#d1d5db');

    doc.fillColor(DARK).fontSize(9).font('Helvetica-Bold')
       .text(book.user.name, 50, currentY + 76, { width: colW, align: 'center' });
    doc.fillColor(DARK).fontSize(9).font('Helvetica-Bold')
       .text(book.kos.owner.name, 50 + colW + 20, currentY + 76, { width: colW, align: 'center' });

    // ─── FOOTER ───────────────────────────────────────────────
    const pageBottom = doc.page.height - 40;
    doc.moveTo(50, pageBottom - 14).lineTo(50 + pageWidth, pageBottom - 14).lineWidth(0.5).strokeColor('#e5e7eb').stroke();
    doc.fillColor(GRAY).fontSize(8).font('Helvetica')
       .text(`Kos Hunter — ${nomorNota} — Dicetak ${this.formatDate(new Date())}`, 50, pageBottom - 6, { align: 'center', width: pageWidth });

    // ─── Selesai ──────────────────────────────────────────────
    doc.end();
  }
}
